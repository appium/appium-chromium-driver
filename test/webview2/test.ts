/// <reference lib="dom" />

import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {it} from 'node:test';

import {main} from 'appium';
import {waitForCondition} from 'asyncbox';
import {SubProcess} from 'teen_process';
import {remote} from 'webdriverio';

it('attaches to the WebView2 sample and captures its page', async () => {
  const {WEBVIEW2_EXE, WEBVIEW2_DEBUG_PORT = '9222', WEBVIEW2_ARTIFACT_DIR = './webview2-artifacts'} = process.env;
  assert.ok(WEBVIEW2_EXE, 'WEBVIEW2_EXE must point to the sample executable');
  await mkdir(WEBVIEW2_ARTIFACT_DIR, {recursive: true});

  const debuggerAddress = `127.0.0.1:${WEBVIEW2_DEBUG_PORT}`;
  const sample = new SubProcess(path.resolve(WEBVIEW2_EXE), [], {
    env: {...process.env, WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${WEBVIEW2_DEBUG_PORT}`},
  });
  // The GUI sample has no startup output. Its debugger endpoint signals readiness.
  await sample.start(0);
  try {
    await waitForCondition(
      () =>
        fetch(`http://${debuggerAddress}/json/version`).then(
          (response) => response.ok,
          () => false,
        ),
      {waitMs: 30_000, intervalMs: 500},
    );

    const port = 4780;
    const appium = await main({port});
    try {
      const capabilities = {
        platformName: 'windows',
        browserName: 'msedge',
        'appium:automationName': 'Chromium',
        'appium:autodownloadEnabled': false,
        'appium:executable': 'C:\\SeleniumWebDrivers\\EdgeDriver\\msedgedriver.exe',
        'ms:edgeOptions': {debuggerAddress},
      };
      const driver = await remote({hostname: '127.0.0.1', port, connectionRetryCount: 0, capabilities});
      try {
        const sessionType = await driver.execute(() => {
          const {chrome, navigator} = globalThis as typeof globalThis & {
            chrome?: {webview?: {postMessage?: unknown}};
            navigator: Navigator & {userAgentData?: {brands: Array<{brand: string; version: string}>}};
          };
          return {
            hasWebView2Bridge: typeof chrome?.webview?.postMessage === 'function',
            userAgent: navigator.userAgent,
            brands: navigator.userAgentData?.brands ?? [],
          };
        });
        await writeFile(path.join(WEBVIEW2_ARTIFACT_DIR, 'session-type.json'), JSON.stringify(sessionType, null, 2));
        assert.ok(sessionType.hasWebView2Bridge, 'Expected a WebView2 session with chrome.webview.postMessage');
        await driver.saveScreenshot(path.join(WEBVIEW2_ARTIFACT_DIR, 'screenshot.png'));
        await writeFile(path.join(WEBVIEW2_ARTIFACT_DIR, 'page-source.html'), await driver.getPageSource());
      } finally {
        await driver.deleteSession();
      }
    } finally {
      await appium.close();
    }
  } finally {
    if (sample.isRunning) {
      await sample.stop();
    }
  }
});
