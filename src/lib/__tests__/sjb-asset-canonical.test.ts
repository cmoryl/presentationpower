import { describe, expect, it } from 'vitest';
import aliases from '../sjb-asset-aliases.json';
import { canonicalBowlUrl, canonicalBowlPointers } from '../sjb-asset-canonical';
import { existsSync, readFileSync } from 'node:fs';
import audit from '../../../docs/sjb-asset-audit-2026-12-09.json';
import { SJB_HOTEL_ELEVATORS } from '../sjb-hotel-elevators';
describe('byte-verified Bowl duplicate aliases', () => {
  it('canonicalises the frozen redundant URLs and is idempotent', () => {
    const frozen = new Set<string>();
    for (const group of audit.duplicate_groups) for (const item of group.slice(1)) frozen.add(item.url);
    expect(frozen.size).toBe(419);
    const keys = new Set(Object.keys(aliases));
    for (const url of frozen) expect(keys.has(url)).toBe(true);
    for (const [old, canonical] of Object.entries(aliases)) {
      expect(canonicalBowlUrl(old)).toBe(canonical);
      expect(canonicalBowlUrl(canonical)).toBe(canonical);
    }
  });
  it('points every earlier elevator copy at the released live file', () => {
    const live = new Set(SJB_HOTEL_ELEVATORS.flatMap((p) => [p.pdf, p.svg, p.png, p.review.pdf, p.review.png, p.guides.pdf, p.guides.svg, p.guides.png]));
    const elevator = Object.entries(aliases).filter(([old]) => old.includes('elevator'));
    expect(elevator).toHaveLength(18);
    for (const [old, canonical] of elevator) {
      expect(live.has(old)).toBe(false);
      expect(live.has(canonical)).toBe(true);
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
