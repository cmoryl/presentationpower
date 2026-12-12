import { describe, expect, it } from 'vitest';
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES, filterSjbDesignerFiles, sjbDesignerFilesForAccess } from '../sjb-designer-files';
import { SJB_VARSITY_TEMPLATES } from '../sjb-social-varsity';

describe('Bowl designer live-source handoff', () => {
  it('provides the same curated public downloads on share, signed-out and resolving sessions', () => {
    expect(sjbDesignerFilesForAccess(true, 'designer')).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(sjbDesignerFilesForAccess(false, undefined)).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(sjbDesignerFilesForAccess(false, null)).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(SJB_PUBLIC_DESIGNER_FILES.length).toBeGreaterThan(21);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'credentials')).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'football-wayfinding')).toBe(true);
    for (const id of ['tailgate-current-banner', 'tailgate-white-banner-review']) expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === id)).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).every(link => link.url.startsWith('/') || link.url.startsWith('https://'))).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'artist-originals' || file.id.startsWith('stock-'))).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.filter(file => file.id.startsWith('artist-DAH')).map(file => file.id)).toEqual(['artist-DAHcrvCO2xU', 'artist-DAHcyktT4bA', 'artist-DAHcyt-6Qy4', 'artist-DAHctmHxKwc', 'artist-DAHct7mfcRU']);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'artist-myke-towers-original')).toBe(true);
  });
  it('adds the two public team-logo packages but not the staff-only university guide', () => {
    expect(SJB_PUBLIC_DESIGNER_FILES.filter(file => file.id === 'team-logos-home' || file.id === 'team-logos-away')).toHaveLength(2);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'south-alabama-university-guide')).toBe(false);
    expect(SJB_DESIGNER_FILES.some(file => file.id === 'south-alabama-university-guide')).toBe(true);
  });
  it('gives public visitors the live Canva links too', () => {
    expect(sjbDesignerFilesForAccess(false, 'designer')).toBe(SJB_DESIGNER_FILES);
    expect(SJB_DESIGNER_FILES.flatMap(file => file.files).some(link => link.kind === 'canva')).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).some(link => link.kind === 'canva')).toBe(true);
  });
  it('withholds all jersey template masters while retaining original template sources', () => {
    expect(SJB_VARSITY_TEMPLATES).toHaveLength(9);
    expect(SJB_DESIGNER_FILES.some(file => file.id.startsWith('varsity-'))).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id.startsWith('varsity-'))).toBe(false);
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
    for (const id of ["frames-light", "frames-dark", "team-billboards", "approved-shirt", "football-wayfinding", "registration-table-wraps", "hotel-elevators", "team-trifold", "tailgate-stage-final"]) expect(ids).toContain(id);
  });
  it("puts live Canva links on the public list", () => {
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap((f) => f.files).some((l) => l.kind === "canva")).toBe(true);
  });
});
