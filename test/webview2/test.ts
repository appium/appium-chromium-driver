import {spawn, type ChildProcess} from 'node:child_process';
import {writeFile, mkdir, mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import process from 'node:process';
import {setTimeout as sleep} from 'node:timers/promises';

const webview2Exe = process.env.WEBVIEW2_EXE;
const debugPort = Number(process.env.WEBVIEW2_DEBUG_PORT ?? 9222);
const artifactDir = process.env.WEBVIEW2_ARTIFACT_DIR ?? './webview2-artifacts';

if (!webview2Exe) {
  throw new Error('WEBVIEW2_EXE environment variable is required');
}

const appBinary = path.resolve(webview2Exe);

async function waitForDebuggerEndpoint(port: number, app: ChildProcess, timeoutMs: number = 60000): Promise<void> {
  const endpoint = `http://127.0.0.1:${port}/json/version`;
  const startTime = Date.now();
  let lastResult: unknown;

  while (Date.now() - startTime < timeoutMs) {
    if (app.exitCode !== null || app.signalCode !== null) {
      throw new Error(`WebView2 sample exited before opening the debugger (${app.exitCode ?? app.signalCode})`);
    }
    try {
      const response = await fetch(endpoint);
      lastResult = response.status;
      if (response.ok) {
        // eslint-disable-next-line no-console
        console.log(`Debugger endpoint ready at ${endpoint}`);
        return;
      }
    } catch (err) {
      lastResult = err instanceof Error ? (err.cause ?? err.message) : err;
    }

    await sleep(500);
  }

  throw new Error(`Timed out waiting for debugger endpoint at ${endpoint} (last result: ${String(lastResult)})`);
}

async function main(): Promise<void> {
  // Ensure artifact directory exists
  await mkdir(artifactDir, {recursive: true});

  // Start the WebView2 app with remote debugging port
  // eslint-disable-next-line no-console
  console.log(`Launching WebView2 app: ${appBinary}`);
  const profile = await mkdtemp(path.join(tmpdir(), 'webview2-smoke-'));
  const logFile = path.resolve(artifactDir, 'runtime.log');
  const appProc = spawn(appBinary, [], {
    cwd: path.dirname(appBinary),
    env: {
      ...process.env,
      WEBVIEW2_USER_DATA_FOLDER: profile,
      WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${debugPort} --enable-logging --log-file="${logFile}"`,
    },
  });

  try {
    // Wait for the debugger endpoint to be ready
    // It may take longer time, so launchign app though caps
    // is not used here.
    await waitForDebuggerEndpoint(debugPort, appProc);

    const appiumPkg = await import('appium');
    const appium = await appiumPkg.main({port: 4780});

    // WebView2 sample app that will be automated
    // Note: do NOT set 'binary' here since we're launching the app by ourselves
    const capabilities: Record<string, unknown> = {
      platformName: 'windows',
      browserName: 'msedge',
      'appium:automationName': 'Chromium',
      'appium:autodownloadEnabled': false,
      'appium:newCommandTimeout': 300,
      'appium:executable': 'C:\\SeleniumWebDrivers\\EdgeDriver\\msedgedriver.exe',
      'appium:verbose': true,
      'ms:edgeOptions': {
        debuggerAddress: `127.0.0.1:${debugPort}`,
      },
    };

    let driver;
    try {
      const {remote} = await import('webdriverio');
      driver = await remote({
        hostname: '127.0.0.1',
        port: 4780,
        connectionRetryCount: 0,
        capabilities: capabilities as any,
      });

      // eslint-disable-next-line no-console
      console.log('WebView2 session created successfully');

      const sessionType = (await driver.execute(() => {
        const win = globalThis as unknown as {
          chrome?: {
            webview?: {
              postMessage?: (...args: unknown[]) => void;
            };
          };
          navigator: Navigator & {
            userAgentData?: {
              brands?: Array<{brand: string; version: string}>;
            };
          };
        };

        const hasWebView2Bridge = Boolean(win.chrome?.webview && typeof win.chrome.webview.postMessage === 'function');
        const brands = win.navigator.userAgentData?.brands ?? [];

        return {
          hasWebView2Bridge,
          userAgent: win.navigator.userAgent,
          brands,
        };
      })) as unknown as {
        hasWebView2Bridge: boolean;
        userAgent: string;
        brands: Array<{brand: string; version: string}>;
      };

      const sessionTypePath = path.join(artifactDir, 'session-type.json');
      await writeFile(sessionTypePath, JSON.stringify(sessionType, null, 2));
      if (!sessionType.hasWebView2Bridge) {
        throw new Error(`Expected a WebView2 session with chrome.webview.postMessage (details: ${sessionTypePath})`);
      }
      // eslint-disable-next-line no-console
      console.log(`Session type: WebView2 (details: ${sessionTypePath})`);

      // Take a screenshot and save it
      const screenshotData = await driver.takeScreenshot();
      const screenshotPath = path.join(artifactDir, 'screenshot.png');
      await writeFile(screenshotPath, Buffer.from(screenshotData, 'base64'));
      // eslint-disable-next-line no-console
      console.log(`Screenshot saved to ${screenshotPath}`);

      // Get page source and save it
      const pageSource = await driver.getPageSource();
      const pageSourcPath = path.join(artifactDir, 'page-source.html');
      await writeFile(pageSourcPath, pageSource);
      // eslint-disable-next-line no-console
      console.log(`Page source saved to ${pageSourcPath}`);
      // eslint-disable-next-line no-console
      console.log('First 200 chars:', pageSource.substring(0, 200));
    } finally {
      if (driver) {
        try {
          await driver.deleteSession();
        } catch {}
      }
      await appium.close();
    }
  } catch (err) {
    const {execFileSync} = await import('node:child_process');
    execFileSync(
      'powershell.exe',
      [
        '-NoProfile',
        '-Command',
        `Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -eq ${appProc.pid} -or $_.Name -eq 'msedgewebview2.exe' } | Select-Object ProcessId, ParentProcessId, Name, CommandLine | Format-List; Get-NetTCPConnection -LocalPort ${debugPort} -ErrorAction SilentlyContinue; exit 0`,
      ],
      {stdio: 'inherit'},
    );
    throw err;
  } finally {
    if (!appProc.killed) {
      appProc.kill();
    }
  }
}

void (async () => {
  try {
    await main();
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(err);
    process.exitCode = 1;
  }
})();
