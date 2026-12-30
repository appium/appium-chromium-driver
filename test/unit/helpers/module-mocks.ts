import {EventEmitter} from 'node:events';
import {mock} from 'node:test';

import * as chromedriver from 'appium-chromedriver';
import * as real from 'appium/support.js';
import sinon from 'sinon';
import * as realTeenProcess from 'teen_process';

// Mock the modules to stub the read-only system.isWindows and installDriverFromCdn exports.
// Import this file first, then load the code under test via dynamic import().
export const installDriverFromCdnStub = sinon.stub();

export const execStub = sinon.stub();
export const subProcessStub = sinon.stub();

export class FakeBrowserProbe extends EventEmitter {
  readonly stdout = {destroy: sinon.spy()};
  readonly proc = Object.assign(new EventEmitter(), {stdout: this.stdout});
  readonly start = sinon.stub().resolves();
  readonly stop = sinon.stub().resolves();
  isRunning = true;
}

export function resolveEffectiveBinary(binary: string, args: string[], options: {env?: NodeJS.ProcessEnv}): string {
  if (binary === 'powershell') {
    return options.env?.APPIUM_BROWSER_BINARY ?? binary;
  }
  return binary === 'reg' ? args[1] : binary;
}

export const supportStubs = {
  isWindows: sinon.stub(),
};

/** Reset the stubs and restore the default implementations for exec and isWindows. */
export function resetModuleMocks(): void {
  installDriverFromCdnStub.reset();
  execStub.reset();
  execStub.callsFake(realTeenProcess.exec);
  subProcessStub.reset();
  subProcessStub.callsFake((binary, args) => {
    // Replay the Chrome and Edge command fixtures as short-lived Unix probes.
    const probe = new FakeBrowserProbe();
    probe.start.callsFake(async () => {
      const {stdout, code} = await execStub(binary, args);
      probe.emit('line-stdout', stdout);
      probe.proc.emit('close', code);
    });
    return probe;
  });
  supportStubs.isWindows.reset();
  supportStubs.isWindows.callsFake(real.system.isWindows);
}

resetModuleMocks();

// Node 22 rejects a `default` key in namedExports, so pass it separately.
function withoutDefault<T extends {default?: unknown}>(ns: T): Omit<T, 'default'> {
  const {default: _default, ...rest} = ns;
  return rest;
}
mock.module('appium-chromedriver', {
  defaultExport: chromedriver.default,
  namedExports: {...withoutDefault(chromedriver), installDriverFromCdn: installDriverFromCdnStub},
});

mock.module('appium/support.js', {
  defaultExport: real.default,
  namedExports: {
    ...withoutDefault(real),
    system: {...real.system, isWindows: supportStubs.isWindows},
  },
});

mock.module('teen_process', {
  namedExports: {...realTeenProcess, exec: execStub, SubProcess: subProcessStub},
});
