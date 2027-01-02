import assert from 'node:assert/strict';
import {describe, it, afterEach} from 'node:test';

import {Chromedriver, type ChromedriverOpts} from 'appium-chromedriver';
import {fs} from 'appium/support.js';
import sinon from 'sinon';

import {ALLOW_ANY_EXECUTABLE_FEATURE, ChromiumDriver} from '../../lib/driver.js';
import type {BrowserInfo, ChromiumDriverCaps} from '../../lib/types.js';

type ExecutableTestAccess = {
  getExecutable(browserVersionInfo?: BrowserInfo, isAutodownloadEnabled?: boolean): Promise<string | undefined>;
};

class TestDriver extends ChromiumDriver {
  setOpts(opts: Partial<ChromiumDriverCaps> & Record<string, unknown>): void {
    Object.assign(this.opts, opts);
  }

  getChromedriverOptsExposed(): Promise<ChromedriverOpts> {
    return (this as unknown as {getChromedriverOpts(): Promise<ChromedriverOpts>}).getChromedriverOpts();
  }

  getExecutableExposed(browserVersionInfo?: BrowserInfo): Promise<string | undefined> {
    return (this as unknown as ExecutableTestAccess).getExecutable(browserVersionInfo);
  }

  getBrowserInfoExposed(): Promise<BrowserInfo | undefined> {
    return (this as unknown as {getBrowserInfo(): Promise<BrowserInfo | undefined>}).getBrowserInfo();
  }

  getBrowserDriverStrategyExposed(): {
    binaryOptionsCap: 'goog:chromeOptions' | 'ms:edgeOptions';
    discoverBrowserVersion(browserBinary?: string): Promise<string>;
  } {
    return (
      this as unknown as {
        getBrowserDriverStrategy(): {
          binaryOptionsCap: 'goog:chromeOptions' | 'ms:edgeOptions';
          discoverBrowserVersion(browserBinary?: string): Promise<string>;
        };
      }
    ).getBrowserDriverStrategy();
  }
}

