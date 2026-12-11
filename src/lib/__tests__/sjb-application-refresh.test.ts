import { describe, it, expect } from 'vitest';
import { SJB_APPLICATION_TEMPLATES } from '../sjb-application-templates';
import { SJB_APPLICATION_REFRESH } from '../sjb-application-refresh';
describe('Bowl AV and document source refresh', () => {
  it('covers every AV and document template without changing sizes or page counts', () => {
    const originals = SJB_APPLICATION_TEMPLATES.filter(t => t.surface === 'motion' || t.surface === 'documents');
    expect(SJB_APPLICATION_REFRESH).toHaveLength(26);
    for (const t of originals) {
      const refreshed = SJB_APPLICATION_REFRESH.find(r => r.id === t.id);
      expect(refreshed?.width).toBe(t.width);
      expect(refreshed?.height).toBe(t.height);
      expect(refreshed?.pages).toBe(t.pages);
      expect(t.sourceUrl.length).toBeGreaterThan(0);
      expect(t.styledSourceUrl?.endsWith('.pptx')).toBe(true);
      expect(t.proofUrl?.endsWith('.pdf')).toBe(true);
    }
  });
  it('retains original Word and transparent SVG sources separately', () => {
    expect(SJB_APPLICATION_TEMPLATES.find(t => t.id === 'letterhead-letter')?.format).toBe('Word');
    expect(SJB_APPLICATION_TEMPLATES.find(t => t.id === 'speaker-hd-light')?.format).toBe('Layered SVG');
  });
});
