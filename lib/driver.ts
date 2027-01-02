import type {
  DefaultCreateSessionResult,
  ExternalDriver,
  HTTPMethod,
  InitialOpts,
  RouteMatcher,
  StringRecord,
} from '@appium/types';
import {Chromedriver, type ChromedriverOpts} from 'appium-chromedriver';
import {BaseDriver, errors, STANDARD_CAPS} from 'appium/driver.js';

import * as chrome from './chrome/index.js';
import {findElOrEls} from './commands/find.js';
import {desiredCapConstraints, type CDConstraints} from './desired-caps.js';
import * as msedge from './msedge/index.js';
import type {W3CChromiumDriverCaps, ChromiumDriverCaps, BrowserInfo} from './types.js';

const STANDARD_CAPS_LOWER = new Set([...STANDARD_CAPS].map((cap) => cap.toLowerCase()));
const CHROME_VENDOR_PREFIX = 'goog:';
const EDGE_VENDOR_PREFIX = 'ms:';
// Allows running chromedriver/msedgedriver executables that are not on the allowlist of appium-chromedriver
export const ALLOW_ANY_EXECUTABLE_FEATURE = 'chromedriver_allow_any_executable';

const NO_PROXY: RouteMatcher[] = [
  ['GET', new RegExp('^/session/[^/]+/appium')],
  ['POST', new RegExp('^/session/[^/]+/appium')],
  ['POST', new RegExp('^/session/[^/]+/element/[^/]+/elements?$')],
  ['POST', new RegExp('^/session/[^/]+/elements?$')],
];

interface BrowserDriverStrategy {
  discoverBrowserVersion(browserBinary?: string): Promise<string>;
  resolveExecutable(
    browserVersionInfo: BrowserInfo | undefined,
    isAutodownloadEnabled: boolean,
  ): Promise<string | undefined>;
  getDefaultExecutableDir(): string;
}

