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
  setOpts(opts: Partial<ChromiumDriverCaps>): void {
    Object.assign(this.opts, opts);
  }

  getChromedriverOptsExposed(): Promise<ChromedriverOpts> {
    return (this as unknown as {getChromedriverOpts(): Promise<ChromedriverOpts>}).getChromedriverOpts();
  }

  getExecutableExposed(browserVersionInfo?: BrowserInfo): Promise<string | undefined> {
    return (this as unknown as ExecutableTestAccess).getExecutable(browserVersionInfo);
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

  describe('unexpected Chromedriver exit', () => {
    it('debug-logs crash details, restarts Chromedriver, signals state loss for an idle crash, and serves subsequent commands', async () => {
      const driver = new ChromiumDriver();
      sinon.stub(driver as any, 'getChromedriverOpts').resolves({
        executable: '/path/to/chromedriver',
        logPath: '/tmp/chromedriver.log',
      });
      const start = sinon.stub(Chromedriver.prototype, 'start');
      start.onFirstCall().resolves({webSocketUrl: 'ws://127.0.0.1:9515/session/abc'});
      start.onSecondCall().resolves({webSocketUrl: 'ws://127.0.0.1:9515/session/def'});
      const sendCommand = sinon.stub(Chromedriver.prototype, 'sendCommand').resolves('https://example.com');
      sinon.stub(Chromedriver.prototype, 'stop').resolves();
      const startUnexpectedShutdown = sinon.spy(driver, 'startUnexpectedShutdown');
      const debugLog = sinon.spy(driver.log, 'debug');

      await driver.createSession({
        alwaysMatch: {platformName: 'windows', browserName: 'chrome'},
        firstMatch: [{}],
      } as any);
      try {
        const firstCd = driver.cd;
        firstCd.emit(Chromedriver.EVENT_CHANGED, {state: Chromedriver.STATE_STOPPED});

        // Session stays alive; crash report is debug-logged; Chromedriver is cleared until next command
        sinon.assert.notCalled(startUnexpectedShutdown);
        assert.notEqual(driver.sessionId, null);
        assert.equal(driver.proxyActive(), true);
        assert.equal(driver.bidiProxyUrl, null);
        assert.throws(() => driver.cd, /Chromedriver not started/);
        sinon.assert.calledWithMatch(
          debugLog,
          /Chromedriver crash report:.*"executable":"\/path\/to\/chromedriver".*"logPath":"\/tmp\/chromedriver\.log"/,
        );

        // First command after an idle crash restarts Chromedriver and reports that browser state was lost
        assert.ok(driver.proxyCommand);
        await assert.rejects(driver.proxyCommand('/url', 'GET'), /browser was restarted/);
        sinon.assert.calledTwice(start);
        sinon.assert.notCalled(sendCommand);
        assert.notEqual(driver.cd, firstCd);
        assert.equal(driver.bidiProxyUrl, 'ws://127.0.0.1:9515/session/def');

        // Next command runs normally against the restarted Chromedriver
        const url = await driver.proxyCommand('/url', 'GET');
        assert.equal(url, 'https://example.com');
        sinon.assert.calledOnceWithExactly(sendCommand, '/url', 'GET', undefined);
      } finally {
        await driver.deleteSession();
      }
    });

    it('restarts transparently on the next command when an in-flight command already failed for the crash', async () => {
      const driver = new ChromiumDriver();
      sinon.stub(driver as any, 'getChromedriverOpts').resolves({});
      const start = sinon.stub(Chromedriver.prototype, 'start');
      start.onFirstCall().resolves({});
      start.onSecondCall().resolves({});
      const sendCommand = sinon.stub(Chromedriver.prototype, 'sendCommand');
      sendCommand.onFirstCall().callsFake(async function (this: Chromedriver) {
        this.emit(Chromedriver.EVENT_CHANGED, {state: Chromedriver.STATE_STOPPED});
        throw new Error('socket hang up');
      });
      sendCommand.onSecondCall().resolves('https://recovered.example');
      sinon.stub(Chromedriver.prototype, 'stop').resolves();

      await driver.createSession({
        alwaysMatch: {platformName: 'windows', browserName: 'chrome'},
        firstMatch: [{}],
      } as any);
      try {
        assert.ok(driver.proxyCommand);
        await assert.rejects(driver.proxyCommand('/url', 'GET'), /socket hang up/);

        // The next command restarts Chromedriver and succeeds directly
        const url = await driver.proxyCommand('/url', 'GET');
        assert.equal(url, 'https://recovered.example');
        sinon.assert.calledTwice(start);
      } finally {
        await driver.deleteSession();
      }
    });

    it('retries restart on a subsequent command if the first restart attempt fails', async () => {
      const driver = new ChromiumDriver();
      sinon.stub(driver as any, 'getChromedriverOpts').resolves({});
      const start = sinon.stub(Chromedriver.prototype, 'start');
      start.onFirstCall().resolves({});
      start.onSecondCall().rejects(new Error('port 9515 still busy'));
      start.onThirdCall().resolves({});
      const sendCommand = sinon.stub(Chromedriver.prototype, 'sendCommand');
      sendCommand.onFirstCall().callsFake(async function (this: Chromedriver) {
        this.emit(Chromedriver.EVENT_CHANGED, {state: Chromedriver.STATE_STOPPED});
        throw new Error('socket hang up');
      });
      sendCommand.onSecondCall().resolves('ok');
      const stop = sinon.stub(Chromedriver.prototype, 'stop').resolves();

      await driver.createSession({
        alwaysMatch: {platformName: 'windows', browserName: 'chrome'},
        firstMatch: [{}],
      } as any);
      try {
        assert.ok(driver.proxyCommand);
        await assert.rejects(driver.proxyCommand('/url', 'GET'), /socket hang up/);

        // First restart fails; _cd must remain null so the next command retries
        await assert.rejects(driver.proxyCommand('/url', 'GET'), /port 9515 still busy/);
        assert.throws(() => driver.cd, /Chromedriver not started/);
        assert.equal(stop.callCount, 1);

        // Next command retries restart and succeeds
        assert.equal(await driver.proxyCommand('/url', 'GET'), 'ok');
        sinon.assert.calledThrice(start);
      } finally {
        await driver.deleteSession();
      }
    });

    it('awaits and aborts an in-flight restart cleanly when deleteSession is called', async () => {
      const driver = new ChromiumDriver();
      let resolveOpts!: (opts: ChromedriverOpts) => void;
      const getOpts = sinon.stub(driver as any, 'getChromedriverOpts');
      getOpts.onFirstCall().resolves({});
      getOpts.onSecondCall().callsFake(
        () =>
          new Promise<ChromedriverOpts>((resolve) => {
            resolveOpts = resolve;
          }),
      );
      const start = sinon.stub(Chromedriver.prototype, 'start').resolves({});
      sinon.stub(Chromedriver.prototype, 'stop').resolves();

      await driver.createSession({
        alwaysMatch: {platformName: 'windows', browserName: 'chrome'},
        firstMatch: [{}],
      } as any);

      driver.cd.emit(Chromedriver.EVENT_CHANGED, {state: Chromedriver.STATE_STOPPED});
      assert.ok(driver.proxyCommand);
      const restartCmd = driver.proxyCommand('/url', 'GET');
      await Promise.resolve();

      const deletePromise = driver.deleteSession();
      resolveOpts({});

      await assert.rejects(restartCmd, /Session is being deleted/);
      await deletePromise;

      sinon.assert.calledOnce(start);
      assert.equal(driver.sessionId, null);
      assert.equal(driver.proxyActive(), false);
      assert.equal(driver.proxyReqRes, null);
      assert.equal(driver.proxyCommand, undefined);
      assert.throws(() => driver.cd, /Chromedriver not started/);
    });

    it('does not log a crash or restart during normal deleteSession', async () => {
      const driver = new ChromiumDriver();
      sinon.stub(driver as any, 'getChromedriverOpts').resolves({});
      const start = sinon.stub(Chromedriver.prototype, 'start').resolves({});
      sinon.stub(Chromedriver.prototype, 'stop').callsFake(async function (this: Chromedriver) {
        this.emit(Chromedriver.EVENT_CHANGED, {state: Chromedriver.STATE_STOPPING});
        this.emit(Chromedriver.EVENT_CHANGED, {state: Chromedriver.STATE_STOPPED});
      });
      const warnLog = sinon.spy(driver.log, 'warn');

      await driver.createSession({
        alwaysMatch: {platformName: 'windows', browserName: 'chrome'},
        firstMatch: [{}],
      } as any);
      await driver.deleteSession();

      sinon.assert.calledOnce(start);
      sinon.assert.neverCalledWithMatch(warnLog, /Chromedriver exited unexpectedly/);
      assert.equal(driver.sessionId, null);
      assert.equal(driver.proxyActive(), false);
    });
  });
});
