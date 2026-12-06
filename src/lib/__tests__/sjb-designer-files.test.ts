import { describe, expect, it } from 'vitest';
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES, filterSjbDesignerFiles, sjbDesignerFilesForAccess } from '../sjb-designer-files';
import { SJB_VARSITY_TEMPLATES } from '../sjb-social-varsity';

describe('Bowl designer live-source handoff', () => {
  it('provides the same curated public downloads on share, signed-out and resolving sessions', () => {
    expect(sjbDesignerFilesForAccess(true, 'designer')).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(sjbDesignerFilesForAccess(false, undefined)).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(sjbDesignerFilesForAccess(false, null)).toBe(SJB_PUBLIC_DESIGNER_FILES);
    expect(SJB_PUBLIC_DESIGNER_FILES).toHaveLength(27);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).every(link => link.kind !== 'canva' && link.url.startsWith('/'))).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id.startsWith('artist-') || file.id.startsWith('stock-'))).toBe(false);
  });
  it('adds live Canva masters only for a confirmed signed-in app session', () => {
    expect(sjbDesignerFilesForAccess(false, 'designer')).toBe(SJB_DESIGNER_FILES);
    expect(SJB_DESIGNER_FILES.flatMap(file => file.files).some(link => link.kind === 'canva')).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).some(link => link.kind === 'canva')).toBe(false);
  });
  it('includes each of the ten supplied layered masters without unfinished animation downloads', () => {
    for (const template of SJB_VARSITY_TEMPLATES) {
      const file = SJB_DESIGNER_FILES.find(item => item.id === `varsity-${template.file}`);
      expect(file?.files.map(link => link.url)).toEqual([template.psdUrl, template.canvaUrl]);
    }
    expect(SJB_DESIGNER_FILES.flatMap(file => file.files).some(link => /animated|booth.*log|redemption.*log/i.test(link.url))).toBe(false);
  });
  it('includes all six gift SVGs and all twelve separate Creator Zone source packs', () => {
    expect(SJB_DESIGNER_FILES.find(file => file.id === 'gift-certificate')?.files.filter(link => link.kind === 'source')).toHaveLength(6);
    expect(SJB_DESIGNER_FILES.filter(file => file.id.startsWith('kit-'))).toHaveLength(12);
  });
  it('combines category and multi-term file-format search', () => {
    const found = filterSjbDesignerFiles(SJB_DESIGNER_FILES, 'Signage', 'feather AI');
    expect(found.map(file => file.id)).toEqual(['feather-flags']);
    expect(filterSjbDesignerFiles(SJB_DESIGNER_FILES, 'Social & digital', 'feather AI')).toEqual([]);
  });
});