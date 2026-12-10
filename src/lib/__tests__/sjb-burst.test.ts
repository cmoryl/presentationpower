import { describe, expect, it } from 'vitest';
import { SJB_BURST } from '../sjb-burst';
import { SJB_ASSET_INDEX } from '../sjb-asset-index';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { sjbMasterAssets } from '../sjb-asset-selection';

describe('San Juan Bowl comic burst', () => {
  it('publishes the editable vector and both previews at the supplied size', () => {
    expect(SJB_BURST.width).toBe(1448);
    expect(SJB_BURST.height).toBe(1086);
    expect(SJB_BURST.svgUrl).toMatch(/^\/__l5e\/assets-v1\/.+\/sjb-burst\.svg$/);
    expect(SJB_BURST.transparentPng).toMatch(/^\/__l5e\/assets-v1\/.+\.png$/);
    expect(SJB_BURST.onNavyPng).toMatch(/^\/__l5e\/assets-v1\/.+\.png$/);
    expect(new Set([SJB_BURST.svgUrl, SJB_BURST.transparentPng, SJB_BURST.onNavyPng]).size).toBe(3);
  });

  it('is reachable by outside designers and by the master asset library', () => {
    const file = SJB_PUBLIC_DESIGNER_FILES.find(entry => entry.id === 'brand-burst');
    expect(file?.files.map(link => link.url)).toEqual([SJB_BURST.svgUrl, SJB_BURST.transparentPng, SJB_BURST.onNavyPng]);
    expect(sjbMasterAssets().filter(asset => asset.group === 'Brand-burst')).toHaveLength(3);
  });

  it('is indexed as a current public brand asset', () => {
    const row = SJB_ASSET_INDEX.find(asset => asset.url === SJB_BURST.svgUrl);
    expect(row?.area).toBe('Brand');
    expect(row?.status).toBe('Current');
    expect(row?.public).toBe(true);
    expect(row?.registered).toBe(true);
    expect(row?.sizeLabel).toBe('1448 × 1086 px');
  });
});
