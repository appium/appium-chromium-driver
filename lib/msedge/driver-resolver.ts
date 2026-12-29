import type {AppiumLogger} from '@appium/types';

import {getDefaultMsEdgeDriverDir} from '../utils/index.js';
import {DriverCache, locateDriverExecutableInDir} from './deployment.js';
import {resolveDriverVersionsForBrowser} from './download.js';
import {getDriverExecutableName} from './platform.js';
import {Version} from './version.js';

export interface DriverResolverConfig {
  /** The folder with drivers provided by the user. The default cache is used if it is not set. */
  executableDir?: string;
  /** The browser version as reported by the browser, if it is known. */
  browserVersion?: string;
  /** Whether a driver may be downloaded. */
  isAutodownloadEnabled: boolean;
  /** Whether to keep an existing driver even if it does not match the browser. */
  isBuildCheckDisabled: boolean;
  log?: AppiumLogger;
}

/** Selects an existing MSEdgeDriver for a browser or downloads one. */
export class DriverResolver {
  private readonly executableName = getDriverExecutableName();
  private readonly cache: DriverCache;
  /** Null if the version is unknown or unrecognized. */
  private readonly browserVersion: Version | null;

  constructor(private readonly config: DriverResolverConfig) {
    this.cache = new DriverCache(config.executableDir || getDefaultMsEdgeDriverDir(), this.executableName);
    this.browserVersion = config.browserVersion ? Version.tryFrom(config.browserVersion) : null;
  }

  /**
   * @returns The path to the driver executable, or undefined if there is none and autodownload is disabled.
   * @throws Error if the driver cannot be downloaded and no other one can be used.
   */
  async resolve(): Promise<string | undefined> {
    const provided = await this.locateProvidedExecutable();
    // Autodownload stores drivers in <version> folders. These must match the browser, the rest is up to the user.
    if (provided && !this.cache.includes(provided)) {
      return provided;
    }

    const compatible = this.browserVersion && (await this.cache.findCompatible(this.browserVersion));
    if (compatible) {
      return compatible;
    }
    if (provided && !this.canReplaceExecutable()) {
      return (await this.findClosest()) ?? provided;
    }
    return this.config.isAutodownloadEnabled ? await this.download() : undefined;
  }

  private async locateProvidedExecutable(): Promise<string | null> {
    const {executableDir} = this.config;
    return executableDir ? await locateDriverExecutableInDir(executableDir, this.executableName) : null;
  }

  private canReplaceExecutable(): boolean {
    const {isAutodownloadEnabled, isBuildCheckDisabled} = this.config;
    return this.browserVersion !== null && isAutodownloadEnabled && !isBuildCheckDisabled;
  }

  /** Find the newest driver of the same major version as the browser, or else the newest one. */
  private async findClosest(): Promise<string | null> {
    const sameMajor = this.browserVersion && (await this.cache.findSameMajor(this.browserVersion));
    return sameMajor ?? (await this.cache.findNewest());
  }

  /** Download the best driver for the browser. If that fails, use an existing one of the same major version. */
  private async download(): Promise<string> {
    const {browserVersion: rawVersion, log} = this.config;
    if (!rawVersion) {
      throw new Error(
        'Could not determine the installed Microsoft Edge version required for autodownload. ' +
          'Provide ms:edgeOptions.binary or appium:executable.',
      );
    }

    const browserVersion = Version.from(rawVersion);
    try {
      return await this.install(browserVersion);
    } catch (err) {
      const message =
        `Failed to resolve MSEdgeDriver executable for Edge version '${rawVersion}' ` +
        `in '${this.cache.dir}': ${(err as Error).message}`;
      const fallback = await this.cache.findSameMajor(browserVersion);
      if (!fallback) {
        throw new Error(message, {cause: err});
      }
      log?.warn(`${message}. Using '${fallback}' instead`);
      return fallback;
    }
  }

  /** Install the first available driver of those that fit the browser. */
  private async install(browserVersion: Version): Promise<string> {
    let lastError: unknown;
    for (const driverVersion of await resolveDriverVersionsForBrowser(browserVersion)) {
      try {
        return await this.cache.install(driverVersion);
      } catch (err) {
        this.config.log?.debug(`Cannot install MSEdgeDriver ${driverVersion.toString()}: ${(err as Error).message}`);
        lastError = err;
      }
    }
    throw lastError;
  }
}
