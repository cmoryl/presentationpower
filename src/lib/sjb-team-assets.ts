import { SJB_EVENT } from './san-juan-bowl';
import { SJB_HERO_PLATES } from './sjb-hero-plates';
import type { SjbIndexedAsset } from './sjb-asset-index';
import { SJB_TEAM_BILLBOARDS } from './sjb-team-billboards';
import { SJB_TEAM_ANNOUNCE_POSTS } from './sjb-social-reveal';
import { SJB_APPROVED_SHIRT } from './sjb-approved-shirt';

export const SJB_TEAM_IDS = ['south-alabama', 'fresno-state'] as const;
export type SjbTeamId = typeof SJB_TEAM_IDS[number];
export function sjbTeam(id: SjbTeamId) {
  return { id, side: id === 'south-alabama' ? 'away' as const : 'home' as const,
    facts: id === 'south-alabama' ? SJB_EVENT.away : SJB_EVENT.home,
    plate: SJB_HERO_PLATES.find(p => p.id === `team-${id}`) };
}
const sharedUrls = new Set([...SJB_TEAM_BILLBOARDS.map(b => b.image), ...SJB_TEAM_ANNOUNCE_POSTS.map(p => p.url), SJB_APPROVED_SHIRT.original, SJB_APPROVED_SHIRT.preview]);
/** Only an already access-filtered catalogue may enter this projection. Shared matchup artwork belongs to both teams. */
export function sjbTeamAssets(id: SjbTeamId, assets: readonly SjbIndexedAsset[], staff: boolean) {
  const own = id === 'south-alabama' ? /south[\s_-]*alabama|jaguars|\busa\b/i : /fresno|bulldogs/i;
  const other = id === 'south-alabama' ? /fresno|bulldogs/i : /south[\s_-]*alabama|jaguars/i;
  return assets.filter(a => {
    const text = `${a.title} ${a.file}`;
    return !a.adminOnly && a.area !== 'Credentials' && !a.unfiled
      && !['Retired', 'Superseded', 'Test', 'Parked'].includes(a.status)
      && (staff || a.status !== 'In progress')
      && !/dropbox|private:|canva\.com/i.test(a.url)
      && (sharedUrls.has(a.url) || (own.test(text) && !other.test(text)));
  });
}
