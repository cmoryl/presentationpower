import { describe, expect, it } from 'vitest';
import { SJB_PERFORMER_FRAMES, SJB_PERFORMER_FRAME_LOOKS } from '../sjb-performer-frames';
import { SJB_TALENT_BANNER } from '../sjb-talent-banner';
import { SJB_ENTERTAINMENT_BANNER } from '../sjb-entertainment-banner';
import { SJB_TALENT_TICKETERA, SJB_ENTERTAINMENT_TICKETERA } from '../sjb-ticketera-sizes';
const key = (s: { w: number; h: number }) => `${s.w}x${s.h}`;
describe('performer frames', () => {
  it('keeps the original square, feed and story frames', () => {
    expect(SJB_PERFORMER_FRAMES.map(key)).toEqual(['1080x1080', '1080x1350', '1080x1920']);
  });
  it('has a frame for every size of the talent banner set', () => {
    const sizes = new Set(SJB_PERFORMER_FRAME_LOOKS.find(l => l.id === 'talent')!.sizes.map(key));
    for (const s of [...SJB_TALENT_BANNER, ...SJB_TALENT_TICKETERA]) expect(sizes.has(key(s))).toBe(true);
  });
  it('has a frame for every size of the matchup ad set', () => {
    const sizes = new Set(SJB_PERFORMER_FRAME_LOOKS.find(l => l.id === 'matchup')!.sizes.map(key));
    for (const s of [...SJB_ENTERTAINMENT_BANNER, ...SJB_ENTERTAINMENT_TICKETERA]) expect(sizes.has(key(s))).toBe(true);
  });
});
