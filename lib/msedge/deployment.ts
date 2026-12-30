import path from 'node:path';

import {installDriverFromCdn} from 'appium-chromedriver';
import {fs} from 'appium/support.js';

import {Version} from './version.js';

/** Drivers stored as `<dir>/<version>/<executableName>`. */
export class DriverCache {
  constructor(
    readonly dir: string,
    private readonly executableName: string,
  ) {}

  /** Whether the executable is stored where `install` would put it. */
  includes(executable: string): boolean {
    return Version.tryFrom(path.relative(this.dir, path.dirname(executable))) !== null;
  }

  /** Find the newest driver made for the same build as the browser. */
  async findCompatible(browserVersion: Version): Promise<string | null> {
    return await this.find((version) => version.isCompatibleWith(browserVersion));
  }

  /** Find the newest driver that can still work with the browser. It only refuses another major version. */
  async findSameMajor(browserVersion: Version): Promise<string | null> {
    return await this.find(({major}) => major === browserVersion.major);
  }

  async findNewest(): Promise<string | null> {
    return await this.find(() => true);
  }

  /** Install the driver unless it is already there, for example because another session has just installed it. */
  async install(driverVersion: Version): Promise<string> {
    const version = driverVersion.toString();
    const destination = path.join(this.dir, version, this.executableName);
    if (await isExecutableFile(destination)) {
      return destination;
    }
    return await installDriverFromCdn({browser: 'edge', version, destination});
  }

  /** Find the newest driver whose version is accepted. */
  private async find(isAccepted: (version: Version) => boolean): Promise<string | null> {
    const candidates = await fs.glob(`*/${this.executableName}`, {
      cwd: this.dir,
      absolute: true,
    });
    // The directory name records the downloaded version
    const accepted = candidates
      .flatMap((executable) => {
        const version = Version.tryFrom(path.basename(path.dirname(executable)));
        return version && isAccepted(version) ? [{executable, version}] : [];
      })
      .sort((a, b) => b.version.compareTo(a.version));
    for (const {executable} of accepted) {
      if (await isExecutableFile(executable)) {
        return executable;
      }
    }
    return null;
  }
}

/**
 * Locate the driver executable in the given directory tree.
 * @param executableDir The directory to search for the driver executable.
 * @param executableName The driver executable file name.
 * @returns The path to the driver executable, or null if not found.
 */
export async function locateDriverExecutableInDir(
  executableDir: string,
  executableName: string,
): Promise<string | null> {
  const candidates = await fs.glob(`**/${executableName}`, {
    cwd: executableDir,
    absolute: true,
  });
  const flags = await Promise.all(candidates.map(isFile));
  const [match] = candidates.filter((_, i) => flags[i]).sort((a, b) => a.length - b.length);
  return match ?? null;
}

async function isExecutableFile(filePath: string): Promise<boolean> {
  // A directory also counts as executable if it can be searched
  return (await isFile(filePath)) && (await fs.isExecutable(filePath));
}

async function isFile(filePath: string): Promise<boolean> {
  return (await fs.stat(filePath).catch(() => null))?.isFile() ?? false;
}
