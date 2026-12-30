import {once} from 'node:events';

import {SubProcess} from 'teen_process';

const VERSION_TIMEOUT_MS = 10_000;
const EXIT_GRACE_MS = 2_000;
const MAX_STDOUT_BYTES = 100 * 1024 * 1024;
// Edge version parsing requires all four components. SemVer coercion drops the last one.
const FOUR_PART_VERSION_PATTERN = /(?<!\d)\d+\.\d+\.\d+\.\d+/;

/** Owns a single Unix browser --version process and its output. */
export class UnixBrowserVersionProbe {
  private readonly process: SubProcess;
  private readonly outputLimit = new AbortController();
  private stdoutBytes = 0;
  private version: string | null = null;

  private constructor(binary: string) {
    this.process = new SubProcess(binary, ['--version'], {
      stdio: ['ignore', 'pipe', 'ignore'],
      isBuffer: true, // Count raw bytes, while line-stdout still provides text.
    });
    this.process.on('line-stdout', (line: string) => {
      if (this.version === null) {
        this.version = line.match(FOUR_PART_VERSION_PATTERN)?.[0] ?? null;
      }
    });
  }

  /** Return the first four-part version only if the command exits successfully. */
  static async read(binary: string): Promise<string | null> {
    try {
      return await new UnixBrowserVersionProbe(binary).run();
    } catch {
      // Missing or failed binaries are expected during candidate discovery.
      return null;
    }
  }

  private async run(): Promise<string | null> {
    // A fast command can exit before start(0) resolves. Listen for close immediately.
    const started = this.process.start(0);
    const child = this.process.proc;
    if (!child) {
      await started;
      return null;
    }

    this.limitOutput();
    const timeout = AbortSignal.timeout(VERSION_TIMEOUT_MS);
    const signal = AbortSignal.any([timeout, this.outputLimit.signal]);
    const closed = once(child, 'close', {signal});
    try {
      const [, [exitCode]] = await Promise.all([started, closed]);
      return exitCode === 0 ? this.version : null;
    } catch {
      if (signal.aborted && this.process.isRunning) {
        await this.stop();
      }
      return null;
    } finally {
      // Shutdown handlers can still log. Release inherited pipes only after stopping.
      child.stdout?.destroy();
    }
  }

  /** Bound incomplete lines even when the app keeps writing during shutdown. */
  private limitOutput(): void {
    const stdout = this.process.proc?.stdout;
    this.process.on('output', (chunk: Buffer) => {
      this.stdoutBytes += chunk.length;
      if (this.stdoutBytes > MAX_STDOUT_BYTES) {
        stdout?.destroy();
        this.outputLimit.abort();
      }
    });
  }

  private async stop(): Promise<void> {
    try {
      await this.process.stop('SIGTERM', EXIT_GRACE_MS);
    } catch {
      if (this.process.isRunning) {
        await this.process.stop('SIGKILL', EXIT_GRACE_MS);
      }
    }
  }
}
