import { describe, expect, it } from 'vitest';
import { SJB_ON_FIELD_SCREENS as brief, SJB_ON_FIELD_SCREEN_SPECS, SJB_ON_FIELD_SCREEN_OPEN_ITEMS } from '../sjb-on-field-screens';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';

describe('Supplied on-field screen requirements', () => {
  it('records the actual screen pixels separately from video', () => {
    expect(brief.screen).toEqual({ width: 882, height: 666 });
    expect(brief.screen.width / brief.screen.height).not.toBe(brief.video.width / brief.video.height);
  });
  it('retains the supplied video requirements without inventing a 4K raster', () => {
    expect(brief.video).toEqual({ width: 1920, height: 1080, seconds: 15, fps: 30, codec: 'H.264', container: 'MP4', resolutions: ['1080p', '4K'] });
  });
  it('retains the supplied still-image density range', () => {
    expect(brief.artwork).toEqual({ minDpi: 72, maxDpi: 300 });
  });
  it('projects requirements and unresolved delivery decisions into the register', () => {
    const work = SJB_WORKSTREAMS.find(row => row.id === 'halftime-on-field-screens');
    for (const spec of SJB_ON_FIELD_SCREEN_SPECS) expect(work?.specs).toContain(spec);
    for (const item of SJB_ON_FIELD_SCREEN_OPEN_ITEMS) expect(work?.open).toContain(item);
    expect(work?.status).toBe('in progress');
    expect(work?.previews ?? []).toEqual([]);
  });
});
