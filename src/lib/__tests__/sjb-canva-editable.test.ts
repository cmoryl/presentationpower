import { describe, expect, it } from 'vitest';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { sjbCanvaEditable } from '../sjb-canva-editable';
import { sjbIllustratorMaster } from '../sjb-illustrator-masters';
describe('public editable Canva exports', () => {
  it('gives every public Canva link a downloadable PowerPoint and PDF', () => {
    const canva = SJB_PUBLIC_DESIGNER_FILES.flatMap(f => f.files).filter(l => l.kind === 'canva');
    expect(canva.length).toBeGreaterThan(30);
    for (const l of canva) { const ex = sjbCanvaEditable(l.url); expect(ex?.pptx).toMatch(/\.pptx$/); expect(ex?.pdf).toMatch(/\.pdf$/); }
  });
  it('offers exact Illustrator vector packages for all sixteen performer campaign designs', () => {
    const ids = ['DAHdKQUr9hs', 'DAHdLzKyrsI', 'DAHdL-wOhdA', 'DAHdL0OfcGw', 'DAHdL6LXOU8', 'DAHdLynN9q0', 'DAHdL8RoXZo', 'DAHdL1GNliI', 'DAHdLyR18YA', 'DAHdL94OE6Y', 'DAHdL2Ij0Wg', 'DAHdL9w7Xb8', 'DAHctmHxKwc', 'DAHcrvCO2xU', 'DAHcyktT4bA', 'DAHcyt-6Qy4'];
    for (const id of ids) expect(sjbIllustratorMaster(id)).toMatch(/\.zip$/);
    const links = SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).filter(link => link.label.includes('Illustrator vector package (SVG)'));
    expect(new Set(links.map(link => link.url)).size).toBe(16);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).filter(link => link.label.includes('Import into Canva (.pptx)')).length).toBeGreaterThan(30);
  });
});
