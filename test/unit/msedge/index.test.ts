import assert from 'node:assert/strict';
import {mkdtemp} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {describe, it, afterEach, beforeEach} from 'node:test';

import type {AppiumLogger} from '@appium/types';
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

  describe('if the latest driver is for another build of the same major version', () => {
    const olderBrowser = '159.0.4399.10';
    const olderBrowserInfo = {info: {Browser: olderBrowser}} as BrowserInfo;

    beforeEach(() => {
      installDriverFromCdnStub.callsFake(async ({version}) => await writeDriver(version));
    });

    for (const customDir of [true, false]) {
      it(`installs the one of the browser version into ${customDir ? 'a custom' : 'the default'} directory`, async () => {
        const opts = {browserName: 'msedge', executableDir: customDir ? executableDir : undefined};
        sinon.stub(fs, 'glob').resolves([]);
        // The default directory may already contain this driver
        sinon.stub(fs, 'isExecutable').resolves(false);
        await determineDriverExecutable(opts, olderBrowserInfo);
        sinon.assert.calledOnceWithExactly(installDriverFromCdnStub, {
          browser: 'edge',
          version: olderBrowser,
          destination: path.join(customDir ? executableDir : getDefaultDriverDir(), olderBrowser, name),
        });
      });
    }

    it('reuses it in the next session without network access', async () => {
      const installed = await determineDriverExecutable({browserName: 'msedge', executableDir}, olderBrowserInfo);
      fetchStub.rejects(new Error('offline'));
      assert.equal(
        await determineDriverExecutable({browserName: 'msedge', executableDir}, olderBrowserInfo),
        installed,
      );
      sinon.assert.calledOnce(fetchStub);
      sinon.assert.calledOnce(installDriverFromCdnStub);
    });

    it('installs the latest one if the browser version has no driver', async () => {
      installDriverFromCdnStub.withArgs(sinon.match({version: olderBrowser})).rejects(new Error('status 404'));
      assert.equal(
        await determineDriverExecutable({browserName: 'msedge', executableDir}, olderBrowserInfo),
        path.join(executableDir, browserVersion, name),
      );
    });
  });

  describe('if the download fails', () => {
    const log = {warn: sinon.stub(), debug: sinon.stub()} as unknown as AppiumLogger;

    beforeEach(() => {
      (log.warn as sinon.SinonStub).reset();
      fetchStub.rejects(new Error('offline'));
    });

    it('uses the newest driver of the same major version and logs a warning', async () => {
      await writeDriver('159.0.4378.9');
      const newest = await writeDriver('159.0.4378.10');
      await writeDriver('160.0.4443.13');
      assert.equal(
        await determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo, true, log),
        newest,
      );
      sinon.assert.calledOnceWithExactly(log.warn as sinon.SinonStub, sinon.match(/offline/));
    });

    it('does not use a directory in place of the driver to install', async () => {
      const cached = await writeDriver('159.0.4393.0');
      await fs.mkdirp(path.join(executableDir, browserVersion, name));
      fetchStub.resolves(new Response(browserVersion));
      installDriverFromCdnStub.rejects(new Error('is a directory'));
      assert.equal(
        await determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo, true, log),
        cached,
      );
      sinon.assert.calledOnce(installDriverFromCdnStub);
      sinon.assert.calledOnceWithExactly(log.warn as sinon.SinonStub, sinon.match(/is a directory/));
    });

    it('throws if there is only a driver of another major version', async () => {
      await assert.rejects(
        determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo, true, log),
        /offline/,
      );
      sinon.assert.notCalled(log.warn as sinon.SinonStub);
    });
  });

  it('prefers a compatible download if autodownload is disabled', async () => {
    const cached = await writeDriver('159.0.4402.720');
    assert.equal(
      await determineDriverExecutable({browserName: 'msedge', executableDir}, browserVersionInfo, false),
      cached,
    );
    sinon.assert.notCalled(fetchStub);
  });

  for (const [reason, opts, autodownload] of [
    ['autodownload is disabled', {}, false],
    ['the build check is disabled', {disableBuildCheck: true}, true],
  ] as const) {
    it(`prefers a driver of the same major version over a newer one if ${reason}`, async () => {
      const sameMajor = await writeDriver('159.0.4393.0');
      await writeDriver('160.0.4443.35');
      assert.equal(
        await determineDriverExecutable(
          {browserName: 'msedge', executableDir, ...opts},
          browserVersionInfo,
          autodownload,
        ),
        sameMajor,
      );
      sinon.assert.notCalled(fetchStub);
    });
  }

  it('prefers the newest download if the browser version is unknown', async () => {
    const newest = await writeDriver('159.0.4402.720');
    await writeDriver('99.0.1150.39');
    assert.equal(await determineDriverExecutable({browserName: 'msedge', executableDir}), newest);
  });

  it('does not replace a driver if the build check is disabled', async () => {
    assert.equal(
      await determineDriverExecutable(
        {browserName: 'msedge', executableDir, disableBuildCheck: true},
        browserVersionInfo,
      ),
      oldDriver,
    );
    sinon.assert.notCalled(fetchStub);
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
