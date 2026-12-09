import { describe, it, expect } from 'vitest';
import { SJB_TAILGATE_DIAGRAM, SJB_TAILGATE_DIAGRAM_PROVENANCE } from '../sjb-tailgate-diagram';
import { SJB_TAILGATE_STAGE_LOOKS } from '../sjb-tailgate-stage-looks';
import { SJB_ASSET_INDEX } from '../sjb-asset-index';

describe('Tailgate concepts on the supplied December 9 diagram', () => {
  it('maps A, updated B and C to the same seven supplied areas', () => {
    expect(SJB_TAILGATE_DIAGRAM_PROVENANCE.referencePixels).toEqual([1920, 1183]);
    expect(SJB_TAILGATE_DIAGRAM_PROVENANCE.looks.map(look => look.id)).toEqual(['a', 'b', 'c']);
    for (const look of SJB_TAILGATE_DIAGRAM_PROVENANCE.looks) {
      expect(look.pixels).toEqual([5760, 3549]);
      expect(look.placements.map(piece => piece.piece)).toEqual(['strip-outer-left', 'strip-inner-left', 'strip-inner-right', 'strip-outer-right', 'pennant-left', 'pennant-right', 'front']);
      expect(look.placements.find(piece => piece.piece === 'front')?.slotPixels).toEqual([517, 952, 1421, 1106]);
      for (const piece of look.placements) expect(piece.sourceSha256).toMatch(/^[a-f0-9]{64}$/);
    }
  });
  it('keeps current A and original artwork elevations unchanged', () => {
    expect(SJB_TAILGATE_STAGE_LOOKS.filter(look => look.status === 'Current').map(look => look.id)).toEqual(['a']);
    for (const look of SJB_TAILGATE_STAGE_LOOKS) expect(SJB_TAILGATE_DIAGRAM[look.id].image).not.toBe(look.elevation);
  });
  it('classifies all mapped images as reference proofs without new public source access', () => {
    for (const look of Object.values(SJB_TAILGATE_DIAGRAM)) {
      const asset = SJB_ASSET_INDEX.find(row => row.url === look.image);
      expect(asset?.status).toBe('Reference');
      expect(asset?.kind).toBe('preview');
      expect(asset?.areas).toContain('Tailgate');
      expect(asset?.public).toBe(false);
    }
  });
});
