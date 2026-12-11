import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { indexedMasterAssets, SJB_ASSET_AREAS } from '../sjb-asset-index';
import { sjbMasterAssets } from '../sjb-asset-selection';

const projections = import.meta.glob('../sjb-area-public/*.json', { eager: true, import: 'default' });

describe('public Bowl area projections', () => {
  it('matches every full public area catalogue without exposing staff-only assets', () => {
    const all = indexedMasterAssets(sjbMasterAssets(), false, false, false);
    for (const area of SJB_ASSET_AREAS) {
      const expected = all.filter(asset => asset.areas.includes(area));
      const path = `../sjb-area-public/${area}.json`;
      if (process.env['SJB_GENERATE_AREA_PUBLIC'] === '1') {
        writeFileSync(new URL(path, import.meta.url), JSON.stringify(expected));
        continue;
      }
      expect(projections[path], area).toEqual(expected);
      expect((projections[path] as typeof expected).every(asset => asset.public && !asset.adminOnly), area).toBe(true);
    }
  });
});
