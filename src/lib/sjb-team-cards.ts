import type { SjbTeamId } from './sjb-team-assets';
import saFeed from '@/assets/sjb-team-cards/sjb-team-southalabama-playercard-feed-en-1080x1350.jpg.asset.json';
import saSquare from '@/assets/sjb-team-cards/sjb-team-southalabama-playercard-square-en-1080x1080.jpg.asset.json';
import saStory from '@/assets/sjb-team-cards/sjb-team-southalabama-playercard-story-en-1080x1920.jpg.asset.json';
import fsFeed from '@/assets/sjb-team-cards/sjb-team-fresnostate-playercard-feed-en-1080x1350.jpg.asset.json';
import fsSquare from '@/assets/sjb-team-cards/sjb-team-fresnostate-playercard-square-en-1080x1080.jpg.asset.json';
import fsStory from '@/assets/sjb-team-cards/sjb-team-fresnostate-playercard-story-en-1080x1920.jpg.asset.json';
import sa04Square from '@/assets/sjb-team-cards/sjb-team-southalabama-socialbanner-04-davenport-square-en-1080x1080.jpg.asset.json';
import sa04Story from '@/assets/sjb-team-cards/sjb-team-southalabama-socialbanner-04-davenport-story-en-1080x1920.jpg.asset.json';
import fs07Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-07-mandal-square-en-1080x1080.jpg.asset.json';
import fs07Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-07-mandal-story-en-1080x1920.jpg.asset.json';
import fs05Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-05-freeman-square-en-1080x1080.jpg.asset.json';
import fs05Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-05-freeman-story-en-1080x1920.jpg.asset.json';
import fs06Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-06-donelson-square-en-1080x1080.jpg.asset.json';
import fs06Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-06-donelson-story-en-1080x1920.jpg.asset.json';
import fs11Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-11-hampsten-square-en-1080x1080.jpg.asset.json';
import fs11Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-11-hampsten-story-en-1080x1920.jpg.asset.json';
import fs02Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-02-luke-square-en-1080x1080.jpg.asset.json';
import fs02Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-02-luke-story-en-1080x1920.jpg.asset.json';
import fs00Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-00-avit-square-en-1080x1080.jpg.asset.json';
import fs00Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-00-avit-story-en-1080x1920.jpg.asset.json';
import fs87Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-87-appleget-square-en-1080x1080.jpg.asset.json';
import fs87Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-87-appleget-story-en-1080x1920.jpg.asset.json';
import fs05hSquare from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-05-harris-square-en-1080x1080.jpg.asset.json';
import fs05hStory from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-05-harris-story-en-1080x1920.jpg.asset.json';
import fs03Square from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-03-martin-square-en-1080x1080.jpg.asset.json';
import fs03Story from '@/assets/sjb-team-cards/sjb-team-fresnostate-socialbanner-03-martin-story-en-1080x1920.jpg.asset.json';

/** Designer-supplied live Canva player-card templates and player social banners (Dec 12, 2026). */
export const SJB_TEAM_CARD_UPDATED = '2026-12-12';
/** South Alabama always first / left, Fresno State second / right. */
export const SJB_TEAM_CARD_ORDER: readonly SjbTeamId[] = ['south-alabama', 'fresno-state'];
export const SJB_TEAM_CARD_NAMES: Record<SjbTeamId, string> = { 'south-alabama': 'South Alabama', 'fresno-state': 'Fresno State' };
/** One live Canva design per team, holding 4:5, 1:1 and 9:16 pages. */
export const SJB_TEAM_CARD_CANVA: Record<SjbTeamId, string> = {
  'south-alabama': 'https://www.canva.com/d/-BfJcPs2JJpBXt9',
  'fresno-state': 'https://www.canva.com/d/cU8d4q4M5QgRRfD',
};
export const SJB_PLAYER_CARD_CAPTION = 'Layered live Canva templates — swap the player photo with Replace, edit names, position, date, venue and stats. One design per team with 4:5, 1:1 and 9:16 pages.';
export const SJB_SOCIAL_BANNER_NOTE = 'Spanish (ES) versions pending. Stats to be re-checked before posting. Team logo use pending approval.';

interface Pointer { url: string; original_filename: string }
export interface SjbPlayerCardTemplate { id: string; teamId: SjbTeamId; format: 'Feed' | 'Square' | 'Story'; ratio: '4:5' | '1:1' | '9:16'; width: number; height: number; image: string; file: string; canvaUrl: string }
const card = (teamId: SjbTeamId, format: SjbPlayerCardTemplate['format'], ratio: SjbPlayerCardTemplate['ratio'], width: number, height: number, pointer: Pointer): SjbPlayerCardTemplate =>
  ({ id: `player-card-${teamId}-${format.toLowerCase()}`, teamId, format, ratio, width, height, image: pointer.url, file: pointer.original_filename, canvaUrl: SJB_TEAM_CARD_CANVA[teamId] });
export const SJB_PLAYER_CARD_TEMPLATES: readonly SjbPlayerCardTemplate[] = [
  card('south-alabama', 'Feed', '4:5', 1080, 1350, saFeed),
  card('south-alabama', 'Square', '1:1', 1080, 1080, saSquare),
  card('south-alabama', 'Story', '9:16', 1080, 1920, saStory),
  card('fresno-state', 'Feed', '4:5', 1080, 1350, fsFeed),
  card('fresno-state', 'Square', '1:1', 1080, 1080, fsSquare),
  card('fresno-state', 'Story', '9:16', 1080, 1920, fsStory),
];

