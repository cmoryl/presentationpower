import { describe, expect, it } from 'vitest';
import { SJB_COMIC_BURST_SET } from '../sjb-comic-burst';
import { SJB_ASSET_INDEX, bowlAssetsForAccess } from '../sjb-asset-index';

describe('Comic Burst large-format set', () => {
  it('has the five requested ratios', () => {
    expect(SJB_COMIC_BURST_SET.map(b => b.id)).toEqual(['original-4x3', 'horizontal-3x1', 'horizontal-16x9', 'vertical-1x3', 'vertical-9x16'].map(s => `sjb-graphics-comic-burst-${s}`));
  });
  it('is indexed as current Brand vector graphics, signed-in only', () => {
    for (const b of SJB_COMIC_BURST_SET) {
      const row = SJB_ASSET_INDEX.find(a => a.url === b.svg);
      expect(row?.status).toBe('Current');
      expect(row?.area).toBe('Brand');
      expect(row?.kind).toBe('vector graphic');
      expect(bowlAssetsForAccess(true, false).some(a => a.url === b.svg)).toBe(true);
      expect(bowlAssetsForAccess(false, true).some(a => a.url === b.svg)).toBe(false);
    }
  });
});
