import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import path from 'node:path';
import {describe, it, afterEach} from 'node:test';
import {setImmediate} from 'node:timers/promises';

import {fs} from 'appium/support.js';
import sinon from 'sinon';

import {
  execStub,
  resetModuleMocks,
  resolveEffectiveBinary,
  subProcessStub,
  supportStubs,
} from '../helpers/module-mocks.js';

// Load after the module mock is installed.
const {detectBrowserVersion, listBrowserBinaryCandidates} = await import('../../../lib/chrome/index.js');
const {getWindowsExecutableCandidates, getWindowsRegistryKeys, readBrowserVersion} =
  await import('../../../lib/utils/browser.js');

const IS_WIN = process.platform === 'win32';

describe('chrome browser candidates domain', () => {
  afterEach(() => {
    resetModuleMocks();
    sinon.restore();
  });

  it('discovers version from explicit Chrome binary', async () => {
    execStub.callsFake((async (binary: string, args: string[] = [], options = {}) => {
      const effective = resolveEffectiveBinary(binary, args, options);
      if (effective === '/usr/bin/chrome') {
        return {
          stdout: IS_WIN ? '135.0.7049.84' : 'Google Chrome/135.0.7049.84',
          stderr: '',
          code: 0,
        };
      }
      return {stdout: '', stderr: 'not found', code: 1};
    }) as any);
    assert.equal(await detectBrowserVersion('/usr/bin/chrome'), '135.0.7049.84');
  });

  function startUnixProbe() {
    sinon.stub(process, 'platform').value('linux');
    const deadline = new AbortController();
    const timeout = sinon.stub(AbortSignal, 'timeout').returns(deadline.signal);
    const stop = sinon.stub();
    const probe = Object.assign(new EventEmitter(), {
      start: sinon.stub().resolves(),
      proc: Object.assign(new EventEmitter(), {stdout: {destroy: sinon.spy()}}),
      isRunning: true,
      stop,
    });
    execStub.rejects(new Error('unexpected exec call'));
    subProcessStub.returns(probe);
    const finished = sinon.spy();
    const version = readBrowserVersion('/opt/my-app/my-app');
    void version.then(finished);
    return {deadline, timeout, probe, stop, finished, version};
  }

  it('waits for the timed-out Unix probe to stop even if it printed a version', async () => {
    const {deadline, timeout, probe, stop, finished, version} = startUnixProbe();
    sinon.assert.calledOnceWithMatch(subProcessStub, '/opt/my-app/my-app', ['--version']);
    sinon.assert.calledOnceWithExactly(timeout, 10_000);
    const stopped = sinon.promise<void>();
    stop.returns(stopped);
    probe.emit('line-stdout', 'App 1.2.3.4');
    deadline.abort();
    await setImmediate();
    sinon.assert.calledOnceWithExactly(stop, 'SIGTERM', 2_000);
    sinon.assert.notCalled(finished);
    stopped.resolve(undefined);
    assert.equal(await version, null);
    sinon.assert.calledOnce(stop);
  });

  it('waits for SIGKILL if the Unix probe ignores SIGTERM', async () => {
    const {deadline, stop, finished, version} = startUnixProbe();
    const stopped = sinon.promise<void>();
    stop.onFirstCall().rejects(new Error('stop timed out'));
    stop.onSecondCall().returns(stopped);
    deadline.abort();
    await setImmediate();
    assert.deepEqual(stop.args, [
      ['SIGTERM', 2_000],
      ['SIGKILL', 2_000],
    ]);
    sinon.assert.notCalled(finished);
    stopped.resolve(undefined);
    assert.equal(await version, null);
  });

  it('closes an inherited stdout pipe without signalling an exited wrapper', async () => {
    const {deadline, probe, stop, version} = startUnixProbe();
    probe.isRunning = false;
    deadline.abort();
    assert.equal(await version, null);
    sinon.assert.calledOnce(probe.proc.stdout.destroy);
    sinon.assert.notCalled(stop);
  });

  it('reads the last stdout line even when a Unix probe exits before start resolves', async () => {
    const {probe, version} = startUnixProbe();
    const child = probe.proc;
    probe.emit('exit', 0);
    probe.emit('line-stdout', 'App 1.2.3.4');
    child.emit('close', 0);
    assert.equal(await version, '1.2.3.4');
  });

  it('ignores version output from unsuccessful Unix probes', async () => {
    const {probe, version} = startUnixProbe();
    probe.emit('line-stdout', 'App 1.2.3.4');
    probe.proc.emit('close', 1);
    assert.equal(await version, null);
  });

  it('passes an explicit Windows browser path to PowerShell as data', async () => {
    sinon.stub(process, 'platform').value('win32');
    const binary = String.raw`C:\Test [1]\O’Brien\chrome.exe`;
    execStub.resolves({stdout: '135.0.1.2', stderr: '', code: 0});

    assert.equal(await detectBrowserVersion(binary), '135.0.1.2');
    const [command, args, options] = execStub.firstCall.args;
    assert.equal(command, 'powershell');
    assert.equal(options.env.APPIUM_BROWSER_BINARY, binary);
    assert.ok(args.every((arg: string) => !arg.includes(binary)));
  });

  it('supports candidate fallback for default discovery', async () => {
    sinon.stub(fs, 'exists').resolves(true);
    execStub.callsFake((async (binary: string, args: string[] = [], options = {}) => {
      const effective = resolveEffectiveBinary(binary, args, options);
      if (effective === 'google-chrome') {
        return {stdout: '', stderr: 'not found', code: 1};
      }
      if ((effective.includes('Chromium') || effective === 'chromium') && binary !== 'reg') {
        return {stdout: IS_WIN ? '135.0.7049.0' : 'Chromium/135.0.7049.0', stderr: '', code: 0};
      }
      return {stdout: '', stderr: 'not found', code: 1};
    }) as any);
    assert.equal(await detectBrowserVersion(), '135.0.7049.0');
  });

  it('throws when no candidate succeeds', async () => {
    execStub.callsFake((async () => ({stdout: '', stderr: 'not found', code: 1})) as any);
    await assert.rejects(() => detectBrowserVersion(), /Could not determine browser version/);
  });

  it('reads Chrome version from Windows Registry before spawning PowerShell', async () => {
    supportStubs.isWindows.returns(true);
    const calls: string[] = [];
    execStub.callsFake((async (binary: string, args: string[] = []) => {
      calls.push(`${binary}:${args.join(' ')}`);
      if (binary === 'reg' && args[1] === 'HKLM\\Software\\Google\\Chrome\\BLBeacon') {
        return {
          stdout:
            '\r\nHKEY_LOCAL_MACHINE\\Software\\Google\\Chrome\\BLBeacon\r\n    version    REG_SZ    141.0.7390.54\r\n',
          stderr: '',
          code: 0,
        };
      }
      throw new Error('not found');
    }) as any);
    assert.equal(await detectBrowserVersion(), '141.0.7390.54');
    assert.equal(
      calls.some((call) => call.startsWith('powershell:')),
      false,
    );
  });
});