export interface SjbPlayerBannerFile { url: string; file: string }
export interface SjbPlayerSocialBanner {
  number: number; name: string; position: string; squareImg: SjbPlayerBannerFile; storyImg: SjbPlayerBannerFile;
  /** This player's own editable Canva copy; defaults to the team template. */
  canvaUrl?: string;
  /** Built from the template outside the designer's file: shown as awaiting review, not Current. */
  review?: string;
  /** Set when another listed player shares the jersey number, so ids and page anchors stay unique. */
  slug?: string;
}
const file = (pointer: Pointer): SjbPlayerBannerFile => ({ url: pointer.url, file: pointer.original_filename });
/** Square (1:1, 1080 × 1080) and Story (9:16, 1080 × 1920) only. Add a player by appending a row. */
export const SJB_PLAYER_SOCIAL_BANNERS: Record<SjbTeamId, readonly SjbPlayerSocialBanner[]> = {
  'south-alabama': [
    { number: 4, name: 'Bishop Davenport', position: 'QB', squareImg: file(sa04Square), storyImg: file(sa04Story) },
  ],
  'fresno-state': [
    { number: 7, name: 'Jayden Mandal', position: 'QB', squareImg: file(fs07Square), storyImg: file(fs07Story) },
    { number: 5, name: 'Josiah Freeman', position: 'WR', squareImg: file(fs05Square), storyImg: file(fs05Story) },
    { number: 6, name: 'Bryson Donelson', position: 'RB', squareImg: file(fs06Square), storyImg: file(fs06Story) },
    { number: 11, name: 'Dylan Hampsten', position: 'DL', squareImg: file(fs11Square), storyImg: file(fs11Story) },
    { number: 2, name: 'Rayshon Luke', position: 'RB', squareImg: file(fs02Square), storyImg: file(fs02Story), canvaUrl: 'https://www.canva.com/d/PwdLrmxxo6PccX4',
      review: 'Awaiting TransPerfect review. Built Dec 12 from the live template with the supplied action photo and the tri-fold rushing stats (496 yards, 5.2 per carry, 3 TD); the 2 was drawn to match the other banners.' },
    { number: 0, name: 'Ezekiel Avit', position: 'WR', squareImg: file(fs00Square), storyImg: file(fs00Story), canvaUrl: 'https://www.canva.com/d/L_hGahyDEZOq3-G',
      review: 'Awaiting TransPerfect review. Built Dec 12 from the live template with his supplied studio photo and the tri-fold receiving stats (458 yards, 17.0 per catch, 5 TD); the 0 was drawn to match the other banners.' },
    { number: 87, name: 'Jake Appleget', position: 'TE', squareImg: file(fs87Square), storyImg: file(fs87Story), canvaUrl: 'https://www.canva.com/d/WMy2ZKdnIAsSwCP',
      review: 'Awaiting TransPerfect review. Built Dec 12 from the live template with his supplied studio photo and the tri-fold receiving stats (287 yards, 15.1 per catch, 19 catches); the 87 was drawn to match the other banners.' },
    { number: 5, name: 'Simeon Harris', position: 'NKL', slug: 'harris', squareImg: file(fs05hSquare), storyImg: file(fs05hStory), canvaUrl: 'https://www.canva.com/d/YZtZSSRRoYv2nGb',
      review: 'Awaiting TransPerfect review. Built Dec 12 from the live template with his supplied studio photo and the tri-fold defensive stats (54 tackles, 4 interceptions, 4.5 tackles for loss); the 5 was drawn to match the other banners.' },
    { number: 3, name: 'Khristian Martin', position: 'QB', squareImg: file(fs03Square), storyImg: file(fs03Story), canvaUrl: 'https://www.canva.com/d/GQFPiCjGfTVP4z1',
      review: 'Awaiting TransPerfect review. Built Dec 12 from the live template with his supplied studio photo and the tri-fold passing stats (148 yards, 10 completions, 1 TD); the 3 was drawn to match the other banners.' },
  ],
};

/** Stable per-player key for ids and anchors: the two-digit number, plus the surname slug when a number is shared. */
export const sjbPlayerKey = (p: SjbPlayerSocialBanner): string => `${String(p.number).padStart(2, '0')}${p.slug ? `-${p.slug}` : ''}`;
export interface SjbTeamCardAsset { id: string; teamId: SjbTeamId; title: string; file: string; url: string; width: number; height: number; canvaUrl: string; template: boolean; review: boolean }
/** Flat projection for the asset index, Master Assets and team downloads. */
export const SJB_TEAM_CARD_ASSETS: readonly SjbTeamCardAsset[] = [
  ...SJB_PLAYER_CARD_TEMPLATES.map(t => ({ id: t.id, teamId: t.teamId, title: `${SJB_TEAM_CARD_NAMES[t.teamId]} · Player card template · ${t.format} ${t.ratio} · EN`, file: t.file, url: t.image, width: t.width, height: t.height, canvaUrl: t.canvaUrl, template: true, review: false })),
  ...SJB_TEAM_CARD_ORDER.flatMap(teamId => SJB_PLAYER_SOCIAL_BANNERS[teamId].flatMap(p => ([['Square 1:1', p.squareImg, 1080, 1080], ['Story 9:16', p.storyImg, 1080, 1920]] as const).map(([label, img, width, height]) => ({
    id: `social-banner-${teamId}-${sjbPlayerKey(p)}-${label.split(' ')[0]!.toLowerCase()}`, teamId, title: `${SJB_TEAM_CARD_NAMES[teamId]} · Social banner · #${p.number} ${p.name}, ${p.position} · ${label} · EN`, file: img.file, url: img.url, width, height, canvaUrl: p.canvaUrl ?? SJB_TEAM_CARD_CANVA[teamId], template: false, review: Boolean(p.review),
  })))),
];
export const SJB_TEAM_CARD_URLS: ReadonlySet<string> = new Set(SJB_TEAM_CARD_ASSETS.map(a => a.url));
