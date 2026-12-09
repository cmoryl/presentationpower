import { describe, expect, it } from 'vitest';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { sjbCanvaEditable } from '../sjb-canva-editable';
describe('public editable Canva exports', () => {
  it('gives every public Canva link a downloadable PowerPoint and PDF', () => {
    const canva = SJB_PUBLIC_DESIGNER_FILES.flatMap(f => f.files).filter(l => l.kind === 'canva');
    expect(canva.length).toBeGreaterThan(30);
    for (const l of canva) { const ex = sjbCanvaEditable(l.url); expect(ex?.pptx).toMatch(/\.pptx$/); expect(ex?.pdf).toMatch(/\.pdf$/); }
  });
});