describe('Windows candidates in ChromeDriver search order', () => {
  const ENV_KEYS = ['LOCALAPPDATA', 'PROGRAMFILES', 'PROGRAMFILES(X86)', 'PROGRAMW6432'];
  const LOCAL = 'C:\\Users\\me\\AppData\\Local';
  const PF = 'C:\\Program Files';
  const PF86 = 'C:\\Program Files (x86)';

  function setWindowsEnv(): () => void {
    const saved = Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]]));
    Object.assign(process.env, {LOCALAPPDATA: LOCAL, PROGRAMFILES: PF, 'PROGRAMFILES(X86)': PF86, PROGRAMW6432: PF});
    return () => {
      for (const key of ENV_KEYS) {
        if (saved[key] === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = saved[key];
        }
      }
    };
  }

  function withWindowsEnv<T>(fn: () => T): T {
    const restore = setWindowsEnv();
    try {
      return fn();
    } finally {
      restore();
    }
  }

  async function withWindowsEnvAsync<T>(fn: () => Promise<T>): Promise<T> {
    const restore = setWindowsEnv();
    try {
      return await fn();
    } finally {
      restore();
    }
  }

  it('tries each install folder in LOCALAPPDATA, PROGRAMFILES, PROGRAMFILES(X86) before the next folder', () => {
    const candidates = withWindowsEnv(() => getWindowsExecutableCandidates(['A', 'B'], 'x.exe'));
    assert.deepEqual(candidates, [
      path.win32.join(LOCAL, 'A', 'x.exe'),
      path.win32.join(PF, 'A', 'x.exe'),
      path.win32.join(PF86, 'A', 'x.exe'),
      path.win32.join(LOCAL, 'B', 'x.exe'),
      path.win32.join(PF, 'B', 'x.exe'),
      path.win32.join(PF86, 'B', 'x.exe'),
    ]);
  });

  it('builds Windows registry keys in HKCU, HKLM, WOW6432Node order for each subkey', () => {
    assert.deepEqual(getWindowsRegistryKeys(['Google\\Chrome\\BLBeacon', 'Chromium\\BLBeacon']), [
      'HKCU\\Software\\Google\\Chrome\\BLBeacon',
      'HKLM\\Software\\Google\\Chrome\\BLBeacon',
      'HKLM\\Software\\WOW6432Node\\Google\\Chrome\\BLBeacon',
      'HKCU\\Software\\Chromium\\BLBeacon',
      'HKLM\\Software\\Chromium\\BLBeacon',
      'HKLM\\Software\\WOW6432Node\\Chromium\\BLBeacon',
    ]);
  });

  describe('detection on Windows', {skip: !IS_WIN}, () => {
    afterEach(() => {
      sinon.restore();
    });

    function fakeInstalls(installed: Record<string, string>) {
      const spawned: string[] = [];
      sinon.stub(fs, 'exists').callsFake(async (p) => String(p) in installed);
      execStub.callsFake((async (binary: string, args: string[] = [], options = {}) => {
        if (binary === 'reg') {
          throw new Error('registry key not found');
        }
        const effective = resolveEffectiveBinary(binary, args, options);
        spawned.push(effective);
        return effective in installed
          ? {stdout: installed[effective], stderr: '', code: 0}
          : {stdout: '', stderr: 'not found', code: 1};
      }) as any);
      return spawned;
    }

    it('lists Google Chrome, then Chrome for Testing, then Chromium, with Beta and Dev last', () => {
      const dirs = withWindowsEnv(() => listBrowserBinaryCandidates()).map((p) =>
        path.win32.relative(LOCAL, path.win32.dirname(p)),
      );
      const firstOf = (dir: string) => dirs.indexOf(dir);
      assert.equal(firstOf('Google\\Chrome\\Application'), 0);
      assert.ok(firstOf('Google\\Chrome for Testing\\Application') > firstOf('Google\\Chrome\\Application'));
      assert.ok(firstOf('Chromium\\Application') > firstOf('Google\\Chrome for Testing\\Application'));
      assert.ok(firstOf('Google\\Chrome Beta\\Application') > firstOf('Chromium\\Application'));
      assert.ok(firstOf('Google\\Chrome Dev\\Application') > firstOf('Google\\Chrome Beta\\Application'));
    });

    it('prefers a per-user Google Chrome over a system-wide Chrome Beta, as ChromeDriver does', async () => {
      const perUserStable = path.win32.join(LOCAL, 'Google\\Chrome\\Application', 'chrome.exe');
      const systemBeta = path.win32.join(PF, 'Google\\Chrome Beta\\Application', 'chrome.exe');
      fakeInstalls({[perUserStable]: '141.0.7390.54', [systemBeta]: '142.0.7444.3'});
      assert.equal(await withWindowsEnvAsync(() => detectBrowserVersion()), '141.0.7390.54');
    });

    it('finds Chrome for Testing in the folder ChromeDriver checks', async () => {
      const cft = path.win32.join(PF, 'Google\\Chrome for Testing\\Application', 'chrome.exe');
      fakeInstalls({[cft]: '141.0.7390.54'});
      assert.equal(await withWindowsEnvAsync(() => detectBrowserVersion()), '141.0.7390.54');
    });

    it('only spawns PowerShell for candidates that exist', async () => {
      const systemStable = path.win32.join(PF86, 'Google\\Chrome\\Application', 'chrome.exe');
      const spawned = fakeInstalls({[systemStable]: '141.0.7390.54'});
      assert.equal(await withWindowsEnvAsync(() => detectBrowserVersion()), '141.0.7390.54');
      assert.deepEqual(spawned, [systemStable]);
    });
  });
});
