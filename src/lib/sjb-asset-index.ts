import { SJB_SIX_WAYS, SJB_SIX_WAYS_FILES } from './sjb-six-ways';
import { SJB_TAILGATE_ENTRY_FINAL, SJB_TAILGATE_ENTRY_FINAL_PIECES, SJB_TAILGATE_ENTRY_SUPERSEDED_PATHS, SJB_VIP_EXIT_HEADER } from './sjb-tailgate-entry-final';
import { SJB_STEP_REPEAT_SCENES } from './sjb-step-repeat-scenes';
import { SJB_FEATHER_FLAG_SCENES } from './sjb-feather-flag-scenes';
import { SJB_TAILGATE_STAGE_FINAL, SJB_TAILGATE_STAGE_FINAL_PIECES } from './sjb-tailgate-stage-final';
import { canonicalBowlPointers, canonicalBowlUrl } from './sjb-asset-canonical';
import bundled from './sjb-bundled-asset-inventory.json';
import lifecycle from './sjb-asset-lifecycle.json';
import orphanRecords from './sjb-asset-orphans.json';
import pointerInventory from './sjb-pointer-inventory.json';
import { SJB_SOCIAL_ARCHIVE } from './sjb-social-archive';
import { SJB_APPROVED_SHIRT } from './sjb-approved-shirt';
import { SJB_BURST } from './sjb-burst';
import { SJB_COMIC_BURST_SET, SJB_COMIC_BURST_NOTE, SJB_COMIC_BURST_DATE, SJB_COMIC_BURST_SOURCE } from './sjb-comic-burst';
import { SJB_STAGE_ILLUSTRATOR_SETS } from './sjb-stage-illustrator';
import { SJB_HOTEL_ELEVATORS } from './sjb-hotel-elevators';
import { SJB_ENTRANCE_REFERENCES } from './sjb-entrances';
import { sjbMasterAssets, type SjbSelectableAsset } from './sjb-asset-selection';
import { SJB_WORKSTREAMS } from './sjb-workstreams';
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from './sjb-designer-files';
import { SJB_TAILGATE_DIAGRAM, SJB_TAILGATE_DIAGRAM_PROVENANCE } from './sjb-tailgate-diagram';
import { SJB_TAILGATE_STAGE_LOOKS } from './sjb-tailgate-stage-looks';
import { SJB_TAILGATE_B_CORRECTION, SJB_TAILGATE_B_CORRECTION_PIECES } from './sjb-tailgate-b-correction';
import { SJB_TAILGATE_B_TEMPLATE, SJB_TAILGATE_B_TEMPLATE_PIECES } from './sjb-tailgate-b-template';
import { SJB_TAILGATE_SUPERSEDED_LAYOUTS } from './sjb-tailgate-live-layouts';
import { SJB_SCREEN_LOOPS } from './sjb-screen-loops';
import { SJB_CREATOR_ZONE_DEMOS } from './sjb-creator-zone-demos';
import { SJB_CREATOR_ZONE_KITS } from './sjb-creator-zone-kits';
import { SJB_TEAM_ANNOUNCE_POSTS, SJB_TEAM_ANNOUNCE_LIVE, SJB_REVEAL_RETIRED_MATCHUP, SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN } from './sjb-social-reveal';
import { SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_RELEASE, SJB_MYKE_TOWERS_SOURCE_PHOTOS } from './sjb-myke-towers';
import { SJB_RECENT_CANVA } from './sjb-recent-canva';
import { SJB_SOCIAL_STUDIO_DESIGNS } from './sjb-social-studio';
import { SJB_SOCIAL_FRAMES } from './sjb-social-frames';
import { SJB_RECREATED_FRAMES } from './sjb-recreated-frames';
import { SJB_EMAIL_BANNERS } from './sjb-email-banners';
import { SJB_EVENT_SIGNS, SJB_REGISTRATION_TABLE_WRAPS } from './sjb-event-signs';
import { SJB_FOOTBALL_WAYFINDING, SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER } from './sjb-event-signs';
import { SJB_FEATHER_FLAGS } from './sjb-feather-flags';
import { SJB_BUS_WINDOW_SETS, SJB_BUS_WINDOW_PACKAGE } from './sjb-bus-windows';
import { SJB_EL_GRAN_COMBO_CANVA } from './sjb-el-gran-combo';
import { SJB_MOBILE_TICKET_BANNER, SJB_MOBILE_TICKET_BANNER_ZIP, SJB_MOBILE_TICKET_BANNER_RELEASE } from './sjb-ticketera-sizes';
import { SJB_FRESNO_ACTION_PHOTOS, SJB_FRESNO_ACTION_PERMISSION } from './sjb-fresno-action';
import { SJB_TEAM_CARD_ASSETS, SJB_TEAM_CARD_UPDATED } from './sjb-team-cards';
import { SJB_MERCH_PRICING } from './sjb-merch-prices';
import { SJB_TEAM_TRIFOLD } from './sjb-team-trifold';
import { SJB_ASSET_STATUSES } from './sjb-asset-shared';
import type { SjbAssetArea, SjbAssetKind, SjbAssetLanguage, SjbAssetStatus, SjbIndexedAsset } from './sjb-asset-shared';
export { SJB_ASSET_AREAS, SJB_ASSET_STATUSES, SJB_ASSET_KINDS, filterBowlAssets } from './sjb-asset-shared';
export type { SjbAssetArea, SjbAssetStatus, SjbAssetKind, SjbAssetLanguage, SjbIndexedAsset, SjbAssetFilters } from './sjb-asset-shared';

