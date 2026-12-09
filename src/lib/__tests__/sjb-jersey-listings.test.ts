import { expect, it } from 'vitest';
import { SJB_SOCIAL_AREA_SECTIONS } from '../sjb-social-area';
import { SJB_PRODUCTION_GROUPS } from '../sjb-workstreams';
import { SJB_RECENT_UPDATES } from '../sjb-recent-updates';

it('removes jersey template navigation without removing separate frame overlays', () => {
  expect(SJB_SOCIAL_AREA_SECTIONS.some(section => String(section.id) === 'jersey-templates')).toBe(false);
  expect(SJB_SOCIAL_AREA_SECTIONS.some(section => section.id === 'frame-overlays')).toBe(true);
  expect(SJB_PRODUCTION_GROUPS.flatMap(group => [...group.workstreams]).some(id => String(id) === 'social-varsity-print')).toBe(false);
  expect(SJB_RECENT_UPDATES.some(update => update.link?.hash === 'varsity-print')).toBe(false);
});