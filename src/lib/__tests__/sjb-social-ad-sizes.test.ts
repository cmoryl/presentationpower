import { describe, expect, it } from 'vitest';
import { SJB_SOCIAL_AD_SIZES } from '../sjb-social-ad-sizes';
import { SJB_SELECTED_BILLBOARDS } from '../sjb-selected-billboards';

describe('active Socials ad sizes', () => {
  it('keeps only formats used by the seven selected campaign designs', () => {
    expect(SJB_SOCIAL_AD_SIZES.map(group => group.size)).toEqual(['1728×512', '840×400']);
    expect(SJB_SOCIAL_AD_SIZES.flatMap(group => group.designs).map(board => board.id).sort()).toEqual(SJB_SELECTED_BILLBOARDS.map(board => board.id).sort());
    expect(SJB_SOCIAL_AD_SIZES.flatMap(group => group.designs)).toHaveLength(7);
  });
});