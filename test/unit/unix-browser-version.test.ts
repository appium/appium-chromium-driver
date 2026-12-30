import assert from 'node:assert/strict';
import {afterEach, describe, it} from 'node:test';
import {setImmediate} from 'node:timers/promises';

import sinon from 'sinon';

import {FakeBrowserProbe, resetModuleMocks, subProcessStub} from './helpers/module-mocks.js';

const {readBrowserVersion} = await import('../../lib/utils/browser.js');

function startProbe() {
  sinon.stub(process, 'platform').value('linux');
  const deadline = new AbortController();
  const timeout = sinon.stub(AbortSignal, 'timeout').returns(deadline.signal);
  const probe = new FakeBrowserProbe();
  subProcessStub.returns(probe);
  const version = readBrowserVersion('/opt/my-app/my-app');
  return {probe, deadline, timeout, version};
}

describe('Unix browser version probe', () => {
  afterEach(() => {
    resetModuleMocks();
    sinon.restore();
  });

  it('isolates versions and output limits across concurrent probes', async () => {
    sinon.stub(process, 'platform').value('linux');
    const chrome = new FakeBrowserProbe();
    const edge = new FakeBrowserProbe();
    subProcessStub.onFirstCall().returns(chrome);
    subProcessStub.onSecondCall().returns(edge);

    const chromeVersion = readBrowserVersion('/opt/chrome');
    const edgeVersion = readBrowserVersion('/opt/edge');
    chrome.emit('line-stdout', 'Chrome 158.0.8127.107');
    edge.emit('line-stdout', 'Microsoft Edge 147.0.3179.73');

    const chunk = Buffer.alloc(1024 * 1024);
    for (let i = 0; i < 60; i++) {
      chrome.emit('output', chunk);
      edge.emit('output', chunk);
    }
    edge.proc.emit('close', 0);
    chrome.proc.emit('close', 0);
    assert.equal(await edgeVersion, '147.0.3179.73');
    assert.equal(await chromeVersion, '158.0.8127.107');
  });

  it('keeps stdout open for shutdown logs until SIGTERM cleanup completes', async () => {
    const {probe, deadline, timeout, version} = startProbe();
    sinon.assert.calledOnceWithMatch(subProcessStub, '/opt/my-app/my-app', ['--version']);
    sinon.assert.calledOnceWithExactly(timeout, 10_000);
    const stopped = sinon.promise<void>();
    probe.stop.returns(stopped);
    probe.emit('line-stdout', 'App 1.2.3.4');

    deadline.abort();
    await setImmediate();
    sinon.assert.calledOnceWithExactly(probe.stop, 'SIGTERM', 2_000);
    sinon.assert.notCalled(probe.stdout.destroy);

    stopped.resolve(undefined);
    assert.equal(await version, null);
    sinon.assert.calledOnce(probe.stdout.destroy);
    sinon.assert.calledOnce(probe.stop);
  });

  it('waits for SIGKILL if the probe ignores SIGTERM', async () => {
    const {probe, deadline, version} = startProbe();
    const stopped = sinon.promise<void>();
    probe.stop.onFirstCall().rejects(new Error('stop timed out'));
    probe.stop.onSecondCall().returns(stopped);

    deadline.abort();
    await setImmediate();
    assert.deepEqual(probe.stop.args, [
      ['SIGTERM', 2_000],
      ['SIGKILL', 2_000],
    ]);
    sinon.assert.notCalled(probe.stdout.destroy);

    stopped.resolve(undefined);
    assert.equal(await version, null);
    sinon.assert.calledOnce(probe.stdout.destroy);
  });

  it('stops above 100 MiB of stdout even before the timeout', async () => {
    const {probe, version} = startProbe();
    const stopped = sinon.promise<void>();
    probe.stop.returns(stopped);
    probe.emit('line-stdout', 'App 1.2.3.4');
    sinon.assert.calledOnceWithMatch(subProcessStub, '/opt/my-app/my-app', ['--version'], {isBuffer: true});
    // Reuse one chunk to test the boundary without allocating 100 MiB.
    const oneMiB = Buffer.alloc(1024 * 1024, 0xff);
    for (let i = 0; i < 100; i++) {
      probe.emit('output', oneMiB);
    }
    await setImmediate();
    sinon.assert.notCalled(probe.stop);
    sinon.assert.notCalled(probe.stdout.destroy);

    probe.emit('output', Buffer.from('x'));
    await setImmediate();
    sinon.assert.calledOnceWithExactly(probe.stop, 'SIGTERM', 2_000);
    sinon.assert.calledOnce(probe.stdout.destroy);
    stopped.resolve(undefined);
    assert.equal(await version, null);
  });

  it('closes an inherited pipe without signalling an exited wrapper', async () => {
    const {probe, deadline, version} = startProbe();
    probe.isRunning = false;
    deadline.abort();
    assert.equal(await version, null);
    sinon.assert.calledOnce(probe.stdout.destroy);
    sinon.assert.notCalled(probe.stop);
  });

  it('reads the last stdout line even if the probe exits before start resolves', async () => {
    const {probe, version} = startProbe();
    probe.emit('exit', 0);
    probe.emit('line-stdout', 'App 1.2.3.4');
    probe.proc.emit('close', 0);
    assert.equal(await version, '1.2.3.4');
  });

  it('keeps the first four-part version including its patch', async () => {
    const {probe, version} = startProbe();
    probe.emit('line-stdout', 'Wrapper 1.2.3');
    probe.emit('line-stdout', 'Microsoft Edge 147.0.3179.73');
    probe.emit('line-stdout', 'Other 1.2.3.4');
    probe.proc.emit('close', 0);
    assert.equal(await version, '147.0.3179.73');
  });

  it('ignores version output from unsuccessful probes', async () => {
    const {probe, version} = startProbe();
    probe.emit('line-stdout', 'App 1.2.3.4');
    probe.proc.emit('close', 1);
    assert.equal(await version, null);
  });
});
