import { describe, expect, it } from 'vitest';
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES, filterSjbDesignerFiles, sjbDesignerFilesForAccess } from '../sjb-designer-files';
import { SJB_VARSITY_TEMPLATES } from '../sjb-social-varsity';

describe('Bowl designer live-source handoff', () => {
  it('provides the same curated public downloads on share, signed-out and resolving sessions', () => {
    expect(sjbDesignerFilesForAccess(true, 'designer')).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(sjbDesignerFilesForAccess(false, undefined)).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(sjbDesignerFilesForAccess(false, null)).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(SJB_PUBLIC_DESIGNER_FILES).toHaveLength(27);
    for (const id of ['tailgate-current-banner', 'tailgate-white-banner-review', 'football-wayfinding']) expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === id)).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).every(link => link.kind !== 'canva' && link.url.startsWith('/'))).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'artist-originals' || file.id.startsWith('artist-DAH') || file.id.startsWith('stock-'))).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'artist-myke-towers-original')).toBe(true);
  });
  it('adds the two public team-logo packages but not the staff-only university guide', () => {
    expect(SJB_PUBLIC_DESIGNER_FILES.filter(file => file.id === 'team-logos-home' || file.id === 'team-logos-away')).toHaveLength(2);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'south-alabama-university-guide')).toBe(false);
    expect(SJB_DESIGNER_FILES.some(file => file.id === 'south-alabama-university-guide')).toBe(true);
  });
  it('adds live Canva masters only for a confirmed signed-in app session', () => {
    expect(sjbDesignerFilesForAccess(false, 'designer')).toBe(SJB_DESIGNER_FILES);
    expect(SJB_DESIGNER_FILES.flatMap(file => file.files).some(link => link.kind === 'canva')).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).some(link => link.kind === 'canva')).toBe(false);
  });
  it('includes each of the nine active layered masters without unfinished animation downloads', () => {
    for (const template of SJB_VARSITY_TEMPLATES) {
      const file = SJB_DESIGNER_FILES.find(item => item.id === `varsity-${template.file}`);
      expect(file?.files.map(link => link.url)).toEqual([template.psdUrl, template.canvaUrl]);
    }
    expect(SJB_DESIGNER_FILES.flatMap(file => file.files).some(link => /animated|booth.*log|redemption.*log/i.test(link.url))).toBe(false);
  });
  it('withholds giveaway live files from both handoffs and preserves private Creator Zone exclusions', () => {
    expect(SJB_DESIGNER_FILES.some(file => file.id === 'gift-certificate')).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'gift-certificate')).toBe(false);
    expect(SJB_DESIGNER_FILES.filter(file => file.id.startsWith('kit-'))).toHaveLength(0); // admin-only comps
  });
  it('combines category and multi-term file-format search', () => {
    const found = filterSjbDesignerFiles(SJB_DESIGNER_FILES, 'Signage', 'feather AI');
    expect(found.map(file => file.id)).toEqual(['feather-flags']);
    expect(filterSjbDesignerFiles(SJB_DESIGNER_FILES, 'Social & digital', 'feather AI')).toEqual([]);
  });
});

describe("designer live sources stay current", () => {
  it("lists the December 8 additions", () => {
    const ids = SJB_DESIGNER_FILES.map((f) => f.id);
    for (const id of ["frames-light", "frames-dark", "team-billboards", "approved-shirt", "football-wayfinding", "registration-table-wraps", "hotel-elevators", "team-trifold", "tailgate-stage-live", "tailgate-superseded-layouts"]) expect(ids).toContain(id);
  });
  it("never puts Canva edit links on the public list", () => {
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap((f) => f.files).some((l) => l.kind === "canva")).toBe(false);
  });
});
