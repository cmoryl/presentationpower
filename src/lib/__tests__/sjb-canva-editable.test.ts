import { describe, expect, it } from 'vitest';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { sjbCanvaEditable } from '../sjb-canva-editable';
import { sjbIllustratorMaster } from '../sjb-illustrator-masters';
describe('public editable Canva exports', () => {
  it('gives every public Canva link a downloadable PowerPoint and PDF', () => {
    const canva = SJB_PUBLIC_DESIGNER_FILES.flatMap(f => f.files).filter(l => l.kind === 'canva' && !/\/view$/.test(l.url)); // view-only links (Merch Mercado) carry no editable export
    expect(canva.length).toBeGreaterThan(30);
    const missing = canva.filter(l => { const ex = sjbCanvaEditable(l.url); return !ex?.pptx?.endsWith('.pptx') || !ex?.pdf?.endsWith('.pdf'); }).map(l => l.url);
    expect(missing).toEqual([]);
  });
  it('keeps exact Illustrator vector packages for all sixteen performer campaign designs; only listed designs link theirs publicly', () => {
    const ids = ['DAHdKQUr9hs', 'DAHdLzKyrsI', 'DAHdL-wOhdA', 'DAHdL0OfcGw', 'DAHdL6LXOU8', 'DAHdLynN9q0', 'DAHdL8RoXZo', 'DAHdL1GNliI', 'DAHdLyR18YA', 'DAHdL94OE6Y', 'DAHdL2Ij0Wg', 'DAHdL9w7Xb8', 'DAHctmHxKwc', 'DAHcrvCO2xU', 'DAHcyktT4bA', 'DAHcyt-6Qy4'];
    for (const id of ids) expect(sjbIllustratorMaster(id)).toMatch(/\.zip$/);
    const links = SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).filter(link => link.label.includes('Illustrator vector package (SVG)'));
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link.url).toMatch(/\.zip$/);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).filter(link => link.label.includes('Import into Canva (.pptx)')).length).toBeGreaterThan(30);
  });
});
