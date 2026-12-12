import { describe, expect, it } from 'vitest';
import { SJB_TEAM_HERO_ARTBOARD as ART, SJB_TEAM_PAGE_HEROES } from '../sjb-team-page-heroes';

describe('Bowl team page hero layers', () => {
  it.each(Object.entries(SJB_TEAM_PAGE_HEROES))('%s places picture layers in proportion, inside the artboard', (_team, hero) => {
    for (const layer of [hero.layers.namePlate, hero.layers.player]) {
      const [x, y, w, h] = layer.box;
      // Nothing is non-proportionally scaled: the placed box keeps the exported picture's shape.
      expect(Math.abs(w / h - layer.width / layer.height)).toBeLessThan(0.01);
      expect(x).toBeGreaterThanOrEqual(0); expect(y).toBeGreaterThanOrEqual(0);
      expect(x + w).toBeLessThanOrEqual(ART.width); expect(y + h).toBeLessThanOrEqual(ART.height);
    }
    expect(hero.layers.teamLogoSrc).not.toBe('');
  });
});
