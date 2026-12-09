import { describe, expect, it } from 'vitest';
import { SJB_VIP_HEADER, SJB_BARRIER_BANNER } from '../sjb-entrances';
describe('Entrance banner handoff', () => {
  it('uses the supplied 16 by 3 ft VIP header area', () => {
    expect([SJB_VIP_HEADER.wIn, SJB_VIP_HEADER.hIn]).toEqual([192, 36]);
  });
  it('holds the barrier finished size for the printer rather than assigning the structure height', () => {
    expect(SJB_BARRIER_BANNER.widthIn).toBe(90);
    expect(SJB_BARRIER_BANNER.finishedHeightIn).toBeNull();
  });
});