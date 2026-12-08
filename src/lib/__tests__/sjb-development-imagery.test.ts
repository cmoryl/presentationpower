import { describe, it, expect } from 'vitest';
import { SJB_DEVELOPMENT_SETS } from '../sjb-development-imagery';
import { SJB_SOCIAL_STUDIO_COLLECTIONS } from '../sjb-social-studio';
describe('Bowl development imagery', () => {
  it('provides an individual area for every active campaign set', () => {
    for (const c of SJB_SOCIAL_STUDIO_COLLECTIONS) {
      const set = SJB_DEVELOPMENT_SETS.find(s => s.id === c.id);
      expect(set?.images.length).toBeGreaterThan(0);
      expect(set?.zip).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });
  it('provides originals and previews for every extracted piece', () => {
    for (const set of SJB_DEVELOPMENT_SETS) for (const image of set.images) {
      expect(image.url.length).toBeGreaterThan(0); expect(image.preview.length).toBeGreaterThan(0);
    }
    expect(SJB_DEVELOPMENT_SETS.find(s => s.id === 'varsity-cream')?.images).toHaveLength(88);
  });
  it('keeps Fresno State before South Alabama', () => {
    expect(SJB_DEVELOPMENT_SETS.find(s => s.id === 'matchup')?.images.map(i => i.label)).toEqual(['Fresno State', 'South Alabama']);
  });
  it('excludes obsolete conference and restricted standalone stock imagery', () => {
    expect(SJB_DEVELOPMENT_SETS.flatMap(s => s.images).some(i => /ACC|Sun Belt|Georgia Southern|Shutterstock/.test(i.label))).toBe(false);
  });
});