import {once} from 'node:events';
import path from 'node:path';

import {exec, SubProcess} from 'teen_process';

const WINDOWS_REGISTRY_ROOTS = ['HKCU\\Software', 'HKLM\\Software', 'HKLM\\Software\\WOW6432Node'];
// A browser prints its version and exits at once. Other applications built on Chromium
// may ignore `--version` and start instead, so do not wait for them forever.
const VERSION_COMMAND_TIMEOUT_MS = 10_000;
const VERSION_EXIT_GRACE_MS = 2_000;
const VERSION_MAX_STDOUT_BYTES = 100 * 1024 * 1024;
// Edge version parsing requires all four components. SemVer coercion drops the last one.
const FOUR_PART_VERSION_PATTERN = /(?<!\d)\d+\.\d+\.\d+\.\d+/;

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

/** Read the first version on stdout, but only accept it after a successful exit. */
async function readBrowserVersionUnix(binary: string): Promise<string | null> {
  try {
    const probe = new SubProcess(binary, ['--version'], {
      stdio: ['ignore', 'pipe', 'ignore'],
      isBuffer: true, // Count raw bytes, while line-stdout still provides text.
    });
    let version: string | null = null;
    probe.on('line-stdout', (line: string) => {
      if (version === null) {
        version = line.match(FOUR_PART_VERSION_PATTERN)?.[0] ?? null;
      }
    });

    return (await runVersionProbe(probe)) ? version : null;
  } catch {
    // binary not found or failed; caller will try next candidate
    return null;
  }
}

async function runVersionProbe(probe: SubProcess): Promise<boolean> {
  // A fast command can exit before start(0) resolves. Listen for close immediately.
  const started = probe.start(0);
  const child = probe.proc;
  if (!child) {
    await started;
    return false;
  }

  const timeout = AbortSignal.timeout(VERSION_COMMAND_TIMEOUT_MS);
  const signal = AbortSignal.any([timeout, limitProbeOutput(probe)]);
  const closed = once(child, 'close', {signal});
  try {
    const [, [exitCode]] = await Promise.all([started, closed]);
    return exitCode === 0;
  } catch {
    if (signal.aborted && probe.isRunning) {
      await stopVersionProbe(probe);
    }
    return false;
  } finally {
    // Shutdown handlers can still log. Release inherited pipes only after stopping.
    child.stdout?.destroy();
  }
}

/** Bound the incomplete line buffered by SubProcess, including during shutdown. */
function limitProbeOutput(probe: SubProcess): AbortSignal {
  const limit = new AbortController();
  const stdout = probe.proc?.stdout;
  let bytes = 0;
  probe.on('output', (chunk: Buffer) => {
    bytes += chunk.length;
    if (bytes > VERSION_MAX_STDOUT_BYTES) {
      stdout?.destroy();
      limit.abort();
    }
  });
  return limit.signal;
}

async function stopVersionProbe(probe: SubProcess): Promise<void> {
  try {
    await probe.stop('SIGTERM', VERSION_EXIT_GRACE_MS);
  } catch {
    if (probe.isRunning) {
      await probe.stop('SIGKILL', VERSION_EXIT_GRACE_MS);
    }
  }
}