interface Pointer { url: string; original_filename: string; size: number; created_at: string }
// Generated from the same pointer files and checked by sjb-pointer-inventory.test.ts.
// One inventory avoids making the production compiler transform thousands of JSON modules.
const pointers = canonicalBowlPointers(pointerInventory as unknown as Record<string, Pointer>);
export function inferBowlArea(text: string): SjbAssetArea {
  const t = text.toLowerCase();
  if (/mobile-ticket-banner/.test(t)) return 'Ticketing';
  if (/sjb-team-cards\/|player-card-templates|player-social-banners/.test(t)) return 'Socials';
  if (/tailgate|merch-mercado/.test(t)) return 'Tailgate';
  if (/creator/.test(t)) return 'Creator Zone';
  if (/screen-loop/.test(t)) return 'Billboards';
  if (/pennant/.test(t)) return 'Signage';
  if (/halftime|on-field/.test(t)) return 'Stadium';
  if (/email/.test(t)) return 'Email';
  if (/billboard/.test(t)) return 'Billboards';
  if (/credential|badge/.test(t)) return 'Credentials';
  if (/shirt|tee|apparel/.test(t)) return 'Apparel';
  if (/stadium|field-paint/.test(t)) return 'Stadium';
  if (/gift|print|flyer|poster|napkin/.test(t)) return 'Print';
  if (/sign|flag|bus|hotel|lanyard/.test(t)) return 'Signage';
  if (/social|calendar|sequence|set[2-6]|varsity|team-announce|canva|six-?ways/.test(t)) return 'Socials';
  if (/logo|lettering|brand|mark|lockup|illustrator/.test(t)) return 'Brand';
  return 'Event materials';
}
export function classifyBowlAsset(text: string): SjbAssetStatus {
  if (/superseded|earlier original/i.test(text)) return 'Superseded';
  if (/retired|withdrawn|archived/i.test(text)) return 'Retired';
  if (/parked/i.test(text)) return 'Parked';
  if (/\btest\b|review|concept|study|draft|not approved/i.test(text)) return 'Test';
  if (/reference|construction|dimension|measurement/i.test(text)) return 'Reference';
  if (/\bcurrent\b|\bapproved\b/i.test(text)) return 'Current';
  if (/working|pending|in progress/i.test(text)) return 'In progress';
  return 'Unlabeled';
}
function language(text: string): SjbAssetLanguage {
  if (/bilingual|english.*spanish|en\s*[+/&]\s*es/i.test(text)) return 'Bilingual';
  if (/\bES\b|español|spanish/i.test(text)) return 'ES';
  if (/\bEN\b|english/i.test(text)) return 'EN';
  return 'none';
}
const rows = new Map<string, SjbIndexedAsset>();
function add(url: string, meta: Partial<SjbIndexedAsset> = {}) {
  url = canonicalBowlUrl(url);
  if (!url || !/^(?:\/|https:\/\/|private:|src\/assets\/)/.test(url)) return;
  const prior = rows.get(url);
  const file = url.split('/').pop()?.split('?')[0] ?? 'asset';
  const area = meta.area ?? prior?.area ?? inferBowlArea(file);
  const extension = file.split('.').pop()?.toLowerCase() ?? '';
  const entry: SjbIndexedAsset = prior ?? { id: `asset:${url}`, title: file, area, areas: [area], kind: /mp4|webm/.test(extension) ? 'video' : /ai|psd|zip/.test(extension) ? 'live source' : 'preview', status: 'Unlabeled', language: language(file), sizeLabel: 'Size not recorded', formats: extension ? [extension] : [], sourceLiveFile: null, updated: null, url, preview: /png|jpe?g|svg|webp/.test(extension) ? url : '', file, paths: [], bytes: null, public: false, adminOnly: /private:|creator-zone|credential|shirt-(?:audit|studio|review|finetune)/i.test(url), registered: false };
  const areas = [...new Set([...entry.areas, area, ...(meta.areas ?? [])])];
  rows.set(url, { ...entry, ...meta, status: meta.status === 'Unlabeled' && entry.status !== 'Unlabeled' ? entry.status : meta.status ?? entry.status, area: entry.area, areas, paths: [...new Set([...entry.paths, ...(meta.paths ?? [])])], public: entry.public || meta.public === true, adminOnly: entry.adminOnly || meta.adminOnly === true });
}
// Comic Burst large-format set: shared brand graphic for every area, signed-in only (public: false), listed first so area strips surface it.
for (const burst of SJB_COMIC_BURST_SET) {
  add(burst.svg, { id: burst.id, title: burst.title, area: 'Brand', areas: ['Brand', 'Signage', 'Socials', 'Apparel', 'Billboards', 'Tailgate'], kind: 'vector graphic', status: 'Current', language: 'none', sizeLabel: `${burst.width} × ${burst.height} px · ${burst.ratio}`, formats: ['svg'], sourceLiveFile: SJB_COMIC_BURST_SOURCE, updated: SJB_COMIC_BURST_DATE, preview: burst.previewJpg, file: burst.file, registered: true, public: false, original: { id: burst.id, label: burst.title, file: burst.file, url: burst.svg, preview: burst.previewJpg, group: 'Comic-burst-large-format', source: `${SJB_COMIC_BURST_SOURCE} · SVG (layered, editable, transparent background)`, note: `${burst.use} ${SJB_COMIC_BURST_NOTE}` } });
}
for (const [path, pointer] of Object.entries(pointers)) add(pointer.url, { area: inferBowlArea(path), title: pointer.original_filename ?? path.split('/').pop()?.replace('.asset.json', '') ?? 'Asset', file: pointer.original_filename ?? path.split('/').pop()?.replace('.asset.json', '') ?? 'asset', bytes: pointer.size, updated: pointer.created_at, paths: [path.replace('../', 'src/')] });
for (const asset of bundled) add(asset.url, { area: inferBowlArea(asset.path), title: asset.title, file: asset.title, bytes: asset.size, paths: [asset.path] });

