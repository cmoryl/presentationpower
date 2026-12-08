import { expect, it } from 'vitest';
import { SJB_MASTER_ASSET_ZIP, SJB_ILLUSTRATOR_PIECES, SJB_ILLUSTRATOR_PIECE_ZIP } from '../sjb-master-assets';
import { SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';
import { SJB_RECREATED_FRAMES } from '../sjb-recreated-frames';
it('provides exact vector pieces with individual and full-set downloads', () => {
  expect(SJB_ILLUSTRATOR_PIECES).toHaveLength(21);
  for (const p of SJB_ILLUSTRATOR_PIECES) {
    expect(p.url).toMatch(/^\/__l5e\/assets-v1\//);
    expect(p.image).toMatch(/^\/__l5e\/assets-v1\//);
  }
  expect(SJB_MASTER_ASSET_ZIP).toMatch(/master-assets-v2\.zip$/);
  expect(SJB_ILLUSTRATOR_PIECE_ZIP).toMatch(/pieces-v2\.zip$/);
});

it('keeps every current light and dark frame format available in Master Assets', () => {
  const urls = new Set(SJB_SELECTABLE_ASSETS.map(asset => asset.url));
  expect(SJB_RECREATED_FRAMES.some(frame => frame.tone === 'light')).toBe(true);
  expect(SJB_RECREATED_FRAMES.some(frame => frame.tone === 'dark')).toBe(true);
  for (const frame of SJB_RECREATED_FRAMES) {
    expect(urls.has(frame.url)).toBe(true);
    expect(urls.has(frame.url2x)).toBe(true);
    expect(urls.has(frame.svg)).toBe(true);
  }
});