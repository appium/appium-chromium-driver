import assert from 'node:assert/strict';
import {describe, it, before, after} from 'node:test';

import type {main} from 'appium';
import {util} from 'appium/support.js';
import {waitForCondition} from 'asyncbox';
import type {Browser} from 'webdriverio';

type AppiumServer = Awaited<ReturnType<typeof main>>;

const PLATFORM_ENV = process.env.TEST_PLATFORM || '';

const PLATFORM = PLATFORM_ENV.toLowerCase() === 'macos' ? 'mac' : PLATFORM_ENV.toLowerCase() || 'mac';
const PORT = Number(process.env.TEST_PORT) || 4780;
const HOST = '127.0.0.1';

const APPIUM_URL = `http://${HOST}:${PORT}`;
const STATUS_URL = `${APPIUM_URL}/status`;

const DEF_CAPS: Record<string, any> = {
  platformName: PLATFORM,
  browserName: 'chrome',
  'appium:automationName': 'Chromium',
  'appium:autodownloadEnabled': true,
  'appium:newCommandTimeout': 300,
  webSocketUrl: true,
};

function getCiHeadlessArgs() {
  const args = process.platform === 'linux' ? ['--no-sandbox', '--disable-dev-shm-usage'] : [];
  args.push('--headless=new');
  return args;
}

function setBrowserOptions(optionName: string, binary: string) {
  DEF_CAPS[optionName] = {
    binary,
    args: getCiHeadlessArgs(),
  };
}

const isMsEdge = Boolean(process.env.IS_MSEDGE);
const msEdgeBin = process.env.MSEDGE_BIN;
const chromeBin = process.env.CHROME_BIN;

if (isMsEdge) {
  DEF_CAPS.browserName = 'msedge';
  if (msEdgeBin) {
    setBrowserOptions('ms:edgeOptions', msEdgeBin);
  }
} else if (chromeBin) {
  setBrowserOptions('goog:chromeOptions', chromeBin);
}

const WDIO_OPTS = {
  hostname: HOST,
  port: PORT as number,
  connectionRetryCount: 0,
  capabilities: DEF_CAPS,
};

function setupDriver() {
  /** @type {{driver: Browser | null}} */
  const ctx: {driver: Browser | null} = {driver: null};

  before(async () => {
    const {remote} = await import('webdriverio');
    ctx.driver = await remote(WDIO_OPTS);
  });

  after(async () => {
    if (ctx.driver) {
      await ctx.driver.deleteSession();
      ctx.driver = null;
    }
  });

  return ctx;
}

describe('ChromeDriver', {timeout: 300_000}, () => {
  let appium: AppiumServer | null = null;

  before(async () => {
    const appiumPkg = await import('appium');
    appium = await appiumPkg.main({port: Number(PORT)});
  });

  after(async () => {
    if (appium) {
      await appium.close();
    }
  });

  describe('basic session handling', () => {
    const ctx = setupDriver();

    it('should navigate to a url', async () => {
      await ctx.driver!.navigateTo(STATUS_URL);
    });

    it('should get page soruce', async () => {
      const pageSource = await ctx.driver!.getPageSource();
      assert.match(pageSource, /value.+build.+version/);
    });

    it('should find elements using standard W3C locator strategies', async () => {
      const d = ctx.driver!;
      const body = await d.findElement('css selector', 'body');
      const bodyId = body[util.W3C_WEB_ELEMENT_IDENTIFIER];

      assert.ok(bodyId);
      assert.ok((await d.findElements('xpath', '//body')).length > 0);
      assert.ok(await d.findElementFromElement(bodyId, 'tag name', 'pre'));
      assert.ok((await d.findElementsFromElement(bodyId, 'tag name', 'pre')).length > 0);
    });
  });

  describe('bidi commands', () => {
    const ctx = setupDriver();

    it('should navigate to a url', async () => {
      const d = ctx.driver!;
      const {contexts} = await d.browsingContextGetTree({});
      const url = 'data:text/html,<title>Chromium</title>';
      await d.browsingContextNavigate({
        context: contexts[0].context,
        url,
        wait: 'complete',
      });
      assert.equal(await d.getUrl(), url);
      assert.equal(await d.getTitle(), 'Chromium');
    });

    it('should execute javascript', async () => {
      const d = ctx.driver!;
      const {contexts} = await d.browsingContextGetTree({});
      const res = await d.scriptEvaluate({
        expression: "document.createElement('div').tagName",
        target: {context: contexts[0].context},
        awaitPromise: false,
      });
      if ('result' in res && res.result && 'value' in res.result) {
        assert.equal(res.result.value, 'DIV');
      } else {
        throw new Error('Unexpected scriptEvaluate result format');
      }
    });

    it('should receive bidi events', async () => {
      const d = ctx.driver!;
      const {contexts} = await d.browsingContextGetTree({});
      const context = contexts[0].context;
      let receivedStatus = false;
      const onResponse = ({response}: {response: {url: string}}) => {
        receivedStatus ||= response.url === STATUS_URL;
      };
      await d.sessionSubscribe({
        events: ['network.responseCompleted'],
        contexts: [context],
      });

      d.on('network.responseCompleted', onResponse);
      try {
        await d.navigateTo(STATUS_URL);
        await waitForCondition(() => receivedStatus, {
          waitMs: 5000,
          intervalMs: 100,
          error: `No network.responseCompleted event for ${STATUS_URL}`,
        });
      } finally {
        d.off('network.responseCompleted', onResponse);
      }
    });
  });
});
