import { describe, expect, it } from 'vitest';
import { SJB_TAILGATE_ENTRANCE_BANNER as banner } from '../sjb-tailgate-entrance-banner';
import { SJB_TAILGATE_DIMENSIONS } from '../sjb-tailgate-dimensions';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';
import { SJB_TAILGATE_SOURCES } from '../sjb-tailgate-sources';

describe('Designed entrance banner', () => {
  it('stays archived at its 40 by 4 foot size, unlisted since the final ENTRADA portal replaced it', () => {
    expect([banner.wIn, banner.hIn]).toEqual([480, 48]);
    expect(banner.wIn).toBe(SJB_TAILGATE_DIMENSIONS.stadiumEntry.headerWidthIn);
    expect(banner.hIn).toBe(SJB_TAILGATE_DIMENSIONS.stadiumEntry.headerHeightIn);
    expect(banner.scale).toBe('1:10');
    expect(banner.status).toBe('In progress · Not for release');
    expect(SJB_TAILGATE_SOURCES.some(row => row.id === banner.id)).toBe(false);
    expect(SJB_DESIGNER_FILES.some(row => row.id === banner.id)).toBe(false);
    expect(SJB_SELECTABLE_ASSETS.filter(row => row.id.startsWith(banner.id))).toEqual([]);
    const work = SJB_WORKSTREAMS.find(row => row.id === 'tailgate-dimensions');
    expect(work?.updated).toBe('2026-12-12');
    expect(work?.previews?.some(row => row.url === banner.image)).toBe(false);
    expect(work?.links?.some(row => row.url === banner.svg)).toBe(false);
  });
});
