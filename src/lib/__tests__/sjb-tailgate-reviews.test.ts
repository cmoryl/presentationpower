import { describe, expect, it } from 'vitest';
import { SJB_TAILGATE_REVIEWS, SJB_TAILGATE_REVIEWS_ARCHIVE } from '../sjb-tailgate-reviews';
import { SJB_TAILGATE_DIMENSIONS as d } from '../sjb-tailgate-dimensions';
import { SJB_SELECTABLE_CORE_ASSETS } from '../sjb-asset-selection';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_PRODUCTION_VISUALS } from '../sjb-production-visuals';

describe('dimension-led tailgate reviews', () => {
  it('uses supplied physical sizes without reviving retired VIP signs', () => {
    expect(SJB_TAILGATE_REVIEWS_ARCHIVE.map(p => [p.id, p.wIn, p.hIn, p.count])).toEqual([
      ['tailgate-stadium-header-review', d.stadiumEntry.headerWidthIn, d.stadiumEntry.headerHeightIn, 1],
      ['tailgate-barrier-review', d.barrier.widthIn, d.barrier.heightIn, 1],
      ['tailgate-stage-strip-review', d.stageStrips.widthIn, d.stageStrips.heightIn, 4],
      ['tailgate-stage-pennant-review', d.stagePennants.widthIn, d.stagePennants.labelledHeightIn, 2],
      ['tailgate-stage-front-review', d.stageFront.widthIn, d.stageFront.heightIn, 1],
      ['tailgate-stage-badge-review', 84, d.stageBadge.heightIn, 1],
      ['tailgate-photo-wall-study', d.photoWall.structureWidthIn, d.photoWall.structureHeightIn, 1],
      ['tailgate-stage-elevation-review', 48, 30, 1],
    ]);
  });
  it('separates the non-stage reviews from the stage ones in the archive', () => {
    expect(SJB_TAILGATE_REVIEWS.map(p => p.id)).toEqual(['tailgate-stadium-header-review', 'tailgate-barrier-review', 'tailgate-photo-wall-study']);
  });
  it('lists no review in Production, Master Assets or the public designer files now that final print files replace them', () => {
    const assets = SJB_SELECTABLE_CORE_ASSETS.filter(a => a.group === 'Tailgate-review-set');
    expect(assets).toEqual([]);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.id === 'tailgate-review-set')).toBe(false);
    const shown = SJB_PRODUCTION_VISUALS.find(v => v.workstreamId === 'tailgate-dimensions')?.visuals.map(v => v.image) ?? [];
    for (const p of SJB_TAILGATE_REVIEWS_ARCHIVE) expect(shown).not.toContain(p.image);
  });
});