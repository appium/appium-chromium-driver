import assert from 'node:assert/strict';
import {mkdtemp} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {describe, it, afterEach} from 'node:test';

import {fs} from 'appium/support.js';
import sinon from 'sinon';

import {resetModuleMocks} from '../helpers/module-mocks.js';

// Load after the module mock is installed.
const {locateCachedDriverExecutable, locateDriverExecutableInDir} = await import('../../../lib/msedge/deployment.js');
const {getDriverExecutableName} = await import('../../../lib/msedge/platform.js');
const {Version} = await import('../../../lib/msedge/version.js');

const compatibleWith = (browserVersion: string) => (version: InstanceType<typeof Version>) =>
  version.isCompatibleWith(Version.from(browserVersion));

describe('msedge deployment domain', () => {
  afterEach(() => {
    resetModuleMocks();
    sinon.restore();
  });

  it('selects the newest compatible patch from a versioned cache on disk', async () => {
    const root = await mkdtemp(path.join(os.tmpdir(), 'msedge-cache-'));
    const name = getDriverExecutableName();
    try {
      assert.equal(await locateCachedDriverExecutable(root, name, compatibleWith('147.0.3179.85')), null);
      for (const version of ['146.0.3179.100', '147.0.3180.100', '147.0.3179.9', '147.0.3179.98', 'current']) {
        const dir = path.join(root, version);
        await fs.mkdirp(dir);
        await fs.writeFile(path.join(dir, name), 'cached executable', {mode: 0o755});
      }
      assert.equal(
        await locateCachedDriverExecutable(root, name, compatibleWith('147.0.3179.85')),
        path.join(root, '147.0.3179.98', name),
      );
      assert.equal(await locateCachedDriverExecutable(root, name, compatibleWith('148.0.3179.85')), null);
    } finally {
      await fs.rimraf(root);
    }
  });

  it('skips cached files that are not executable', async () => {
    const root = path.join(os.tmpdir(), 'msedge-cache');
    const name = getDriverExecutableName();
    const newest = path.join(root, '147.0.3179.98', name);
    const older = path.join(root, '147.0.3179.9', name);
    sinon.stub(fs, 'glob').resolves([newest, older]);
    sinon.stub(fs, 'stat').resolves({isFile: () => true} as Awaited<ReturnType<typeof fs.stat>>);
    sinon.stub(fs, 'isExecutable').callsFake(async (file) => file === older);
    assert.equal(await locateCachedDriverExecutable(root, name, compatibleWith('147.0.3179.85')), older);
  });

  it('ignores a same-named directory when locating the cached executable', async () => {
    const root = await mkdtemp(path.join(os.tmpdir(), 'msedge-cache-'));
    const name = getDriverExecutableName();
    try {
      await fs.mkdirp(path.join(root, '147.0.3179.98', name));
      await fs.mkdirp(path.join(root, '147.0.3179.9'));
      await fs.writeFile(path.join(root, '147.0.3179.9', name), 'cached executable', {mode: 0o755});
      assert.equal(
        await locateCachedDriverExecutable(root, name, compatibleWith('147.0.3179.85')),
        path.join(root, '147.0.3179.9', name),
      );
    } finally {
      await fs.rimraf(root);
    }
  });

  describe('findDriverExecutable', () => {
    it('prefers a file over a shorter same-named directory', async () => {
      const root = await mkdtemp(path.join(os.tmpdir(), 'msedge-dir-'));
      try {
        await fs.mkdirp(path.join(root, 'msedgedriver'));
        await fs.mkdirp(path.join(root, 'real'));
        await fs.writeFile(path.join(root, 'real', 'msedgedriver'), 'x');
        assert.equal(await locateDriverExecutableInDir(root, 'msedgedriver'), path.join(root, 'real', 'msedgedriver'));
      } finally {
        await fs.rimraf(root);
      }
    });

    it('uses the provided executable name to search candidates', async () => {
      const globStub = sinon.stub(fs, 'glob').resolves(['/tmp/a/custom-driver-bin']);
      sinon.stub(fs, 'stat').resolves({isFile: () => true} as Awaited<ReturnType<typeof fs.stat>>);

      const executable = await locateDriverExecutableInDir('/tmp/a', 'custom-driver-bin');

      assert.equal(executable, '/tmp/a/custom-driver-bin');
      assert.equal(globStub.firstCall.args[0], '**/custom-driver-bin');
    });
  });
});
