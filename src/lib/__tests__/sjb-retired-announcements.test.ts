import { describe, expect, it } from 'vitest';
import { SJB_CALENDAR_MODES, SJB_CALENDAR_POSTS, SJB_CALENDAR_SIZES, sjbCalendarDesign } from '../sjb-social-calendar';
import { SJB_CALENDAR_FORMATS, sjbCalendarSequence, sjbCalendarSequenceCanvaUrl } from '../sjb-calendar-formats';
import { SJB_RECENT_CANVA, SJB_RECENT_CANVA_ORIGINALS } from '../sjb-recent-canva';
import { SJB_REVEAL_MATCHUP, SJB_REVEAL_RETIRED_MATCHUP, SJB_TEAM_ANNOUNCE_POSTS } from '../sjb-social-reveal';
import { SJB_VARSITY_TEMPLATES, SJB_VARSITY_TEMPLATE_SOURCES } from '../sjb-social-varsity';
import { SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';
import { SJB_DEVELOPMENT_SETS } from '../sjb-development-imagery';
import { SJB_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_RECENT_UPDATES } from '../sjb-recent-updates';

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
  it('retires only the old VS placeholder and keeps nine frames plus the five current announcement posts', () => {
    expect(SJB_VARSITY_TEMPLATES).toHaveLength(9);
    expect(SJB_VARSITY_TEMPLATE_SOURCES).toHaveLength(10);
    expect(SJB_VARSITY_TEMPLATES.some(template => template.file === 'template-VS-Teams.jpg')).toBe(false);
    expect(SJB_REVEAL_MATCHUP).toEqual([]);
    expect(SJB_REVEAL_RETIRED_MATCHUP.map(style => style.key)).toEqual(['cream', 'white']);
    expect(SJB_TEAM_ANNOUNCE_POSTS).toHaveLength(5);
    const publicListings = JSON.stringify({
      assets: SJB_SELECTABLE_ASSETS,
      development: SJB_DEVELOPMENT_SETS,
      designer: SJB_DESIGNER_FILES,
      updates: SJB_RECENT_UPDATES,
    });
    expect(publicListings).not.toMatch(/VS-Teams|Teams Announced · VS|Teams Announced VS/i);
    expect(sjbCalendarDesign('02', 'set2', '1350')?.id).toBe('DAHai_eitCA');
  });
});
