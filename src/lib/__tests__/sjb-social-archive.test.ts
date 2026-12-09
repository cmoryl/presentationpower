import { describe, expect, it } from 'vitest';
import { SJB_SOCIAL_ARCHIVE } from '../sjb-social-archive';
describe('preserved campaign archive', () => {
  it('contains all five looks and retired announcements without active releases', () => {
    expect(SJB_SOCIAL_ARCHIVE.map(card => card.id)).toEqual(['set2', 'set3', 'set4', 'light', 'dark', 'retired-announcements']);
    expect(SJB_SOCIAL_ARCHIVE.find(card => card.id === 'light')?.status).toBe('Parked');
    expect(SJB_SOCIAL_ARCHIVE.find(card => card.id === 'set2')?.status).toBe('Retired');
    expect(SJB_SOCIAL_ARCHIVE.every(card => card.images.length > 0)).toBe(true);
  });
});
