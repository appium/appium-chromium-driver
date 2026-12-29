import path from 'node:path';

import type {AppiumLogger} from '@appium/types';
import {installDriverFromCdn} from 'appium-chromedriver';
import {fs} from 'appium/support.js';

import type {BrowserInfo} from '../types.js';
import {getDefaultMsEdgeDriverDir} from '../utils/index.js';
import {discoverBrowserVersion, getBrowserCandidates} from './browser-candidates.js';
import {isMsEdge} from './browser-identity.js';
import {locateCachedDriverExecutable, locateDriverExecutableInDir} from './deployment.js';
import {resolveDriverVersionsForBrowser} from './download.js';
import {getDriverExecutableName} from './platform.js';
import {Version} from './version.js';

interface DriverResolveOpts {
  browserName?: string;
  executable?: string;
  executableDir?: string;
  disableBuildCheck?: boolean;
}

/**
 * Determine the MSEdgeDriver executable path for the current session request.
 * It returns opts.executable if it is provided.
 * If not, it checks whether the browser is Microsoft Edge and returns undefined for non-Edge sessions.
 * For Edge sessions it selects an existing executable from opts.executableDir. An executable in a <version>
 * folder there counts as a download, so one that is compatible with the browser is preferred. Others are only
 * used if there is nothing to download: autodownload or the build check is disabled, or the browser version
 * is unknown. The newest one of the same major version goes first, then the newest one.
 * Otherwise, it reuses a compatible driver from the cache before downloading when autodownload is enabled.
 * If the download fails, it falls back to a cached driver of the same major version.
 * If any step fails for a Microsoft Edge session, it throws an error.
 * @param opts The options for resolving the driver executable.
 * @param browserVersionInfo The information about the browser version.
 * @param isAutodownloadEnabled Whether autodownload is enabled (default: true).
 * @param log The logger for warnings.
 * @returns The path to the driver executable, or undefined if it cannot be resolved.
 * @throws Error if the browser is Microsoft Edge but the executable cannot be resolved.
 */
export async function determineDriverExecutable(
  opts: DriverResolveOpts,
  browserVersionInfo?: BrowserInfo,
  isAutodownloadEnabled = true,
  log?: AppiumLogger,
): Promise<string | undefined> {
  if (opts.executable) {
    return opts.executable;
  }

  if (!isMsEdge(opts.browserName)) {
    return undefined;
  }

  const executableName = getDriverExecutableName();
  const executableDir = opts.executableDir || getDefaultMsEdgeDriverDir();
  const explicitExecutable = opts.executableDir
    ? await locateDriverExecutableInDir(opts.executableDir, executableName)
    : null;
  // Autodownload stores drivers in <version> folders. These must match the browser, the rest is up to the user.
  if (explicitExecutable && !Version.tryFrom(path.relative(executableDir, path.dirname(explicitExecutable)))) {
    return explicitExecutable;
  }

  const browserVersionStr = browserVersionInfo?.info?.Browser;
  const knownBrowserVersion = browserVersionStr ? Version.tryFrom(browserVersionStr) : null;
  if (knownBrowserVersion) {
    const cachedExecutable = await locateCachedDriverExecutable(executableDir, executableName, (version) =>
      version.isCompatibleWith(knownBrowserVersion),
    );
    if (cachedExecutable) {
      return cachedExecutable;
    }
  }
  if (explicitExecutable && (!knownBrowserVersion || !isAutodownloadEnabled || opts.disableBuildCheck)) {
    return (
      (knownBrowserVersion && (await locateSameMajorDriver(executableDir, executableName, knownBrowserVersion))) ??
      (await locateCachedDriverExecutable(executableDir, executableName, () => true)) ??
      explicitExecutable
    );
  }

  if (!isAutodownloadEnabled) {
    return undefined;
  }

  if (!browserVersionStr) {
    throw new Error(
      'Could not determine the installed Microsoft Edge version required for autodownload. ' +
        'Provide ms:edgeOptions.binary or appium:executable.',
    );
  }

  return await downloadDriver(executableDir, executableName, Version.from(browserVersionStr), log);
}

/** Download the best driver for the browser. If that fails, use an existing one of the same major version. */
async function downloadDriver(
  executableDir: string,
  executableName: string,
  browserVersion: Version,
  log?: AppiumLogger,
): Promise<string> {
  let lastError: unknown;
  try {
    for (const driverVersion of await resolveDriverVersionsForBrowser(browserVersion)) {
      try {
        return await installDriver(executableDir, executableName, driverVersion);
      } catch (err) {
        log?.debug(`Cannot install MSEdgeDriver ${driverVersion.toString()}: ${(err as Error).message}`);
        lastError = err;
      }
    }
  } catch (err) {
    lastError = err;
  }

  const message =
    `Failed to resolve MSEdgeDriver executable for Edge version '${browserVersion.toString()}' ` +
    `in '${executableDir}': ${(lastError as Error).message}`;
  const fallback = await locateSameMajorDriver(executableDir, executableName, browserVersion);
  if (!fallback) {
    throw new Error(message, {cause: lastError});
  }
  log?.warn(`${message}. Using '${fallback}' instead`);
  return fallback;
}

/** Find the newest cached driver that can still work with the browser. It only refuses another major version. */
async function locateSameMajorDriver(
  executableDir: string,
  executableName: string,
  browserVersion: Version,
): Promise<string | null> {
  return await locateCachedDriverExecutable(executableDir, executableName, ({major}) => major === browserVersion.major);
}

/** Install the driver unless it is already there, for example because another session has just installed it. */
async function installDriver(executableDir: string, executableName: string, driverVersion: Version): Promise<string> {
  const version = driverVersion.toString();
  const destination = path.join(executableDir, version, executableName);
  if (await fs.isExecutable(destination)) {
    return destination;
  }
  return await installDriverFromCdn({browser: 'edge', version, destination});
}

export {getDefaultMsEdgeDriverDir as getDefaultDriverDir, isMsEdge};
export {
  discoverBrowserVersion as discoverMsEdgeBrowserVersion,
  getBrowserCandidates as getMsEdgeBrowserCandidates,
  determineDriverExecutable as determineMsEdgeDriverExecutable,
  getDefaultMsEdgeDriverDir,
};
