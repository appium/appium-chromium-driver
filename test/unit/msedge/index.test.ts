import assert from 'node:assert/strict';
import {mkdtemp} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {describe, it, afterEach, beforeEach} from 'node:test';

import {fs} from 'appium/support.js';
import sinon from 'sinon';

import type {BrowserInfo} from '../../../lib/types.js';
import {resetModuleMocks, installDriverFromCdnStub} from '../helpers/module-mocks.js';

// Load after the module mock is installed.
const {determineDriverExecutable, getDefaultDriverDir} = await import('../../../lib/msedge/index.js');
const {getDriverExecutableName, getReleaseChannel} = await import('../../../lib/msedge/platform.js');

afterEach(() => {
  resetModuleMocks();
  sinon.restore();
});

describe('msedge index orchestrator domain', () => {
  beforeEach(() => {
    // Globbed paths are fake; treat them all as regular files.
    sinon.stub(fs, 'stat').resolves({isFile: () => true} as Awaited<ReturnType<typeof fs.stat>>);
  });

  const browserVersionInfo = {info: {Browser: '147.0.3179.85'}} as BrowserInfo;

  it('returns undefined for non-Edge browsers', async () => {
    assert.equal(await determineDriverExecutable({browserName: 'chrome'}), undefined);
  });

  it('returns explicit executable when provided', async () => {
    assert.equal(
      await determineDriverExecutable({browserName: 'msedge', executable: '/custom/msedgedriver'}),
      '/custom/msedgedriver',
    );
  });

  it('uses provided executableDir candidate before autodownload', async () => {
    sinon.stub(fs, 'glob').resolves(['/tmp/msedgedrivers/current/msedgedriver']);
    assert.equal(
      await determineDriverExecutable({browserName: 'msedge', executableDir: '/tmp/msedgedrivers'}),
      '/tmp/msedgedrivers/current/msedgedriver',
    );
  });

  for (const autodownloadEnabled of [false, true]) {
    it(`reuses the default cache without network access with autodownload=${autodownloadEnabled}`, async () => {
      const fetchStub = sinon.stub(globalThis, 'fetch');
      const cached = path.join(getDefaultDriverDir(), '147.0.3179.98', getDriverExecutableName());
      sinon.stub(fs, 'glob').resolves([cached]);
      sinon.stub(fs, 'isExecutable').resolves(true);

      assert.equal(
        await determineDriverExecutable({browserName: 'msedge'}, browserVersionInfo, autodownloadEnabled),
        cached,
      );
      sinon.assert.notCalled(fetchStub);
      sinon.assert.notCalled(installDriverFromCdnStub);
    });
  }

  it('does not use an incompatible cache or access the network when autodownload is disabled', async () => {
    sinon.stub(fs, 'glob').resolves([path.join(getDefaultDriverDir(), '146.0.3179.98', getDriverExecutableName())]);
    const fetchStub = sinon.stub(globalThis, 'fetch');
    assert.equal(await determineDriverExecutable({browserName: 'msedge'}, browserVersionInfo, false), undefined);
    sinon.assert.notCalled(fetchStub);
    sinon.assert.notCalled(installDriverFromCdnStub);
  });

  it('returns undefined when autodownload is disabled and no driver exists in executableDir', async () => {
    sinon.stub(fs, 'glob').resolves([]);
    assert.equal(
      await determineDriverExecutable(
        {browserName: 'msedge', executableDir: '/tmp/msedgedrivers'},
        browserVersionInfo,
        false,
      ),
      undefined,
    );
  });

  it('throws when autodownload is enabled but browser version is unknown', async () => {
    sinon.stub(fs, 'glob').resolves([]);
    await assert.rejects(
      () => determineDriverExecutable({browserName: 'msedge', executableDir: '/tmp/msedgedrivers'}),
      /Could not determine the installed Microsoft Edge version required for autodownload/,
    );
  });

  for (const customDir of [undefined, '/tmp/msedgedrivers']) {
    it(`installs into ${customDir ?? 'the default cache'} when no candidate exists`, async () => {
      sinon.stub(fs, 'glob').resolves([]);
      const executableDir = customDir ?? getDefaultDriverDir();
      const installed = path.join(executableDir, '147.0.3179.98', getDriverExecutableName());
      const fetchStub = sinon.stub(globalThis, 'fetch');
      fetchStub
        .withArgs(`https://msedgedriver.microsoft.com/LATEST_RELEASE_147_${getReleaseChannel()}`, sinon.match.any)
        .resolves(new Response(Buffer.from('\uFEFF147.0.3179.98\n', 'utf16le')));
      sinon.stub(fs, 'isExecutable').resolves(false);
      installDriverFromCdnStub.resolves(installed);

      assert.equal(
        await determineDriverExecutable({browserName: 'msedge', executableDir: customDir}, browserVersionInfo),
        installed,
      );
      sinon.assert.calledOnce(fetchStub);
      sinon.assert.calledOnceWithExactly(installDriverFromCdnStub, {
        browser: 'edge',
        version: '147.0.3179.98',
        destination: installed,
      });
    });
  }

  it('reuses the resolved executable if another session installed it during version lookup', async () => {
    sinon.stub(fs, 'glob').resolves([]);
    const destination = path.join(getDefaultDriverDir(), '147.0.3179.98', getDriverExecutableName());
    const isExecutable = sinon.stub(fs, 'isExecutable').withArgs(destination).resolves(true);
    const lookup = sinon.stub(globalThis, 'fetch').resolves(new Response('147.0.3179.98'));
    assert.equal(await determineDriverExecutable({browserName: 'msedge'}, browserVersionInfo), destination);
    sinon.assert.callOrder(lookup, isExecutable);
    sinon.assert.calledOnce(lookup);
    sinon.assert.notCalled(installDriverFromCdnStub);
  });

  it('wraps installation failures with the browser version and directory', async () => {
    sinon.stub(fs, 'glob').resolves([]);
    sinon.stub(fs, 'isExecutable').resolves(false);
    sinon.stub(globalThis, 'fetch').resolves(new Response('147.0.3179.98'));
    installDriverFromCdnStub.rejects(new Error('status 404'));

    await assert.rejects(
      determineDriverExecutable({browserName: 'msedge'}, browserVersionInfo),
      /Failed to resolve MSEdgeDriver executable for Edge version '147\.0\.3179\.85'.*status 404/,
    );
  });
});

