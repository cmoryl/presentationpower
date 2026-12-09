import designs from './sjb-social-calendar-designs.json';
import { SJB_CALENDAR_MODE_SOURCES, SJB_CALENDAR_PREVIEWS } from './sjb-social-calendar';
import { SJB_RETIRED_ANNOUNCEMENT_POSTS } from './sjb-retired-announcements';
import { SJB_TEAM_ANNOUNCE_ARCHIVED_POSTS, SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN } from './sjb-social-reveal';
export interface SjbArchiveCard { id: string; title: string; status: 'Retired' | 'Parked'; images: { title: string; url: string }[] }
export const SJB_SOCIAL_ARCHIVE: readonly SjbArchiveCard[] = [
  ...['set2', 'set3', 'set4', 'light', 'dark'].map(id => ({ id, title: SJB_CALENDAR_MODE_SOURCES.find(mode => mode.id === id)?.label ?? id, status: id === 'light' ? 'Parked' as const : 'Retired' as const,
    images: Object.entries(designs).flatMap(([post, modes]) => Object.entries(modes).filter(([mode]) => mode === id).flatMap(([, sizes]) => Object.entries(sizes).flatMap(([size, design]) => {
      const url = SJB_CALENDAR_PREVIEWS[design]; return url ? [{ title: `Post ${post} · ${size}`, url }] : [];
    }))),
  })),
  { id: 'retired-announcements', title: 'Retired announcements', status: 'Retired', images: [
    ...SJB_TEAM_ANNOUNCE_ARCHIVED_POSTS.map(post => ({ title: post.nameEn, url: post.url })),
    ...SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN.flatMap(post => [{ title: `${post.nameEn} · EN`, url: post.en.url }, { title: `${post.nameEn} · ES`, url: post.es.url }]),
    ...Object.entries(designs).filter(([post]) => SJB_RETIRED_ANNOUNCEMENT_POSTS.some(retired => retired === post)).flatMap(([post, modes]) => Object.values(modes).flatMap(sizes => Object.values(sizes).flatMap(design => {
      const url = SJB_CALENDAR_PREVIEWS[design]; return url ? [{ title: `Retired post ${post}`, url }] : [];
    }))),
  ] },
];
