import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {it} from 'node:test';

import {readBrowserVersion} from '../../lib/utils/browser.js';

it(
  'reads Windows version metadata from a literal path containing quotes and brackets',
  {
    skip: process.platform !== 'win32',
  },
  async (t) => {
    const dir = await mkdtemp(path.join(os.tmpdir(), 'appium-version-'));
    t.after(() => rm(dir, {recursive: true, force: true}));
    const binary = path.join(dir, "O'Brien’s [test].exe");
    await copyFile(process.execPath, binary);
    const version = await readBrowserVersion(process.execPath);
    assert.ok(version);
    assert.equal(await readBrowserVersion(binary), version);
  },
);
