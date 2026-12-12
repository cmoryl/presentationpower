import { describe, expect, it } from 'vitest';
import { sjbLatestFirst, SJB_SOCIAL_UPLOAD_DATES } from './sjb-latest-first';
import { SJB_SOCIAL_AREA_SECTIONS } from './sjb-social-area';

describe('Socials newest uploads first', () => {
  it('puts December 11 matchup uploads ahead of December 10 performers and December 9 announcements', () => {
    const items = Object.entries(SJB_SOCIAL_UPLOAD_DATES).map(([id, updated]) => ({ id, updated }));
    expect(sjbLatestFirst(items).map(item => item.id)).toEqual(['matchup', 'performers', 'announcement']);
  });
  it('puts latest uploads first, shown as current since the matchup sets were approved on December 12', () => {
    expect(SJB_SOCIAL_AREA_SECTIONS[0]?.id).toBe('latest-uploads');
    expect(SJB_SOCIAL_AREA_SECTIONS[0]?.status).toBe('Current');
    expect(SJB_SOCIAL_AREA_SECTIONS.findIndex(section => section.id === 'ready-to-post')).toBeGreaterThan(0);
  });
});