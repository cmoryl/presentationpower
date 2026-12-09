import { describe, expect, it } from 'vitest';
import { SJB_STAGE_ILLUSTRATOR_SETS, SJB_STAGE_ILLUSTRATOR_BLEED_IN, sjbStageIllustratorPiece } from '../sjb-stage-illustrator';
describe('Tailgate Illustrator working handoff', () => {
  it('keeps each of the four existing export sets complete with eight separate pieces', () => {
    expect(SJB_STAGE_ILLUSTRATOR_SETS.map(set => [set.id, set.pieces.length])).toEqual([['a', 8], ['b', 8], ['c', 8], ['b-review', 8]]);
  });
  it('keeps all four strips at 20 inches by 20 feet in every set', () => {
    for (const set of SJB_STAGE_ILLUSTRATOR_SETS) {
      expect(set.pieces.filter(piece => piece.key.startsWith('strip')).map(piece => [piece.wIn, piece.hIn])).toEqual([[20,240],[20,240],[20,240],[20,240]]);
    }
  });
  it('keeps both pennants at the supplied seven by twenty foot envelope', () => {
    for (const set of SJB_STAGE_ILLUSTRATOR_SETS) expect(set.pieces.filter(piece => piece.key.startsWith('pennant')).map(piece => [piece.wIn,piece.hIn])).toEqual([[84,240],[84,240]]);
  });
  it('keeps one continuous 32 by 5 foot lower front in each set', () => {
    for (const set of SJB_STAGE_ILLUSTRATOR_SETS) expect(set.pieces.filter(piece => piece.key==='front').map(piece => [piece.wIn,piece.hIn])).toEqual([[384,60]]);
  });
  it('uses the printer-confirmed half-inch bleed on each edge', () => {
    expect(SJB_STAGE_ILLUSTRATOR_BLEED_IN).toBe(0.5);
  });
  it('maps separate issued piece IDs to their own template instead of another look', () => {
    expect(sjbStageIllustratorPiece('b', 'tailgate-stage-strip-inner-left-b')?.file).toBe('sjb-tailgate-strip-inner-left-b-none-20x240in-template.pdf');
    expect(sjbStageIllustratorPiece('b-review', 'pennant-right')?.file).toBe('sjb-tailgate-pennant-right-b-review-none-84x240in-template.pdf');
  });
});