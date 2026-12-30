import path from 'node:path';

import {exec} from 'teen_process';

const WINDOWS_REGISTRY_ROOTS = ['HKCU\\Software', 'HKLM\\Software', 'HKLM\\Software\\WOW6432Node'];
// A browser prints its version and exits at once. Other applications built on Chromium
// may ignore `--version` and start instead, so do not wait for them forever.
const VERSION_COMMAND_TIMEOUT_MS = 10_000;

/**
 * Build Windows registry key paths in the same user-then-system order as
 * {@link getWindowsExecutableCandidates}: `HKCU\Software` (per-user install) first,
 * then `HKLM\Software` (64-bit system install), then `HKLM\Software\WOW6432Node`
 * (32-bit system install on 64-bit Windows) for each browser subkey.
 * @param subkeys Relative registry subkeys under `Software`, in priority order.
 * @returns Full registry key paths for `reg query`.
 */
export function getWindowsRegistryKeys(subkeys: string[]): string[] {
  return subkeys.flatMap((sub) => WINDOWS_REGISTRY_ROOTS.map((root) => `${root}\\${sub}`));
}

/**
 * Read browser version from Windows Registry `BLBeacon` keys using `reg query`.
 * @param subkeys Relative registry subkeys under `Software`, in priority order.
 * @returns Detected browser version if found, otherwise null.
 */
export async function readBrowserVersionFromWindowsRegistry(subkeys: string[]): Promise<string | null> {
  for (const regKey of getWindowsRegistryKeys(subkeys)) {
    try {
      const {stdout} = await exec('reg', ['query', regKey, '/v', 'version']);
      const match = /\bREG_SZ\s+(\d+\.\d+\.\d+\.\d+)/i.exec(stdout);
      if (match) {
        return match[1];
      }
    } catch {
      // registry key not present or reg query failed; try next candidate
    }
  }
  return null;
}

/**
 * Build Windows executable candidate paths in the order ChromeDriver and msedgedriver search
 * them when no browser binary is given (`chrome/test/chromedriver/chrome/chrome_finder.cc`):
 * each installation subdirectory is tried in every base folder, LOCALAPPDATA first, before
 * moving on to the next subdirectory. Paths always use Windows separators.
 * @param subdirs Relative installation subdirectories, in priority order.
 * @param exe Executable file name.
 * @returns Absolute candidate executable paths.
 */
export function getWindowsExecutableCandidates(subdirs: string[], exe: string): string[] {
  const bases = [
    process.env.LOCALAPPDATA,
    process.env.PROGRAMFILES,
    process.env['PROGRAMFILES(X86)'],
    process.env.PROGRAMW6432,
  ].filter((base): base is string => Boolean(base));
  const uniqueBases = [...new Set(bases.map((base) => path.win32.normalize(base)))];
  return subdirs.flatMap((sub) => uniqueBases.map((base) => path.win32.join(base, sub, exe)));
}

/**
 * Read browser version from the given executable path or command.
 * @param binary Browser executable path or command.
 * @returns Browser version if detected, otherwise null.
 */
export async function readBrowserVersion(binary: string): Promise<string | null> {
  return process.platform === 'win32' ? await readBrowserVersionWin(binary) : await readBrowserVersionUnix(binary);
}

/**
 * On Windows, retrieve the browser version via PowerShell's VersionInfo instead of --version,
 * because Chrome/Edge do not reliably write to stdout when spawned via exec.
 */
async function readBrowserVersionWin(binaryPath: string): Promise<string | null> {
  try {
    // Keep the caller-supplied path out of the PowerShell source.
    const script = [
      '$target = $env:APPIUM_BROWSER_BINARY',
      'if (-not [System.IO.Path]::IsPathRooted($target)) {',
      '  $resolved = Get-Command $target -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty Source',
      '  if ($resolved) { $target = $resolved }',
      '}',
      'if (Test-Path -LiteralPath $target) { (Get-Item -LiteralPath $target).VersionInfo.ProductVersion }',
    ].join('\n');
    const {stdout} = await exec('powershell', ['-NoProfile', '-Command', script], {
      env: {...process.env, APPIUM_BROWSER_BINARY: binaryPath},
    });
    const version = stdout.trim();
    if (/^\d+\.\d+/.test(version)) {
      return version;
    }
  } catch {
    // binary not found or PowerShell failed; caller will try next candidate
  }
  return null;
}

/**
 * On Unix, retrieve the browser version by running the binary with `--version` and parsing stdout.
 * The process is sent SIGTERM if it is still running after {@link VERSION_COMMAND_TIMEOUT_MS}.
 */
async function readBrowserVersionUnix(binary: string): Promise<string | null> {
  try {
    const {stdout} = await exec(binary, ['--version'], {timeout: VERSION_COMMAND_TIMEOUT_MS});
    const match = /(\d+\.\d+\.\d+\.\d+)/.exec(stdout);
    if (match) {
      return match[1];
    }
  } catch {
    // binary not found or failed; caller will try next candidate
  }
  return null;
}
