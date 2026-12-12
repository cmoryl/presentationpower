import { describe, expect, it } from 'vitest';
import { SJB_TAILGATE_DESIGNED, SJB_TAILGATE_DESIGNED_PIECES } from '../sjb-tailgate-designed';
import { SJB_CONTINUOUS_FRONTS } from '../sjb-tailgate-continuous-front';
import { SJB_PUBLIC_DESIGNER_FILES, SJB_DESIGNER_FILES } from '../sjb-designer-files';
describe('Separate designed B alternative', () => {
  it('keeps eight pieces and the continuous 384 by 60 inch front', () => {
    expect(SJB_TAILGATE_DESIGNED_PIECES).toHaveLength(8);
    expect(SJB_TAILGATE_DESIGNED_PIECES.find(piece => piece.group === 'front')).toMatchObject({ wIn: 384, hIn: 60, pdf: SJB_CONTINUOUS_FRONTS.b.pdf });
  });
  it('stays unreleased and is no longer listed in designer files', () => {
    expect(SJB_TAILGATE_DESIGNED.status).toBe('In progress · Not for release');
    expect(SJB_DESIGNER_FILES.some(file => file.id === 'tailgate-designed-b')).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'tailgate-designed-b')).toBe(false);
  });
});