import { describe, expect, it } from 'vitest';
import { SJB_CALENDAR_MODES, SJB_CALENDAR_MODE_SOURCES, SJB_CALENDAR_POSTS, SJB_CALENDAR_SIZES, sjbCalendarDesign } from '../sjb-social-calendar';
import { SJB_CALENDAR_FORMATS, sjbCalendarSequence, sjbCalendarSequenceCanvaUrl } from '../sjb-calendar-formats';
import { SJB_RECENT_CANVA, SJB_RECENT_CANVA_ORIGINALS } from '../sjb-recent-canva';
import { SJB_REVEAL_MATCHUP, SJB_REVEAL_RETIRED_MATCHUP, SJB_TEAM_ANNOUNCE_POSTS } from '../sjb-social-reveal';
import { SJB_VARSITY_TEMPLATES, SJB_VARSITY_TEMPLATE_SOURCES } from '../sjb-social-varsity';
import { SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';
import { SJB_DEVELOPMENT_SETS } from '../sjb-development-imagery';
import { SJB_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_RECENT_UPDATES } from '../sjb-recent-updates';
import { SJB_CANVA_COLLECTIONS, SJB_CANVA_COLLECTION_SOURCES } from '../sjb-canva-gallery';
import { canvaSyncTargets, SJB_SEQUENCE_FRAME_IDS } from '../canva-sync-targets';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_EVENT_SIGNS, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from '../sjb-event-signs';
import signSources from '../sjb-event-signs-tailgate.json';

describe('obsolete Bowl announcement artwork', () => {
  for (const slug of ['table-wrap-main-front', 'table-wrap-side-cube']) {
    it(`excludes unused ${slug} from signs and packs while retaining its source`, () => {
      expect(signSources.some(sign => sign.slug === slug)).toBe(true);
      expect(SJB_EVENT_SIGNS.some(sign => sign.slug === slug)).toBe(false);
      expect(SJB_SELECTABLE_ASSETS.some(asset => asset.id === `table-wrap/${slug}`)).toBe(false);
    });
  }
  it('keeps the three supplied wayfinding colourways and separate Registration cubes', () => {
    expect(SJB_FOOTBALL_WAYFINDING.map(sign => sign.colour)).toEqual(['sky', 'dark', 'gold']);
    expect(SJB_REGISTRATION_TABLE_WRAPS).toHaveLength(5);
  });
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
  it('retains Feed option pages 1, 7 and 8 while preserving all nine originals', () => {
    const original = SJB_RECENT_CANVA_ORIGINALS.find(d => d.id === 'DAHch0uZhy0');
    expect(original?.pages).toHaveLength(9);
    expect(SJB_RECENT_CANVA.find(d => d.id === 'DAHch0uZhy0')?.pages).toEqual(original?.pages.filter((_, i) => [0, 6, 7].includes(i)));
  });
  it('removes football feed option 9 from active listings but keeps its original source', () => {
    const original = SJB_RECENT_CANVA_ORIGINALS.find(d => d.id === 'DAHch0uZhy0')?.pages[8];
    if (!original) throw new Error('Missing archived football feed option 9');
    expect(original.download).toBe('san-juan-bowl-social-options-9.png');
    expect(SJB_RECENT_CANVA.flatMap(d => d.pages).some(page => page.image === original.image)).toBe(false);
    expect(SJB_SELECTABLE_ASSETS.some(asset => asset.url === original.image)).toBe(false);
  });
  it('retires only the old VS placeholder and keeps nine frames plus the three current announcement posts', () => {
    expect(SJB_VARSITY_TEMPLATES).toHaveLength(9);
    expect(SJB_VARSITY_TEMPLATE_SOURCES).toHaveLength(10);
    expect(SJB_VARSITY_TEMPLATES.some(template => template.file === 'template-VS-Teams.jpg')).toBe(false);
    expect(SJB_REVEAL_MATCHUP).toEqual([]);
    expect(SJB_REVEAL_RETIRED_MATCHUP.map(style => style.key)).toEqual(['cream', 'white']);
    expect(SJB_TEAM_ANNOUNCE_POSTS).toHaveLength(3);
    const publicListings = JSON.stringify({
      assets: SJB_SELECTABLE_ASSETS,
      development: SJB_DEVELOPMENT_SETS,
      designer: SJB_DESIGNER_FILES,
      updates: SJB_RECENT_UPDATES,
    });
    expect(publicListings).not.toMatch(/VS-Teams|Teams Announced · VS|Teams Announced VS/i);
  });
  it('retires Sets 2–4 everywhere active while preserving their original source registrations', () => {
    expect(SJB_CALENDAR_MODES.map(mode => mode.id)).toEqual(['light']);
    expect(SJB_CALENDAR_MODE_SOURCES.map(mode => mode.id)).toEqual(['dark', 'light', 'set2', 'set3', 'set4']);
    expect(SJB_CANVA_COLLECTIONS.map(collection => collection.id)).toEqual(['bold-graphic', 'light-action', 'light-cinematic']);
    expect(SJB_CANVA_COLLECTION_SOURCES.map(collection => collection.id)).toEqual(['bold-graphic', 'stadium-night', 'action-spotlight', 'launch', 'light-action', 'light-cinematic']);
    expect(SJB_DEVELOPMENT_SETS.some(set => ['set2', 'set3', 'set4'].includes(set.id))).toBe(false);
    expect(SJB_SELECTABLE_ASSETS.some(asset => ['Social-set2', 'Social-set3', 'Social-set4'].includes(asset.group))).toBe(false);
    expect(sjbCalendarDesign('02', 'set2', '1350')?.id).toBe('DAHai_eitCA');

    const targets = canvaSyncTargets();
    expect(targets.some(target => target.group === 'sequence')).toBe(false);
    for (const id of SJB_SEQUENCE_FRAME_IDS) expect(targets.some(target => target.id === id)).toBe(false);
    expect(targets.some(target => target.id === 'DAHap9Nqgk8')).toBe(false);
    expect(JSON.stringify(SJB_RECENT_UPDATES)).not.toContain('set2-ground');
    expect(SJB_WORKSTREAMS.find(work => work.id === 'social-varsity-print')?.specs.some(spec => spec.includes('campaign Sets 2–4 retired'))).toBe(true);
  });
});
