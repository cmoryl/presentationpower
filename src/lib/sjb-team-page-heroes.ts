// Team page hero banners (Tier 3, in progress): wide 2880 × 1237 layouts built in Canva from each
// team's live player-card template layers. Separate from SJB_HERO_PLATES, whose team plates stay
// text-free because the event home hero draws its own lettering over them.
import type { SjbTeamId } from './sjb-team-assets';
import sa from '@/assets/sjb-team-cards/sjb-team-southalabama-pagehero-en-2880x1237.jpg.asset.json';
import fs from '@/assets/sjb-team-cards/sjb-team-fresnostate-pagehero-en-2880x1237.jpg.asset.json';

export interface SjbTeamPageHero { src: string; file: string; width: number; height: number; canvaUrl: string }

export const SJB_TEAM_PAGE_HEROES: Record<SjbTeamId, SjbTeamPageHero> = {
  'south-alabama': { src: sa.url, file: sa.original_filename, width: 2880, height: 1237, canvaUrl: 'https://www.canva.com/d/bEJHNm6tgqXcCR8' },
  'fresno-state': { src: fs.url, file: fs.original_filename, width: 2880, height: 1237, canvaUrl: 'https://www.canva.com/d/xDXt1bOBa4iWtJC' },
};
