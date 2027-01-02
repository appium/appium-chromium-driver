import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {getDriverExecutableName, getReleaseChannel} from '../../../lib/msedge/platform.js';

describe('getReleaseChannel', () => {
  it('should map supported platforms to MSEdgeDriver release channels', () => {
    assert.equal(getReleaseChannel('win32'), 'WINDOWS');
    assert.equal(getReleaseChannel('darwin'), 'MACOS');
    assert.equal(getReleaseChannel('linux'), 'LINUX');
  });

  it('should throw for unsupported platforms', () => {
    assert.throws(() => getReleaseChannel('freebsd' as NodeJS.Platform), /unsupported platform/i);
  });
});

describe('getDriverExecutableName', () => {
  it('should return platform-specific executable name', () => {
    assert.equal(getDriverExecutableName('win32'), 'msedgedriver.exe');
    assert.equal(getDriverExecutableName('linux'), 'msedgedriver');
    assert.equal(getDriverExecutableName('darwin'), 'msedgedriver');
  });
});
