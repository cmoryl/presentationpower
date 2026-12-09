import { describe, expect, it } from 'vitest';
import { SJB_FRESNO_ACTION_PHOTOS, SJB_FRESNO_ACTION_PERMISSION } from '../sjb-fresno-action';
import { bowlAssetsForAccess, filterBowlAssets } from '../sjb-asset-index';
import { sjbMasterAssets } from '../sjb-asset-selection';

describe('supplied Fresno action photos', () => {
  it('records fourteen 4000 by 2667 original photos separately from web previews', () => {
    expect(SJB_FRESNO_ACTION_PHOTOS).toHaveLength(14);
    for (const photo of SJB_FRESNO_ACTION_PHOTOS) {
      expect([photo.width, photo.height]).toEqual([4000, 2667]);
      expect(photo.image).not.toBe(photo.preview);
      expect(photo.sha256).toMatch(/^[a-f0-9]{64}$/);
    }
  });
  it('honours confirmed public promotion and download permission in both relevant areas', () => {
    expect(SJB_FRESNO_ACTION_PERMISSION).toMatchObject({ public: true, promotion: true, downloads: true });
    const publicAssets = filterBowlAssets(bowlAssetsForAccess(false, true));
    for (const photo of SJB_FRESNO_ACTION_PHOTOS) {
      const row = publicAssets.find(asset => asset.url === photo.image);
      expect(row?.areas).toEqual(expect.arrayContaining(['Socials', 'Billboards']));
      expect(sjbMasterAssets().some(asset => asset.url === photo.image)).toBe(true);
      expect(row?.sourceLiveFile).not.toMatch(/dropbox/i);
    }
  });
});