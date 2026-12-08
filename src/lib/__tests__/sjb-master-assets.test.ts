import { expect, it } from 'vitest';
import { SJB_MASTER_ASSET_ZIP, SJB_ILLUSTRATOR_PIECES, SJB_ILLUSTRATOR_PIECE_ZIP } from '../sjb-master-assets';
it('provides exact vector pieces with individual and full-set downloads', () => {
  expect(SJB_ILLUSTRATOR_PIECES).toHaveLength(21);
  for (const p of SJB_ILLUSTRATOR_PIECES) {
    expect(p.url).toMatch(/^\/__l5e\/assets-v1\//);
    expect(p.image).toMatch(/^\/__l5e\/assets-v1\//);
  }
  expect(SJB_MASTER_ASSET_ZIP).toMatch(/master-assets-v2\.zip$/);
  expect(SJB_ILLUSTRATOR_PIECE_ZIP).toMatch(/pieces-v2\.zip$/);
});