export class ChromiumDriver
  extends BaseDriver<CDConstraints, StringRecord>
  implements ExternalDriver<CDConstraints, string, StringRecord>
{
  override desiredCapConstraints = desiredCapConstraints;
  proxyReqRes: ((...args: any[]) => any) | null = null;
  proxyCommand?: <TReq = any, TRes = unknown>(url: string, method: HTTPMethod, body?: TReq) => Promise<TRes>;
  doesSupportBidi = true;

  private _proxyActive = false;
  private _cd: Chromedriver | null = null;
  private _startingCd: Chromedriver | null = null;
  private _bidiProxyUrl: string | null = null;
  private _onChromedriverStateChange: ((msg: {state: string}) => void) | null = null;
  private _isDeletingSession = false;
  private _restartPromise: Promise<Chromedriver> | null = null;
  private _activeCommands = 0;
  private _browserRestartedErrorPending = false;

  constructor(opts: InitialOpts = {} as InitialOpts) {
    super(opts);
    this.locatorStrategies = ['css selector', 'link text', 'partial link text', 'tag name', 'xpath'];
  }

  override get bidiProxyUrl(): string | null {
    return this._bidiProxyUrl;
  }

  get cd(): Chromedriver {
    if (!this._cd) {
      throw new Error('Chromedriver not started');
    }
    return this._cd;
  }

  override proxyActive(): boolean {
    return this._proxyActive;
  }

  override getProxyAvoidList(): RouteMatcher[] {
    return NO_PROXY;
  }

  override canProxy(): boolean {
    return true;
  }

  override validateDesiredCaps(caps: any): caps is ChromiumDriverCaps {
    return super.validateDesiredCaps(this.excludeBrowserPrefixCaps(caps));
  }

  override async createSession(
    w3cCapabilities: W3CChromiumDriverCaps,
  ): Promise<DefaultCreateSessionResult<CDConstraints>> {
    this._isDeletingSession = false;
    this._browserRestartedErrorPending = false;
    const [sessionId] = await super.createSession(w3cCapabilities);
    try {
      const returnedCaps = await this.startChromedriverSession();
      if (returnedCaps.webSocketUrl) {
        this._bidiProxyUrl = String(returnedCaps.webSocketUrl);
      }
      return [sessionId, returnedCaps];
    } catch (err) {
      try {
        await this.deleteSession(sessionId);
      } catch (cleanupErr) {
        this.log.warn(`Failed to clean up session after startup error: ${(cleanupErr as Error).message}`);
      }
      throw err;
    }
  }

  /**
   * Starts a Chromedriver session and activates proxying for this driver instance.
   * Also attaches an unexpected-exit listener so that if Chromedriver crashes,
   * crash details are debug-logged and Chromedriver is reactively restarted on the
   * next HTTP command instead of terminating the Appium session.
   *
   * Note: BiDi WebSocket traffic bypasses HTTP proxying and will not trigger a reactive
   * restart until an HTTP WebDriver command is sent; concurrent sessions must also configure
   * distinct `chromedriverPort` values so a restart does not terminate another session's
   * Chromedriver listening on the default port.
   *
   * @returns Capabilities returned by the started Chromedriver session.
   */
  async startChromedriverSession(): Promise<ChromiumDriverCaps> {
    const cdOpts = await this.getChromedriverOpts();
    if (this._isDeletingSession) {
      throw new errors.NoSuchDriverError('Session is being deleted');
    }
    if (this.basePath) {
      cdOpts.reqBasePath = this.basePath;
    }
    const cd = new Chromedriver(cdOpts);
    this._startingCd = cd;
    let cdStartRes: ChromiumDriverCaps;
    try {
      cdStartRes = (await cd.start(this.getSessionCaps())) as ChromiumDriverCaps;
    } catch (err) {
      if (this._startingCd === cd) {
        this._startingCd = null;
      }
      try {
        await cd.stop();
      } catch (stopErr) {
        this.log.debug(`Failed to stop Chromedriver after startup error: ${(stopErr as Error).message}`);
      }
      throw err;
    }
    if (this._startingCd === cd) {
      this._startingCd = null;
    }
    if (this._isDeletingSession) {
      try {
        await cd.stop();
      } catch (stopErr) {
        this.log.debug(`Failed to stop Chromedriver started during teardown: ${(stopErr as Error).message}`);
      }
      throw new errors.NoSuchDriverError('Session was deleted while starting Chromedriver');
    }
    this._cd = cd;
    this._proxyActive = true;
    this.proxyReqRes = async (req: any, res: any) => {
      const activeCd = await this.ensureChromedriver();
      this._activeCommands++;
      try {
        return await activeCd.proxyReq(req, res);
      } finally {
        this._activeCommands--;
      }
    };
    this.proxyCommand = async <TReq = any, TRes = unknown>(url: string, method: HTTPMethod, body?: TReq) => {
      const activeCd = await this.ensureChromedriver();
      this._activeCommands++;
      try {
        return (await activeCd.sendCommand(url, method, body)) as TRes;
      } finally {
        this._activeCommands--;
      }
    };
    this._onChromedriverStateChange = (msg: {state: string}) => {
      if (msg.state === Chromedriver.STATE_STOPPED) {
        this.handleUnexpectedChromedriverExit(cd, msg);
      }
    };
    cd.on(Chromedriver.EVENT_CHANGED, this._onChromedriverStateChange);
    return cdStartRes;
  }

  override async deleteSession(sessionId?: string): Promise<void> {
    this._isDeletingSession = true;
    try {
      await super.deleteSession(sessionId);
    } finally {
      this._proxyActive = false;
      this._bidiProxyUrl = null;
      this.proxyReqRes = null;
      this.proxyCommand = undefined;
      this._browserRestartedErrorPending = false;
      const pendingRestart = this._restartPromise;
      if (pendingRestart) {
        try {
          await pendingRestart;
        } catch {}
      }
      const driversToStop = new Set<Chromedriver>();
      if (this._cd) {
        driversToStop.add(this._cd);
        this._cd = null;
      }
      if (this._startingCd) {
        driversToStop.add(this._startingCd);
        this._startingCd = null;
      }
      for (const cd of driversToStop) {
        if (this._onChromedriverStateChange) {
          cd.off(Chromedriver.EVENT_CHANGED, this._onChromedriverStateChange);
          this._onChromedriverStateChange = null;
        }
        try {
          await cd.stop();
        } catch (err) {
          this.log.warn(`Failed to stop Chromedriver: ${(err as Error).message}`);
        }
      }
    }
  }

  private handleUnexpectedChromedriverExit(cd: Chromedriver, msg: {state: string}): void {
    if (this._onChromedriverStateChange) {
      cd.off(Chromedriver.EVENT_CHANGED, this._onChromedriverStateChange);
      this._onChromedriverStateChange = null;
    }
    const crashReport = {
      state: msg.state,
      executable: cd.chromedriver ?? null,
      driverVersion: cd.driverVersion ?? null,
      port: cd.proxyPort,
      logPath: cd.logPath ?? null,
    };
    this.log.warn('Chromedriver exited unexpectedly; it will be restarted on the next command');
    this.log.debug(`Chromedriver crash report: ${JSON.stringify(crashReport)}`);
    if (this._cd === cd) {
      this._cd = null;
      this._bidiProxyUrl = null;
      if (this._activeCommands === 0) {
        // No in-flight command failed for this crash, so surface an explicit error on the
        // next command after restarting rather than silently running against fresh browser state.
        this._browserRestartedErrorPending = true;
      }
    }
  }

  private async ensureChromedriver(): Promise<Chromedriver> {
    if (this._cd) {
      return this._cd;
    }
    if (this._isDeletingSession || !this.sessionId) {
      throw new errors.NoSuchDriverError('Chromedriver not started');
    }
    if (!this._restartPromise) {
      this._restartPromise = (async () => {
        try {
          this.log.info('Chromedriver is not running; restarting Chromedriver session');
          const returnedCaps = await this.startChromedriverSession();
          this._bidiProxyUrl = returnedCaps.webSocketUrl ? String(returnedCaps.webSocketUrl) : null;
          return this.cd;
        } finally {
          this._restartPromise = null;
        }
      })();
    }
    const cd = await this._restartPromise;
    if (this._browserRestartedErrorPending) {
      this._browserRestartedErrorPending = false;
      throw new errors.UnknownError(
        'Chromedriver exited unexpectedly and the browser was restarted; previous browser state was lost',
      );
    }
    return cd;
  }

  private async getChromedriverOpts(): Promise<ChromedriverOpts> {
    const isAutodownloadEnabled = this.opts.autodownloadEnabled ?? true;
    // The browser version only serves to choose a driver executable.
    const browserVersionInfo = this.opts.executable ? undefined : await this.getBrowserInfo();
    return {
      port: this.opts.chromedriverPort?.toString(),
      useSystemExecutable: this.opts.useSystemExecutable,
      executable: await this.getExecutable(browserVersionInfo, isAutodownloadEnabled),
      executableDir: this.getExecutableDir(),
      verbose: this.opts.verbose,
      logPath: this.opts.logPath,
      disableBuildCheck: this.opts.disableBuildCheck,
      details: browserVersionInfo,
      isAutodownloadEnabled,
      allowUnverifiedExecutable: this.isFeatureEnabled(ALLOW_ANY_EXECUTABLE_FEATURE),
    };
  }

  /**
   * Exclude browser-specific capabilities (e.g. `goog:chromeOptions` and `ms:edgeOptions`)
   * from the capabilities to skip validation error for unrecognized capabilities.
   * @param caps
   * @returns
   */
  private excludeBrowserPrefixCaps(caps: Record<string, any>): Record<string, any> {
    const browserCapKeys = Object.keys(caps).filter(
      (key) => key.startsWith(CHROME_VENDOR_PREFIX) || key.startsWith(EDGE_VENDOR_PREFIX),
    );
    return Object.keys(caps).reduce(
      (acc, capName) => {
        if (!browserCapKeys.includes(capName)) {
          acc[capName] = caps[capName];
        }
        return acc;
      },
      {} as Record<string, any>,
    );
  }

  private async getBrowserInfo(): Promise<BrowserInfo | undefined> {
    const opts = this.opts as StringRecord;
    const browserBinary: string | undefined =
      (opts['goog:chromeOptions'] as Record<string, any>)?.binary ??
      (opts['ms:edgeOptions'] as Record<string, any>)?.binary;
    try {
      const bv = await this.getBrowserDriverStrategy().discoverBrowserVersion(browserBinary);
      this.log.info(`Detected browser version: ${bv}`);
      return {info: {Browser: bv}};
    } catch (err) {
      this.log.warn(`Failed to get browser version from binary: ${(err as Error).message}`);
    }
  }

  private async getExecutable(
    browserVersionInfo?: BrowserInfo,
    isAutodownloadEnabled: boolean = true,
  ): Promise<string | undefined> {
    if (this.opts.executable) {
      return this.opts.executable;
    }

    return await this.getBrowserDriverStrategy().resolveExecutable(browserVersionInfo, isAutodownloadEnabled);
  }

  private getExecutableDir(): string | undefined {
    if (this.opts.executableDir) {
      return this.opts.executableDir;
    }

    return this.getBrowserDriverStrategy().getDefaultExecutableDir();
  }

  private getBrowserDriverStrategy(): BrowserDriverStrategy {
    if (msedge.isMsEdge(this.opts.browserName)) {
      return {
        discoverBrowserVersion: async (browserBinary?: string) =>
          await msedge.discoverMsEdgeBrowserVersion(browserBinary),
        resolveExecutable: async (browserVersionInfo, isAutodownloadEnabled) =>
          await msedge.determineDriverExecutable(this.opts, browserVersionInfo, isAutodownloadEnabled, this.log),
        getDefaultExecutableDir: () => msedge.getDefaultDriverDir(),
      };
    }

    return {
      discoverBrowserVersion: async (browserBinary?: string) => await chrome.detectChromeBrowserVersion(browserBinary),
      resolveExecutable: async () => undefined,
      getDefaultExecutableDir: () => chrome.getDefaultDriverDir(),
    };
  }

  private getSessionCaps(): StringRecord {
    const opts = this.opts as StringRecord;
    const caps = Object.keys(opts).reduce((acc, capName) => {
      if (
        STANDARD_CAPS_LOWER.has(capName.toLowerCase()) ||
        capName.startsWith(CHROME_VENDOR_PREFIX) ||
        capName.startsWith(EDGE_VENDOR_PREFIX)
      ) {
        acc[capName] = opts[capName];
      }
      return acc;
    }, {} as StringRecord);
    // Appium matches the platform name in any letter case. Chromedriver only knows lower case names.
    if (typeof caps.platformName === 'string') {
      caps.platformName = caps.platformName.toLowerCase();
    }
    return caps;
  }
}

Object.assign(ChromiumDriver.prototype, {
  findElOrEls,
});
