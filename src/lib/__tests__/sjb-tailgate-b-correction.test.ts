import { describe, expect, it } from 'vitest';
import { SJB_TAILGATE_B_CORRECTION, SJB_TAILGATE_B_CORRECTION_PIECES } from '../sjb-tailgate-b-correction';
import { SJB_TAILGATE_B_TEMPLATE_PIECES } from '../sjb-tailgate-b-template';
import { SJB_TAILGATE_STAGE_LOOKS } from '../sjb-tailgate-stage-looks';
import { SJB_ASSET_INDEX } from '../sjb-asset-index';
describe('Partial Look B texture correction', () => {
 it('preserves supplied piece sizes and keeps all older URLs distinct', () => {
  expect(SJB_TAILGATE_B_CORRECTION_PIECES).toHaveLength(8);
  for (const piece of SJB_TAILGATE_B_CORRECTION_PIECES) {
   const prior=SJB_TAILGATE_B_TEMPLATE_PIECES.find(row=>row.id===piece.id);
   expect([piece.widthIn,piece.heightIn]).toEqual([prior?.widthIn,prior?.heightIn]);
   expect(piece.pdf).not.toBe(prior?.pdf);
  }
 });
 it('withholds failed pennant rasters and limits new decoration to front fields', () => {
  expect(SJB_TAILGATE_B_CORRECTION_PIECES.filter(piece=>piece.rasterAreas.length).map(piece=>piece.id)).toEqual(['front']);
  expect(SJB_TAILGATE_B_CORRECTION_PIECES.find(piece=>piece.id==='front')?.rasterAreas).toHaveLength(2);
 });
 it('keeps A alone current and correction files private tests', () => {
  expect(SJB_TAILGATE_STAGE_LOOKS.filter(look=>look.status==='Current').map(look=>look.id)).toEqual(['a']);
  expect(SJB_TAILGATE_B_CORRECTION.status).toBe('Test look, not approved');
  for (const piece of SJB_TAILGATE_B_CORRECTION_PIECES) {
   const asset=SJB_ASSET_INDEX.find(row=>row.url===piece.pdf);
   expect(asset?.status).toBe('Test'); expect(asset?.public).toBe(false);
  }
 });
});
