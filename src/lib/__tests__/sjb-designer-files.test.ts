import { describe, expect, it } from 'vitest';
import { SJB_DESIGNER_FILES, filterSjbDesignerFiles, sjbDesignerFilesForAccess } from '../sjb-designer-files';
import { SJB_VARSITY_TEMPLATES } from '../sjb-social-varsity';

describe('Bowl designer live-source handoff', () => {
  it('excludes live files on share pages even with a signed-in session', () => {
    expect(sjbDesignerFilesForAccess(true, 'designer')).toEqual([]);
  });
  it('waits for a confirmed sign-in', () => {
    expect(sjbDesignerFilesForAccess(false, undefined)).toEqual([]);
    expect(sjbDesignerFilesForAccess(false, null)).toEqual([]);
    expect(sjbDesignerFilesForAccess(false, 'designer')).toBe(SJB_DESIGNER_FILES);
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