describe('driver', () => {
  afterEach(() => {
    sinon.restore();
  });

  it('exports ChromiumDriver', () => {
    assert.ok(new ChromiumDriver());
  });

  it('supports standard W3C locator strategies', () => {
    const driver = new ChromiumDriver();
    for (const strategy of ['css selector', 'link text', 'partial link text', 'tag name', 'xpath']) {
      assert.doesNotThrow(() => driver.validateLocatorStrategy(strategy));
    }
  });

  it('delegates executable resolution to msedge orchestrator for Edge', async () => {
    sinon.stub(fs, 'glob').resolves(['/auto/msedgedriver']);
    sinon.stub(fs, 'stat').resolves({isFile: () => true} as Awaited<ReturnType<typeof fs.stat>>);
    const driver = new TestDriver();
    driver.setOpts({browserName: 'msedge', executableDir: '/tmp/msedgedrivers'});
    assert.equal(await driver.getExecutableExposed(), '/auto/msedgedriver');
  });

  it('logs a warning if the Edge driver cannot be downloaded and another one is used', async () => {
    const existing = '/tmp/msedgedrivers/159.0.4393.0/msedgedriver';
    sinon.stub(fs, 'glob').resolves([existing]);
    sinon.stub(fs, 'stat').resolves({isFile: () => true} as Awaited<ReturnType<typeof fs.stat>>);
    sinon.stub(fs, 'isExecutable').resolves(true);
    sinon.stub(globalThis, 'fetch').rejects(new Error('offline'));
    const driver = new TestDriver();
    const warn = sinon.stub(driver.log, 'warn');
    driver.setOpts({browserName: 'msedge', executableDir: '/tmp/msedgedrivers'});
    assert.equal(await driver.getExecutableExposed({info: {Browser: '159.0.4402.72'}} as BrowserInfo), existing);
    sinon.assert.calledOnceWithExactly(warn, sinon.match(/offline/));
  });

  it('keeps Chrome executable unresolved when no explicit executable set', async () => {
    const driver = new TestDriver();
    driver.setOpts({browserName: 'chrome'});
    assert.equal(await driver.getExecutableExposed(), undefined);
  });

  describe('browser version discovery', () => {
    it('is skipped if the driver executable is provided', async () => {
      const driver = new TestDriver();
      const getBrowserInfo = sinon.stub(driver as any, 'getBrowserInfo').resolves({info: {Browser: '135.0.7049.84'}});
      driver.setOpts({browserName: 'chrome', executable: '/path/to/chromedriver'});

      const cdOpts = await driver.getChromedriverOptsExposed();

      sinon.assert.notCalled(getBrowserInfo);
      assert.equal(cdOpts.executable, '/path/to/chromedriver');
      assert.equal(cdOpts.details, undefined);
    });

    it('is passed to Chromedriver if the driver executable is not provided', async () => {
      const driver = new TestDriver();
      const browserInfo = {info: {Browser: '135.0.7049.84'}};
      sinon.stub(driver as any, 'getBrowserInfo').resolves(browserInfo);
      driver.setOpts({browserName: 'chrome'});

      assert.deepEqual((await driver.getChromedriverOptsExposed()).details, browserInfo);
    });

    for (const {title, opts, expectedCap, expectedBinary} of [
      {
        title: 'uses ms:edgeOptions.binary for Edge when both browser binaries are present',
        opts: {
          browserName: 'MicrosoftEdge',
          'goog:chromeOptions': {binary: '/path/to/chrome'},
          'ms:edgeOptions': {binary: '/path/to/msedge'},
        },
        expectedCap: 'ms:edgeOptions' as const,
        expectedBinary: '/path/to/msedge',
      },
      {
        title: 'uses goog:chromeOptions.binary for Chrome when both browser binaries are present',
        opts: {
          browserName: 'chrome',
          'goog:chromeOptions': {binary: '/path/to/chrome'},
          'ms:edgeOptions': {binary: '/path/to/msedge'},
        },
        expectedCap: 'goog:chromeOptions' as const,
        expectedBinary: '/path/to/chrome',
      },
      {
        title: 'does not fall back to goog:chromeOptions.binary for Edge',
        opts: {
          browserName: 'msedge',
          'goog:chromeOptions': {binary: '/path/to/chrome'},
        },
        expectedCap: 'ms:edgeOptions' as const,
        expectedBinary: undefined,
      },
      {
        title: 'does not fall back to ms:edgeOptions.binary for Chrome',
        opts: {
          browserName: 'chrome',
          'ms:edgeOptions': {binary: '/path/to/msedge'},
        },
        expectedCap: 'goog:chromeOptions' as const,
        expectedBinary: undefined,
      },
    ]) {
      it(title, async () => {
        const driver = new TestDriver();
        driver.setOpts(opts);
        const strategy = driver.getBrowserDriverStrategyExposed();
        assert.equal(strategy.binaryOptionsCap, expectedCap);
        const discoverBrowserVersion = sinon.stub().resolves('135.0.7049.84');
        sinon.stub(driver as any, 'getBrowserDriverStrategy').returns({
          ...strategy,
          discoverBrowserVersion,
        });

        const info = await driver.getBrowserInfoExposed();

        sinon.assert.calledOnceWithExactly(discoverBrowserVersion, expectedBinary);
        assert.deepEqual(info, {info: {Browser: '135.0.7049.84'}});
      });
    }
  });

  describe('executable verification', () => {
    it('does not allow unverified executables by default', async () => {
      const driver = new TestDriver();
      driver.setOpts({browserName: 'chrome'});
      assert.equal((await driver.getChromedriverOptsExposed()).allowUnverifiedExecutable, false);
    });

    it('allows unverified executables if the server feature is enabled', async () => {
      const driver = new TestDriver();
      driver.setOpts({browserName: 'chrome'});
      const isFeatureEnabled = sinon.stub(driver, 'isFeatureEnabled').returns(true);
      assert.equal((await driver.getChromedriverOptsExposed()).allowUnverifiedExecutable, true);
      sinon.assert.calledWith(isFeatureEnabled, ALLOW_ANY_EXECUTABLE_FEATURE);
    });
  });

  describe('session capabilities', () => {
    for (const platformName of ['Linux', 'WINDOWS', 'mac']) {
      it(`sends the platform name '${platformName}' to Chromedriver in lower case`, async () => {
        const driver = new ChromiumDriver();
        sinon.stub(driver as any, 'getChromedriverOpts').resolves({});
        const start = sinon.stub(Chromedriver.prototype, 'start').resolves({});
        sinon.stub(Chromedriver.prototype, 'stop').resolves();

        await driver.createSession({
          alwaysMatch: {platformName, browserName: 'chrome'},
          firstMatch: [{}],
        } as any);
        try {
          sinon.assert.calledOnce(start);
          assert.deepEqual(start.firstCall.args[0], {
            platformName: platformName.toLowerCase(),
            browserName: 'chrome',
          });
        } finally {
          await driver.deleteSession();
        }
      });
    }
  });

  describe('createSession cleanup', () => {
    it('deletes the session and stops Chromedriver when startup fails', async () => {
      const driver = new ChromiumDriver();
      const deleteSession = sinon.spy(driver, 'deleteSession');
      sinon.stub(driver as any, 'getChromedriverOpts').resolves({});
      sinon.stub(Chromedriver.prototype, 'start').rejects(new Error('chromedriver failed to start'));
      const stop = sinon.stub(Chromedriver.prototype, 'stop').resolves();

      await assert.rejects(
        driver.createSession({
          alwaysMatch: {platformName: 'linux', browserName: 'chrome'},
          firstMatch: [{}],
        } as any),
        /chromedriver failed to start/,
      );

      sinon.assert.calledOnce(deleteSession);
      sinon.assert.calledOnce(stop);
      assert.equal(driver.sessionId, null);
    });

    it('preserves the original startup error if session cleanup also fails', async () => {
      const driver = new ChromiumDriver();
      sinon.stub(driver, 'startChromedriverSession').rejects(new Error('original startup error'));
      sinon.stub(driver, 'deleteSession').rejects(new Error('cleanup error'));

      await assert.rejects(
        driver.createSession({
          alwaysMatch: {platformName: 'linux', browserName: 'chrome'},
          firstMatch: [{}],
        } as any),
        /original startup error/,
      );
    });
  });
});