interface Projection { area: SjbAssetArea; kind?: SjbAssetKind; status?: SjbAssetStatus; public?: boolean; adminOnly?: boolean; sourceLiveFile?: string | null; updated?: string | null }
function project(value: unknown, context: Projection, inheritedTitle = '') {
  if (Array.isArray(value)) { value.forEach(item => project(item, context, inheritedTitle)); return; }
  if (!value || typeof value !== 'object') return;
  const obj = value as Record<string, unknown>;
  const title = [obj['title'], obj['label'], obj['name'], obj['nameEn']].find(v => typeof v === 'string') as string | undefined;
  const text = title ?? inheritedTitle;
  const source = [obj['canvaUrl'], obj['edit'], obj['sourceUrl']].find(v => typeof v === 'string') as string | undefined;
  const w = obj['wIn'] ?? obj['width'] ?? obj['w']; const h = obj['hIn'] ?? obj['height'] ?? obj['h'];
  const size = typeof w === 'number' && typeof h === 'number' ? `${w} × ${h} ${obj['wIn'] ? 'in' : 'px'}` : typeof obj['size'] === 'string' ? obj['size'] : undefined;
  for (const [key, val] of Object.entries(obj)) {
    if (typeof val === 'string' && /^(?:\/__l5e\/|\/downloads\/|\/sjb-|private:|https:\/\/www.canva.com)/.test(val) && /url|image|preview|pdf|svg|png|zip|source|video|poster|edit|pack/i.test(key)) {
      add(val, { ...context, registered: true, ...(text ? { title: text } : {}), ...(size ? { sizeLabel: size } : {}), ...(source ? { sourceLiveFile: source } : {}), language: language(`${text} ${obj['lang'] ?? ''}`), ...(key === 'image' || key === 'previewUrl' ? { preview: val } : {}), ...(key === 'video' ? { kind: 'video' as const } : {}), ...(key === 'canvaUrl' || key === 'edit' ? { kind: 'live source' as const, public: false } : {}) });
    } else if (val && typeof val === 'object') project(val, { ...context, ...(source ? { sourceLiveFile: source } : {}) }, text);
  }
}
// Withdrawn player profile templates (Dec 12) stay indexed as Retired so no team or area listing shows them.
for (const work of SJB_WORKSTREAMS) project(work, { area: inferBowlArea(work.id), status: work.id === 'team-player-profile-templates' ? 'Retired' : work.status === 'concept' || work.status === 'exploratory' ? 'Test' : work.status === 'live' || work.status === 'released' ? 'Current' : 'In progress', adminOnly: work.adminOnly === true || work.id === 'creator-zone', sourceLiveFile: work.liveFile.url ?? work.liveFile.label, updated: work.updated });
project(SJB_DESIGNER_FILES, { area: 'Brand' });
project(SJB_PUBLIC_DESIGNER_FILES, { area: 'Brand', public: true });
// Final stage print files (Dec 12) are the only stage version listed; earlier looks, templates and re-layouts stay archived, unlisted.
project(SJB_TAILGATE_STAGE_FINAL_PIECES, { area: 'Tailgate', status: 'Current', kind: 'artwork', public: true, sourceLiveFile: 'TransPerfect · stage sat.ai · final print files', updated: SJB_TAILGATE_STAGE_FINAL.updated });
project({ title: SJB_TAILGATE_STAGE_FINAL.title, image: SJB_TAILGATE_STAGE_FINAL.proof, zip: SJB_TAILGATE_STAGE_FINAL.zip }, { area: 'Tailgate', status: 'Current', public: true, updated: SJB_TAILGATE_STAGE_FINAL.updated });
project(SJB_VIP_EXIT_HEADER, { area: 'Tailgate', status: 'Current', kind: 'artwork', public: true, sourceLiveFile: 'TransPerfect · Supplied VIP exit PDF · December 13', updated: SJB_VIP_EXIT_HEADER.updated });
// Final entry-area print files (Dec 12) are the only VIP header, barricade cover, entrance portal and photo wall listed;
// earlier reviews, studies and re-layouts stay archived, unlisted.
project(SJB_TAILGATE_ENTRY_FINAL_PIECES, { area: 'Tailgate', status: 'Current', kind: 'artwork', public: true, sourceLiveFile: 'TransPerfect · full new copy saturday to export.ai · final print files', updated: SJB_TAILGATE_ENTRY_FINAL.updated });
project({ title: SJB_TAILGATE_ENTRY_FINAL.title, image: SJB_TAILGATE_ENTRY_FINAL.proof, zip: SJB_TAILGATE_ENTRY_FINAL.zip }, { area: 'Tailgate', status: 'Current', public: true, updated: SJB_TAILGATE_ENTRY_FINAL.updated });
project(SJB_ENTRANCE_REFERENCES, { area: 'Tailgate', status: 'Reference', kind: 'dimension drawing' });
project(SJB_SCREEN_LOOPS, { area: 'Billboards', status: 'Current' });
project(SJB_CREATOR_ZONE_DEMOS, { area: 'Creator Zone', status: 'Test', adminOnly: true });
project(SJB_CREATOR_ZONE_KITS, { area: 'Creator Zone', status: 'Test', adminOnly: true });
project(SJB_SOCIAL_ARCHIVE, { area: 'Socials' });
for (const card of SJB_SOCIAL_ARCHIVE) project(card, { area: 'Socials', status: card.status });
project(SJB_APPROVED_SHIRT, { area: 'Apparel', status: 'Current' });
project(SJB_BURST, { area: 'Brand', status: 'Current', public: true, updated: SJB_BURST.supplied });
project(SJB_SOCIAL_STUDIO_DESIGNS, { area: 'Socials', status: 'Parked', public: true });
project(SJB_SOCIAL_FRAMES, { area: 'Socials', status: 'Current', public: true });
project(SJB_RECREATED_FRAMES, { area: 'Socials', status: 'Test', public: true });
project(SJB_REVEAL_RETIRED_MATCHUP, { area: 'Socials', status: 'Retired' });
project(SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN, { area: 'Socials', status: 'Superseded' });
project(SJB_TEAM_ANNOUNCE_POSTS, { area: 'Socials', status: 'Current', public: true, sourceLiveFile: SJB_TEAM_ANNOUNCE_LIVE.canvaUrl, updated: SJB_TEAM_ANNOUNCE_LIVE.exportedAt });
project(SJB_RECENT_CANVA, { area: 'Socials', status: 'Unlabeled', public: true });
project(SJB_MYKE_TOWERS_BILLBOARDS, { area: 'Socials', status: SJB_MYKE_TOWERS_RELEASE.status });
project(SJB_MYKE_TOWERS_SOURCE_PHOTOS, { area: 'Socials', status: SJB_MYKE_TOWERS_RELEASE.status });
project([...SJB_MOBILE_TICKET_BANNER, { label: 'Mobile ticket banner · full master package', zip: SJB_MOBILE_TICKET_BANNER_ZIP.url }], { area: 'Ticketing', kind: 'digital ticket banner', status: 'Current', public: false, updated: SJB_MOBILE_TICKET_BANNER_RELEASE.approved });
project(SJB_EMAIL_BANNERS, { area: 'Email', status: 'Current', public: true });
project(SJB_EVENT_SIGNS, { area: 'Signage', status: 'Current' });
for (const face of SJB_REGISTRATION_TABLE_WRAPS) {
  project(face, { area: 'Signage', status: 'Current', public: true });
  project(face, { area: 'Tailgate', status: 'Current', public: true });
}
project(SJB_FOOTBALL_WAYFINDING, { area: 'Signage', status: 'Current', public: true });
project(SJB_FEATHER_FLAGS, { area: 'Signage', status: 'Current', public: true });
project(SJB_BUS_WINDOW_SETS, { area: 'Signage', status: 'Current', public: true });
project(SJB_BUS_WINDOW_PACKAGE, { area: 'Signage', status: 'Current', public: true });
project(SJB_TAILGATE_LIVE_FILE, { area: 'Signage', status: 'Retired', public: true });
project(SJB_HOTEL_ELEVATORS, { area: 'Signage', status: 'Current', public: true });
project(SJB_TAILGATE_WHITE_BANNER, { area: 'Signage', status: 'Retired', public: true });
project(SJB_EL_GRAN_COMBO_CANVA, { area: 'Tailgate', status: 'In progress' });
// Designer's live Canva player cards and player banners: team-page pieces; templates are also print/production pieces.
for (const c of SJB_TEAM_CARD_ASSETS) add(c.url, { id: c.id, title: c.title, area: 'Socials', areas: c.template ? ['Socials', 'Print'] : ['Socials'], kind: 'artwork', status: c.review ? 'In progress' : 'Current', language: 'EN', sizeLabel: `${c.width} × ${c.height} px`, formats: ['jpg'], sourceLiveFile: `Live Canva file · ${c.canvaUrl}`, updated: SJB_TEAM_CARD_UPDATED, preview: c.url, file: c.file, registered: true, public: true });
// Released team tri-fold (Dec 12): each team's sheet plus the two-team PDF and PowerPoint, public under Print.
for (const t of SJB_TEAM_TRIFOLD.sheets) add(t.png, { id: `team-trifold-${t.team}`, title: `${t.name} · ${SJB_TEAM_TRIFOLD.title}`, area: 'Print', areas: ['Print'], kind: 'artwork', status: 'Current', language: 'EN', sizeLabel: `${t.width} × ${t.height} px · ${SJB_TEAM_TRIFOLD.size}`, formats: ['png'], sourceLiveFile: `Live Canva file · ${SJB_TEAM_TRIFOLD.canva.url}`, updated: SJB_TEAM_TRIFOLD.released, preview: t.image, file: t.file, registered: true, public: true });
for (const scene of SJB_STEP_REPEAT_SCENES.scenes) add(scene.image, { id: `step-repeat-scene-${scene.id}`, title: `Step and repeat scene · ${scene.label}`, area: 'Signage', areas: ['Signage'], kind: 'reference', status: 'Test', language: 'none', sizeLabel: `1536 × 1024 px · ${SJB_STEP_REPEAT_SCENES.sizeLabel} backdrop`, formats: ['jpg'], sourceLiveFile: 'Current Option B artwork · AI-rendered surroundings · Visualisation only', updated: SJB_STEP_REPEAT_SCENES.updated, preview: scene.image, file: scene.file, registered: true, public: true });
for (const scene of SJB_FEATHER_FLAG_SCENES.scenes) add(scene.image, { id: `feather-flag-scene-${scene.id}`, title: `Feather flag scene · ${scene.label}`, area: 'Signage', areas: ['Signage'], kind: 'reference', status: 'Test', language: 'none', sizeLabel: `2752 × 1536 px · ${SJB_FEATHER_FLAG_SCENES.sizeLabel}`, formats: ['jpg'], sourceLiveFile: 'Supplied December 4 flag designs · AI-rendered surroundings · Visualisation only', updated: SJB_FEATHER_FLAG_SCENES.updated, preview: scene.image, file: scene.file, registered: true, public: true });
for (const f of [SJB_TEAM_TRIFOLD.pdf, SJB_TEAM_TRIFOLD.pptx]) add(f.url, { id: `team-trifold-${f.file.split('.').pop()}`, title: `${SJB_TEAM_TRIFOLD.title} · ${f.label}`, area: 'Print', areas: ['Print'], kind: f.file.endsWith('.pptx') ? 'live source' : 'artwork', status: 'Current', language: 'EN', sizeLabel: SJB_TEAM_TRIFOLD.size, formats: [f.file.split('.').pop() ?? 'pdf'], sourceLiveFile: `Live Canva file · ${SJB_TEAM_TRIFOLD.canva.url}`, updated: SJB_TEAM_TRIFOLD.released, preview: SJB_TEAM_TRIFOLD.sheets[0].image, file: f.file, registered: true, public: true });
// Superseded entry-area versions (Dec 12): kept in storage, listed nowhere.
for (const [path, pointer] of Object.entries(pointers)) if (SJB_TAILGATE_ENTRY_SUPERSEDED_PATHS.test(path)) add(pointer.url, { status: 'Retired' });
// The main-stage render was withdrawn with the Main stage area (Dec 12).
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-03-main-stage/.test(path)) add(pointer.url, { status: 'Retired' });
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-(vs|pregame|halftime)-layer-background-2880x1237/.test(path)) add(pointer.url, { status: 'Retired' });
// Earlier home-banner renders replaced on 2026-12-13 by the clean versions built from the current designs.
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-0(1-game-day|2-tailgate|4-creator-zone|5-merch-mercado|6-beach)\.webp/.test(path)) add(pointer.url, { status: 'Retired' });
// Generic kiosk hero replaced by the supplied cargo-container style on December 13.
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-05-merch-mercado-clean-2880x1237/.test(path)) add(pointer.url, { status: 'Retired' });
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-merch-mercado-container-burst-en-2880x1237/.test(path)) add(pointer.url, { status: 'Retired' });
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-merch-mercado-container-burst-sided-en-2880x1237/.test(path)) add(pointer.url, { status: 'Retired' });
// Creator Zone is a next-year reference only (December 13): its banner and area pictures left the current listings.
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-04-creator-zone-clean-2880x1237|sjb-area-creator-zone-scene-1600x1000/.test(path)) add(pointer.url, { status: 'Retired' });
// Sparse two-table market view replaced by the fully staged shop on December 13.
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-hero-merch-mercado-container-market-en-2880x1237/.test(path)) add(pointer.url, { status: 'Retired' });
// Unused Tailgate / Portón banners (dark live file, white review, artboard extract) left every listing on December 12; archive only.
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-event-signs-tailgate\/(tailgate-live-file|tailgate-banner-white-wrap-review)|sjb-illustrator-pieces\/tailgate-artboard-1/.test(path)) add(pointer.url, { status: 'Retired' });
// The old table-style Merch Mart price sheets were withdrawn on Dec 12; stored files stay, listed nowhere.
for (const [path, pointer] of Object.entries(pointers)) if (/sjb-merch-mart-prices/.test(path)) add(pointer.url, { status: 'Retired' });
// Merch Mercado price lists and tag sheet (Dec 12): public previews of the live Canva file, listed under Tailgate, Print and Apparel.
for (const m of [...SJB_MERCH_PRICING.lists, SJB_MERCH_PRICING.tags]) add(m.image, { id: m.id, title: `Merch Mercado · ${m.label}`, area: 'Tailgate', areas: ['Tailgate', 'Print', 'Apparel'], kind: 'artwork', status: 'Current', language: 'Bilingual', sizeLabel: `${m.width} × ${m.height} px preview · ${m.size}`, formats: ['jpg'], sourceLiveFile: `Live Canva file · ${SJB_MERCH_PRICING.canva.url}`, updated: SJB_MERCH_PRICING.updated, preview: m.image, file: m.file, registered: true, public: true });
// Six Ways campaign (Dec 14): supplied previews of the four live Canva files, public and listed (ready for review, shown in each title's note); the Canva edit links stay signed-in only.
for (const f of SJB_SIX_WAYS_FILES) add(f.url, { id: `six-ways:${f.file}`, title: `Six Ways · ${f.formatTitle} · ${f.label}`, area: 'Socials', areas: f.formatId === 'six-ways-email-bars' ? ['Socials', 'Email'] : ['Socials'], kind: 'artwork', status: 'Current', language: f.lang === 'es' ? 'ES' : 'EN', sizeLabel: `${f.width} × ${f.height} px preview · ${f.size}`, formats: ['jpg'], sourceLiveFile: `Live Canva file · ${f.formatTitle} (signed-in staff)`, updated: SJB_SIX_WAYS.updated, preview: f.url, file: f.file, registered: true, public: true });
for (const original of sjbMasterAssets()) {
  const prior = rows.get(original.url);
  add(original.url, { id: original.id, title: original.label, area: inferBowlArea(`${original.group} ${original.label}`), status: prior?.status !== 'Unlabeled' && prior?.status ? prior.status : classifyBowlAsset(`${original.group} ${original.label} ${original.note}`), public: true, registered: true, original, preview: original.preview, file: original.file, kind: /reference|construction/i.test(original.group) ? 'reference' : /\.ai$|\.psd$|\.zip$/i.test(original.file) ? 'live source' : 'artwork', sourceLiveFile: prior?.sourceLiveFile ?? original.source, language: language(`${original.label} ${original.file}`) });
}
for (const photo of SJB_FRESNO_ACTION_PHOTOS) {
  add(photo.image, { id: photo.id, title: photo.label, area: 'Socials', areas: ['Socials', 'Billboards'], status: 'Current', kind: 'artwork', public: SJB_FRESNO_ACTION_PERMISSION.public, registered: true, preview: photo.preview, file: photo.file, sizeLabel: `${photo.width} × ${photo.height} px`, bytes: photo.bytes, sourceLiveFile: 'TransPerfect-supplied Fresno State action-photo originals', updated: SJB_FRESNO_ACTION_PERMISSION.confirmed });
}
const recordedLifecycle: Readonly<Record<string, { status: string; evidence: string }>> = lifecycle;
for (const [url, asset] of rows) {
  const recorded = recordedLifecycle[url];
  if (recorded && SJB_ASSET_STATUSES.some(status => status === recorded.status)) rows.set(url, { ...asset, status: recorded.status as SjbAssetStatus });
}
const unfiledUrls = new Set(Object.keys(orphanRecords));
export const SJB_ASSET_INDEX: readonly SjbIndexedAsset[] = [...rows.values()].map(asset => ({ ...asset, unfiled: unfiledUrls.has(asset.url) }));
export function unfiledBowlAssets(signedIn: boolean, share: boolean, admin: boolean) {
  return signedIn && !share && admin ? SJB_ASSET_INDEX.filter(asset => asset.unfiled) : [];
}
export function bowlAssetsForAccess(signedIn: boolean, share: boolean, admin = false) {
  return SJB_ASSET_INDEX.filter(asset => asset.registered && asset.area !== 'Credentials' && (!/sjb-gift-certificate/i.test(`${asset.url} ${asset.file}`) || /VOID-Example\.jpg$/i.test(asset.file)) && (signedIn && !share ? !asset.adminOnly || admin : asset.public && !asset.adminOnly) && !/canva\.com|dropbox/i.test(asset.url));
}
export function indexedMasterAssets(publicCatalogue: readonly SjbSelectableAsset[], signedIn: boolean, share: boolean, admin = false) {
  const existing = new Map(publicCatalogue.map(asset => [asset.url, asset]));
  return bowlAssetsForAccess(signedIn, share, admin).filter(asset => !asset.original || existing.has(asset.url)).filter(asset => (signedIn && !share) || existing.has(asset.url)).map(asset => ({ ...asset, original: existing.get(asset.url) ?? { id: asset.id, label: asset.title, file: asset.file, url: asset.url, preview: asset.preview, group: `Area-${asset.area}`, source: asset.sourceLiveFile ?? 'Existing area registry', note: `${asset.status} · ${asset.sizeLabel}. Existing file; no approval change.` } }));
}
export function newBowlDownloadName(area: string, piece: string, variant: string, lang: string, size: string, ext: string) {
  const clean = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `sjb-${[area, piece, variant, lang, size].map(clean).join('-')}.${clean(ext)}`;
}