import { describe, expect, it } from 'vitest';
import { SJB_PERFORMER_FRAMES } from '../sjb-performer-frames';
describe('performer frames', () => {
  it('covers square, feed and story sizes', () => {
    expect(SJB_PERFORMER_FRAMES.map(f => `${f.w}x${f.h}`)).toEqual(['1080x1080', '1080x1350', '1080x1920']);
  });
});
