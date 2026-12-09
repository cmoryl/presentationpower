import { describe, expect, it } from 'vitest';
import aliases from '../sjb-asset-aliases.json';
import { canonicalBowlUrl, canonicalBowlPointers } from '../sjb-asset-canonical';
import { existsSync, readFileSync } from 'node:fs';
import audit from '../../../docs/sjb-asset-audit-2026-12-09.json';
describe('byte-verified Bowl duplicate aliases', () => {
  it('canonicalises all 419 redundant URLs and is idempotent', () => {
    expect(Object.keys(aliases)).toHaveLength(419);
    for (const [old, canonical] of Object.entries(aliases)) {
      expect(canonicalBowlUrl(old)).toBe(canonical);
      expect(canonicalBowlUrl(canonical)).toBe(canonical);
    }
  });
  it('preserves every old hosted pointer and matches recorded hashes', () => {
    for (const group of audit.duplicate_groups) {
      const master = group[0]; expect(master).toBeDefined(); if (!master) continue;
      for (const item of group) {
        expect(item.sha256).toBe(master.sha256);
        expect(existsSync(item.path)).toBe(true);
        expect(JSON.parse(readFileSync(item.path, 'utf8')).url).toBe(item.url);
      }
    }
  });
  it('retains names and dates while normalising both glob module shapes', () => {
    const pair = Object.entries(aliases)[0]; expect(pair).toBeDefined(); if (!pair) return;
    const [old, canonical] = pair;
    const rows = canonicalBowlPointers({ first: { url: old, original_filename: 'issued.png', created_at: '2026-12-09' }, second: { default: { url: old } } });
    expect(rows['first']?.url).toBe(canonical);
    expect(rows['first']?.original_filename).toBe('issued.png');
    expect(rows['second']?.default?.url).toBe(canonical);
  });
});
