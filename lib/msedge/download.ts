import {getReleaseChannel} from './platform.js';
import {Version} from './version.js';

const DRIVER_STORAGE_BASE_URL = 'https://msedgedriver.microsoft.com';
const STORAGE_REQUEST_TIMEOUT_MS = 10_000;
const UTF16LE_BOM = Buffer.from([0xff, 0xfe]);

/**
 * Resolve the MSEdgeDriver versions to try for a given browser version
 * via the official Microsoft Edge Driver service.
 * @param browserVersion The version of the browser.
 * @returns The versions of the MSEdgeDriver, the best match first.
 */
export async function resolveDriverVersionsForBrowser(browserVersion: Version): Promise<Version[]> {
  const releaseUrl = getLatestReleaseUrl(browserVersion);
  const response = await fetch(releaseUrl, {
    method: 'GET',
    signal: AbortSignal.timeout(STORAGE_REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(
      `Cannot retrieve MSEdgeDriver version for Edge '${browserVersion.toString()}' from '${releaseUrl}' ` +
        `(status ${response.status})`,
    );
  }

  // The response body is expected to be a small and simple text with the version string, e.g., "147.0.3179.98".
  const text = decodeVersionResponse(Buffer.from(await response.arrayBuffer()));
  const latest = Version.from(text);
  // The newest driver of a major version may be for another build. Most browser versions also have their own driver.
  return latest.isCompatibleWith(browserVersion) ? [latest] : [browserVersion, latest];
}

function getLatestReleaseUrl(browserVersion: Version): string {
  return `${DRIVER_STORAGE_BASE_URL}/LATEST_RELEASE_${browserVersion.major}_${getReleaseChannel()}`;
}

function decodeVersionResponse(payload: Buffer): string {
  if (payload.subarray(0, UTF16LE_BOM.length).equals(UTF16LE_BOM)) {
    return payload.subarray(UTF16LE_BOM.length).toString('utf16le').trim();
  }
  return payload.toString('utf8').trim();
}
