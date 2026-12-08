import { describe, expect, it } from 'vitest';
import { SJB_RECREATED_FRAMES } from '../sjb-recreated-frames';
describe('Recreated frame-only variations', () => {
  it('uses only the four source frame groups, never content objects', () => {
    for (const frame of SJB_RECREATED_FRAMES) {
      expect(frame.sourceDesignId).toBe('DAHdKF6WVyg');
      expect(frame.sourcePage).toBe(1);
      expect(frame.sourceGroups).toEqual(frame.style === 'full' ? [1, 2, 3, 4] : [1, 2]);
    }
  });
  it('provides two frame-only choices at seven sizes with separate vector and raster files', () => {
    expect(SJB_RECREATED_FRAMES).toHaveLength(28);
    expect(new Set(SJB_RECREATED_FRAMES.flatMap(f => [f.url, f.url2x, f.svg])).size).toBe(84);
    for (const tone of ['light', 'dark']) for (const style of ['full', 'minimal']) expect(SJB_RECREATED_FRAMES.filter(f => f.style === style && f.tone === tone).map(f => [f.width, f.height])).toEqual([[1291,918],[1080,1080],[1080,1350],[1080,1440],[1080,1920],[1920,1080],[1200,628]]);
  });
});