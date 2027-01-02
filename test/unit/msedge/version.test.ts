import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {Version} from '../../../lib/msedge/version.js';

describe('Version', () => {
  it('should parse valid 4-part versions and expose major and raw string', () => {
    const version = Version.from('147.0.3179.73');

    assert.equal(version.major, '147');
    assert.equal(version.toString(), '147.0.3179.73');
  });

  it('should reject invalid version strings in from()', () => {
    for (const invalid of ['147.0.3179', 'abc', '', '147.0.3179.73.1']) {
      assert.throws(() => Version.from(invalid), Error);
    }
  });

  it('should return null for non-version strings in tryFrom()', () => {
    assert.equal(Version.tryFrom('147.0.3179'), null);
    assert.equal(Version.tryFrom('cache-dir'), null);
    assert.equal(Version.tryFrom(''), null);
    assert.equal(Version.tryFrom('147.0.3179.73.1'), null);
    assert.equal(Version.tryFrom('147.0.3179.73')?.toString(), '147.0.3179.73');
  });

  it('should treat versions sharing the first three components as compatible', () => {
    const base = Version.from('147.0.3179.73');

    assert.equal(base.isCompatibleWith(Version.from('147.0.3179.98')), true);
    assert.equal(base.isCompatibleWith(Version.from('147.0.3180.73')), false);
    assert.equal(base.isCompatibleWith(Version.from('147.1.3179.73')), false);
    assert.equal(base.isCompatibleWith(Version.from('148.0.3179.73')), false);
  });

  it('should compare versions numerically', () => {
    const older = Version.from('99.0.0.1');
    const newer = Version.from('100.0.0.1');

    assert.ok(older.compareTo(newer) < 0);
    assert.ok(newer.compareTo(older) > 0);
    assert.equal(older.compareTo(Version.from('99.0.0.1')), 0);
  });
});
