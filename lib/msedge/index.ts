import path from 'node:path';

import {installDriverFromCdn} from 'appium-chromedriver';
import {fs} from 'appium/support.js';

import type {BrowserInfo} from '../types.js';
import {getDefaultMsEdgeDriverDir} from '../utils/index.js';
import {discoverBrowserVersion, getBrowserCandidates} from './browser-candidates.js';
import {isMsEdge} from './browser-identity.js';
import {locateCachedDriverExecutable, locateDriverExecutableInDir} from './deployment.js';
import {resolveDriverVersionForBrowser} from './download.js';
import {getDriverExecutableName} from './platform.js';
import {Version} from './version.js';

interface DriverResolveOpts {
  browserName?: string;
  executable?: string;
  executableDir?: string;
}

/**
 * Determine the MSEdgeDriver executable path for the current session request.
 * It returns opts.executable if it is provided.
 * If not, it checks whether the browser is Microsoft Edge and returns undefined for non-Edge sessions.
 * For Edge sessions it selects an existing executable from opts.executableDir. An executable in a <version>
 * folder there counts as a download, so it must be compatible with the browser if autodownload is enabled
 * and the browser version is known.
 * Otherwise, it reuses a compatible driver from the cache before downloading when autodownload is enabled.
 * If any step fails for a Microsoft Edge session, it throws an error.
 * @param opts The options for resolving the driver executable.
 * @param browserVersionInfo The information about the browser version.
 * @param isAutodownloadEnabled Whether autodownload is enabled (default: true).
 * @returns The path to the driver executable, or undefined if it cannot be resolved.
 * @throws Error if the browser is Microsoft Edge but the executable cannot be resolved.
 */
export async function determineDriverExecutable(
  opts: DriverResolveOpts,
  browserVersionInfo?: BrowserInfo,
  isAutodownloadEnabled = true,
): Promise<string | undefined> {
  if (opts.executable) {
    return opts.executable;
  }

  if (!isMsEdge(opts.browserName)) {
    return undefined;
  }

  const executableName = getDriverExecutableName();
  const browserVersionStr = browserVersionInfo?.info?.Browser;
  if (opts.executableDir) {
    const explicitExecutable = await locateDriverExecutableInDir(opts.executableDir, executableName);
    // Autodownload stores drivers in <version> folders. These must match the browser, the rest is up to the user.
    const isDownload =
      !!explicitExecutable && !!Version.tryFrom(path.relative(opts.executableDir, path.dirname(explicitExecutable)));
    const canMatchVersion = isAutodownloadEnabled && !!browserVersionStr && !!Version.tryFrom(browserVersionStr);
    if (explicitExecutable && !(isDownload && canMatchVersion)) {
      return explicitExecutable;
    }
  }

  const browserVersion = browserVersionStr ? Version.from(browserVersionStr) : undefined;
  const executableDir = opts.executableDir || getDefaultMsEdgeDriverDir();
  if (browserVersion) {
    const cachedExecutable = await locateCachedDriverExecutable(executableDir, executableName, browserVersion);
    if (cachedExecutable) {
      return cachedExecutable;
    }
  }

  if (!isAutodownloadEnabled) {
    return undefined;
  }

  if (!browserVersion) {
    throw new Error(
      'Could not determine the installed Microsoft Edge version required for autodownload. ' +
        'Provide ms:edgeOptions.binary or appium:executable.',
    );
  }

  try {
    const driverVersion = await resolveDriverVersionForBrowser(browserVersion);
    const destination = path.join(executableDir, driverVersion.toString(), executableName);
    if (await fs.isExecutable(destination)) {
      return destination;
    }
    return await installDriverFromCdn({browser: 'edge', version: driverVersion.toString(), destination});
  } catch (err) {
    throw new Error(
      `Failed to resolve MSEdgeDriver executable for Edge version '${browserVersion.toString()}' ` +
        `in '${executableDir}': ${(err as Error).message}`,
      {cause: err},
    );
  }
}

export {getDefaultMsEdgeDriverDir as getDefaultDriverDir, isMsEdge};
export {
  discoverBrowserVersion as discoverMsEdgeBrowserVersion,
  getBrowserCandidates as getMsEdgeBrowserCandidates,
  determineDriverExecutable as determineMsEdgeDriverExecutable,
  getDefaultMsEdgeDriverDir,
};
