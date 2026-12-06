import { describe, expect, it } from 'vitest';
import { SJB_CALENDAR_MODES, SJB_CALENDAR_POSTS, SJB_CALENDAR_SIZES, sjbCalendarDesign } from '../sjb-social-calendar';
import { SJB_CALENDAR_FORMATS, sjbCalendarSequence, sjbCalendarSequenceCanvaUrl } from '../sjb-calendar-formats';
import { SJB_RECENT_CANVA, SJB_RECENT_CANVA_ORIGINALS } from '../sjb-recent-canva';
import { SJB_REVEAL_MATCHUP } from '../sjb-social-reveal';

describe('obsolete Bowl announcement artwork', () => {
  for (const post of ['05', '08', '12', '14', '15']) {
    it(`retires post ${post} artwork and sequence links without deleting the dated plan`, () => {
      expect(SJB_CALENDAR_POSTS.some(p => p.n === post)).toBe(true);
      for (const mode of SJB_CALENDAR_MODES) {
        for (const size of SJB_CALENDAR_SIZES) expect(sjbCalendarDesign(post, mode.id, size.id)).toBeNull();
        for (const format of SJB_CALENDAR_FORMATS) {
          expect(sjbCalendarSequence(post, mode.id, format.id)).toBeNull();
          expect(sjbCalendarSequenceCanvaUrl(post, mode.id, format.id)).toBeNull();
        }
      }
    });
  }
  it('retains Feed option pages 1, 7, 8 and 9 while preserving all nine originals', () => {
    const original = SJB_RECENT_CANVA_ORIGINALS.find(d => d.id === 'DAHch0uZhy0');
    expect(original?.pages).toHaveLength(9);
    expect(SJB_RECENT_CANVA.find(d => d.id === 'DAHch0uZhy0')?.pages).toEqual(original?.pages.filter((_, i) => [0, 6, 7, 8].includes(i)));
  });
  it('retains current Cream and White matchup styles and unrelated ticket ads', () => {
    expect(SJB_REVEAL_MATCHUP.map(style => style.key)).toEqual(['cream', 'white']);
    expect(sjbCalendarDesign('02', 'set2', '1350')?.id).toBe('DAHai_eitCA');
  });
});
