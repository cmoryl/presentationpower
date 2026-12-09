import { describe, expect, it } from 'vitest';
import { bowlAssetsForAccess } from '../sjb-asset-index';
import { SJB_GIFT_EXAMPLES } from '../sjb-gift-examples';

describe('giveaway examples access', () => {
  it('excludes live giveaway files even from signed-in admin asset browsing', () => {
    for (const [signedIn, share, admin] of [[false, true, false], [true, false, true]] as const) {
      const gifts = bowlAssetsForAccess(signedIn, share, admin).filter(asset => /sjb-gift-certificate/i.test(`${asset.url} ${asset.file}`));
      expect(gifts).toHaveLength(6);
      expect(gifts.map(asset => asset.url).sort()).toEqual(SJB_GIFT_EXAMPLES.flatMap(v => v.images.map(image => image.url)).sort());
    }
  });
});