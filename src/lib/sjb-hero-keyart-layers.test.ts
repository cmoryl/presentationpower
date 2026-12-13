import { describe, expect, it } from 'vitest';
import { SJB_HERO_KEYART_IDS, SJB_HERO_KEYART_LAYERS } from './sjb-hero-keyart-layers';

describe('Bowl home key-art layers', () => {
  it('gives the VS, pre-game and halftime slides (no combined performers slide) four separate layers each', () => {
    expect([...SJB_HERO_KEYART_IDS]).toEqual(['teams', 'pregame', 'halftime']);
    const all = SJB_HERO_KEYART_IDS.flatMap((id) => {
      const l = SJB_HERO_KEYART_LAYERS[id];
      return [l.background, l.artwork, l.people, l.lettering];
    });
    expect(all).toHaveLength(12);
    expect(new Set(all).size).toBe(12);
    for (const url of all) expect(url).toMatch(/-layer-(background|artwork|people|lettering)(-clean)?-2880x1237\.webp$/);
  });
  it('uses the clean far background on every key-art slide', () => {
    for (const id of SJB_HERO_KEYART_IDS) expect(SJB_HERO_KEYART_LAYERS[id].background).toContain('-layer-background-clean-');
  });
});
