import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import publicAreaAssets from '../sjb-area-public.json';
import { indexedMasterAssets } from '../sjb-asset-index';
import { sjbMasterAssets } from '../sjb-asset-selection';

describe('public Bowl area projection', () => {
  it('matches the full public catalogue without exposing staff-only assets', () => {
    const expected = indexedMasterAssets(sjbMasterAssets(), false, false, false);
    if (process.env['SJB_GENERATE_AREA_PUBLIC'] === '1') {
      writeFileSync(new URL('../sjb-area-public.json', import.meta.url), JSON.stringify(expected));
      return;
    }
    expect(publicAreaAssets).toEqual(expected);
    expect(publicAreaAssets.every(asset => asset.public && !asset.adminOnly)).toBe(true);
  });
});
