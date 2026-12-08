import { describe, expect, it } from 'vitest';
import { SJB_SOCIAL_STUDIO_COLLECTIONS, SJB_SOCIAL_STUDIO_DESIGNS, sjbSocialStudioSequences, filterSjbSocialStudio } from '../sjb-social-studio';
import { SJB_CALENDAR_MODES, SJB_CALENDAR_POSTS, SJB_CALENDAR_SIZES, sjbCalendarDesign } from '../sjb-social-calendar';
import { sjbAnnouncementArtworkRetired } from '../sjb-retired-announcements';
import { SJB_ADVERTISING_FORMATS } from '../sjb-advertising-designs';

describe('Bowl social page selection', () => {
  it('searches post names case-insensitively with existing filters', () => {
    const results = filterSjbSocialStudio('light', '1080×1350', 'all', '  TICKETS reminder  ');
    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({ post: '02', collectionId: 'light', height: 1350 });
    expect(filterSjbSocialStudio('light', '1080×1350', 'TV announcement', 'tickets')).toHaveLength(0);
  });
  it('searches the active style name and restores all designs when cleared', () => {
    expect(filterSjbSocialStudio('all', 'all', 'all', 'light action')).toHaveLength(88);
    expect(filterSjbSocialStudio('all', 'all', 'all', '')).toHaveLength(88);
    expect(filterSjbSocialStudio('all', 'all', 'all', 'no-matching-post')).toHaveLength(0);
  });
  it('provides both requested custom dimensions in the active style with a distinct real Canva link', () => {
    for (const size of ['160×600', '600×160']) {
      const designs = filterSjbSocialStudio('light', size, 'all', '');
      expect(designs).toHaveLength(1);
      expect(designs[0]?.advertising).toBe(true);
      expect(designs[0]?.canvaUrl).toMatch(/^https:\/\/www.canva.com\/design\/D[\w-]{10}\/edit$/);
    }
    expect(new Set(SJB_ADVERTISING_FORMATS.flatMap(f => [...f.ids])).size).toBe(76);
    expect(new Set(SJB_SOCIAL_STUDIO_DESIGNS.filter(d => d.advertising).map(d => d.id)).size).toBe(19);
  });
  it('uses precisely the current calendar style, order and label', () => {
    expect(SJB_SOCIAL_STUDIO_COLLECTIONS.map(c => ({ id: c.id, label: c.name }))).toEqual(SJB_CALENDAR_MODES);
    expect(SJB_SOCIAL_STUDIO_COLLECTIONS.map(c => c.id)).toEqual(['light']);
  });
  it('uses every calendar size and live file for the active style', () => {
    for (const { id: mode } of SJB_CALENDAR_MODES) {
      const singles = SJB_SOCIAL_STUDIO_DESIGNS.filter(d => d.collectionId === mode && d.post);
      expect(singles).toHaveLength(69);
      for (const post of SJB_CALENDAR_POSTS) for (const size of SJB_CALENDAR_SIZES) {
        if (sjbAnnouncementArtworkRetired(post.n)) continue;
        const saved = sjbCalendarDesign(post.n, mode, size.id);
        expect(singles.find(d => d.id === saved?.id)).toMatchObject({ canvaUrl: saved?.canvaUrl, previewUrl: saved?.previewUrl ?? '', width: 1080, height: size.h });
      }
    }
  });
  it('omits speculative projection templates now that teams are announced', () => {
    expect(SJB_SOCIAL_STUDIO_DESIGNS.filter(d => d.name === 'Bowl projections')).toHaveLength(0);
  });
  it('includes saved multipage files from the same calendar post', () => {
    const design = SJB_SOCIAL_STUDIO_DESIGNS.find(d => d.post === '04' && d.mode === 'light');
    expect(design).toBeDefined();
    if (!design) return;
    expect(sjbSocialStudioSequences(design)).toHaveLength(4);
    expect(sjbSocialStudioSequences(design).every(s => s.url.startsWith('https://www.canva.com/design/'))).toBe(true);
  });
});
