import { describe, expect, it } from 'vitest';
import { SJB_TAILGATE_ENTRANCE_BANNER as banner } from '../sjb-tailgate-entrance-banner';
import { SJB_TAILGATE_DIMENSIONS } from '../sjb-tailgate-dimensions';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';
import { SJB_TAILGATE_SOURCES } from '../sjb-tailgate-sources';

describe('Designed entrance banner', () => {
  it('retains the 40 by 4 foot entrance header size and separate review files', () => {
    expect([banner.wIn, banner.hIn]).toEqual([480, 48]);
    expect(banner.wIn).toBe(SJB_TAILGATE_DIMENSIONS.stadiumEntry.headerWidthIn);
    expect(banner.hIn).toBe(SJB_TAILGATE_DIMENSIONS.stadiumEntry.headerHeightIn);
    expect(banner.scale).toBe('1:10');
    expect(banner.status).toBe('In progress · Not for release');
    expect(SJB_TAILGATE_SOURCES.find(row => row.id === banner.id)?.url).toBe(banner.svg);
    expect(SJB_DESIGNER_FILES.find(row => row.id === banner.id)?.image).toBe(banner.image);
    expect(SJB_SELECTABLE_ASSETS.filter(row => row.id.startsWith(banner.id)).map(row => row.url)).toEqual([banner.svg, banner.pdf, banner.zip]);
    const work = SJB_WORKSTREAMS.find(row => row.id === 'tailgate-dimensions');
    expect(work?.updated).toBe('2026-12-10');
    expect(work?.previews?.some(row => row.url === banner.image)).toBe(true);
    expect(work?.links?.some(row => row.url === banner.svg)).toBe(true);
  });
});
