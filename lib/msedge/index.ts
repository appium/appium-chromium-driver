import type {AppiumLogger} from '@appium/types';

import type {BrowserInfo} from '../types.js';
import {getDefaultMsEdgeDriverDir} from '../utils/index.js';
import {discoverBrowserVersion, getBrowserCandidates} from './browser-candidates.js';
import {isMsEdge} from './browser-identity.js';
import {DriverResolver} from './driver-resolver.js';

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

  const resolver = new DriverResolver({
    executableDir: opts.executableDir,
    browserVersion: browserVersionInfo?.info?.Browser,
    isAutodownloadEnabled,
    isBuildCheckDisabled: Boolean(opts.disableBuildCheck),
    log,
  });
  return await resolver.resolve();
}

export {getDefaultMsEdgeDriverDir as getDefaultDriverDir, isMsEdge};
export {
  discoverBrowserVersion as discoverMsEdgeBrowserVersion,
  getBrowserCandidates as getMsEdgeBrowserCandidates,
  determineDriverExecutable as determineMsEdgeDriverExecutable,
  getDefaultMsEdgeDriverDir,
};
