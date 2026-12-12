// Team page hero banners (Tier 3, in progress): wide 2880 × 1237 layouts built in Canva from each
// team's live player-card template layers. Separate from SJB_HERO_PLATES, whose team plates stay
// text-free because the event home hero draws its own lettering over them.
// `src` is the flat export (link previews, downloads). `layers` are the same Canva layers exported
// one by one from that file, unchanged, so the page can place and animate them per screen shape;
// `box` is each layer's place on the 2880 × 1237 artboard. Team logo and Bowl logo are not copied
// here: `teamLogoSrc` points at the supplied original the artboard uses (South Alabama: the supplied
// Jaguar-only alternate, as in the Canva file, because the lockup's navy wordmark is lost on this dark
// ground) and the Bowl logo is read from SJB_LOGOS by the page.
import type { SjbTeamId } from './sjb-team-assets';
import { SJB_EVENT, SJB_SOUTH_ALABAMA_JAGUAR_LOGO } from './san-juan-bowl';
import sa from '@/assets/sjb-team-cards/sjb-team-southalabama-pagehero-en-2880x1237.jpg.asset.json';
import fs from '@/assets/sjb-team-cards/sjb-team-fresnostate-pagehero-en-2880x1237.jpg.asset.json';
import saBg from '@/assets/sjb-team-cards/sjb-team-southalabama-pagehero-layer-background-none-2160x2700.webp.asset.json';
import saPlate from '@/assets/sjb-team-cards/sjb-team-southalabama-pagehero-layer-nameplate-en-1721x487.webp.asset.json';
import saPlayer from '@/assets/sjb-team-cards/sjb-team-southalabama-pagehero-layer-player-none-1490x1717.webp.asset.json';
import fsBg from '@/assets/sjb-team-cards/sjb-team-fresnostate-pagehero-layer-background-none-2160x2700.webp.asset.json';
import fsPlate from '@/assets/sjb-team-cards/sjb-team-fresnostate-pagehero-layer-nameplate-en-1725x476.webp.asset.json';
import fsPlayer from '@/assets/sjb-team-cards/sjb-team-fresnostate-pagehero-layer-player-none-1307x1542.webp.asset.json';

export const SJB_TEAM_HERO_ARTBOARD = { width: 2880, height: 1237 } as const;
/** Left, top, width, height on the artboard, in artboard pixels. */
export type SjbHeroBox = readonly [x: number, y: number, w: number, h: number];
export interface SjbHeroLayer { src: string; width: number; height: number; box: SjbHeroBox }
export interface SjbTeamPageHeroLayers {
  /** Full 4:5 background; the wide artboard shows its middle band. */
  background: { src: string; width: number; height: number };
  namePlate: SjbHeroLayer; player: SjbHeroLayer;
  teamLogoSrc: string; teamLogo: SjbHeroBox; bowlLogo: SjbHeroBox; date: SjbHeroBox; venue: SjbHeroBox;
}
export interface SjbTeamPageHero { src: string; file: string; width: number; height: number; canvaUrl: string; layers: SjbTeamPageHeroLayers }

const shared = { bowlLogo: [2480, 70, 330, 320], date: [660, 620, 950, 134], venue: [664, 760, 950, 60] } as const;

export const SJB_TEAM_PAGE_HEROES: Record<SjbTeamId, SjbTeamPageHero> = {
  'south-alabama': { src: sa.url, file: sa.original_filename, width: 2880, height: 1237, canvaUrl: 'https://www.canva.com/d/bEJHNm6tgqXcCR8', layers: {
    background: { src: saBg.url, width: 2160, height: 2700 },
    namePlate: { src: saPlate.url, width: 1721, height: 487, box: [151, 152, 1148, 325] },
    player: { src: saPlayer.url, width: 1490, height: 1717, box: [1514, 93, 993, 1144] },
    teamLogoSrc: SJB_SOUTH_ALABAMA_JAGUAR_LOGO.url, teamLogo: [170, 570, 430, 315], ...shared } },
  'fresno-state': { src: fs.url, file: fs.original_filename, width: 2880, height: 1237, canvaUrl: 'https://www.canva.com/d/xDXt1bOBa4iWtJC', layers: {
    background: { src: fsBg.url, width: 2160, height: 2700 },
    namePlate: { src: fsPlate.url, width: 1725, height: 476, box: [150, 151, 1150, 318] },
    player: { src: fsPlayer.url, width: 1307, height: 1542, box: [1572, 209, 871, 1028] },
    teamLogoSrc: SJB_EVENT.home.logo.url, teamLogo: [170, 570, 430, 309], ...shared } },
};