describe('custom Edge driver directory', () => {
  const browserVersion = '159.0.4402.72';
  const browserVersionInfo = {info: {Browser: browserVersion}} as BrowserInfo;
  const name = getDriverExecutableName();
  let executableDir: string;
  let oldDriver: string;
  let fetchStub: sinon.SinonStub;

  async function writeDriver(subdir: string) {
    const dir = path.join(executableDir, subdir);
    await fs.mkdirp(dir);
    const executable = path.join(dir, name);
    await fs.writeFile(executable, 'cached executable', {mode: 0o755});
    return executable;
  }

  beforeEach(async () => {
    executableDir = await mkdtemp(path.join(os.tmpdir(), 'msedge-cache-'));
    oldDriver = await writeDriver('156.0.4314.5');
    fetchStub = sinon.stub(globalThis, 'fetch').resolves(new Response(browserVersion));
  });

  afterEach(async () => {
    await fs.rimraf(executableDir);
  });

  it('downloads a compatible driver after a browser upgrade', async () => {
    const destination = path.join(executableDir, browserVersion, name);
    installDriverFromCdnStub.resolves(destination);
    assert.equal(
      await determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo),
      destination,
    );
    sinon.assert.calledOnceWithExactly(installDriverFromCdnStub, {
      browser: 'edge',
      version: browserVersion,
      destination,
    });
  });

  it('reuses a compatible download after a browser upgrade', async () => {
    const cached = await writeDriver('159.0.4402.98');
    assert.equal(await determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo), cached);
    sinon.assert.notCalled(fetchStub);
    sinon.assert.notCalled(installDriverFromCdnStub);
  });

  for (const subdir of ['', 'current']) {
    it(`prefers a user-supplied driver in ${subdir || 'the root'} over a compatible download`, async () => {
      await writeDriver(browserVersion);
      const manual = await writeDriver(subdir);
      assert.equal(await determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo), manual);
      sinon.assert.notCalled(fetchStub);
      sinon.assert.notCalled(installDriverFromCdnStub);
    });
  }

  it('prefers a compatible download over drivers with a longer path', async () => {
    const cached = await writeDriver(browserVersion);
    await writeDriver('edgedriver_linux64_backup');
    await writeDriver(path.join('156.0.4314.5', 'edgedriver_linux64'));
    assert.equal(await determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo), cached);
    sinon.assert.notCalled(installDriverFromCdnStub);
  });

  for (const [reason, info, autodownload] of [
    ['autodownload is disabled', browserVersionInfo, false],
    ['the browser version is unknown', undefined, true],
    ['the browser version is unrecognized', {info: {Browser: 'unknown'}} as BrowserInfo, true],
  ] as const) {
    it(`keeps the old driver when ${reason}`, async () => {
      assert.equal(
        await determineDriverExecutable({browserName: 'msedge', executableDir}, info, autodownload),
        oldDriver,
      );
      sinon.assert.notCalled(fetchStub);
      sinon.assert.notCalled(installDriverFromCdnStub);
    });
  }
});
