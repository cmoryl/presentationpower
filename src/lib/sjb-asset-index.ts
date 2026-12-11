import { canonicalBowlPointers, canonicalBowlUrl } from './sjb-asset-canonical';
import bundled from './sjb-bundled-asset-inventory.json';
import lifecycle from './sjb-asset-lifecycle.json';
import orphanRecords from './sjb-asset-orphans.json';
import { SJB_SOCIAL_ARCHIVE } from './sjb-social-archive';
import { SJB_APPROVED_SHIRT } from './sjb-approved-shirt';
import { SJB_BURST } from './sjb-burst';
import { SJB_COMIC_BURST_SET, SJB_COMIC_BURST_NOTE, SJB_COMIC_BURST_DATE, SJB_COMIC_BURST_SOURCE } from './sjb-comic-burst';
import { SJB_TAILGATE_ENTRANCE_BANNER as EB } from './sjb-tailgate-entrance-banner';
import { SJB_STAGE_ILLUSTRATOR_SETS } from './sjb-stage-illustrator';
import { SJB_HOTEL_ELEVATORS } from './sjb-hotel-elevators';
import { SJB_VIP_HEADER, SJB_ENTRANCE_REFERENCES } from './sjb-entrances';
import { sjbMasterAssets, type SjbSelectableAsset } from './sjb-asset-selection';
import { SJB_WORKSTREAMS } from './sjb-workstreams';
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from './sjb-designer-files';
import { SJB_TAILGATE_DIAGRAM, SJB_TAILGATE_DIAGRAM_PROVENANCE } from './sjb-tailgate-diagram';
import { SJB_TAILGATE_STAGE_LOOKS } from './sjb-tailgate-stage-looks';
import { SJB_TAILGATE_B_CORRECTION, SJB_TAILGATE_B_CORRECTION_PIECES } from './sjb-tailgate-b-correction';
import { SJB_TAILGATE_B_TEMPLATE, SJB_TAILGATE_B_TEMPLATE_PIECES } from './sjb-tailgate-b-template';
import { SJB_TAILGATE_LIVE_LAYOUTS, SJB_TAILGATE_SUPERSEDED_LAYOUTS } from './sjb-tailgate-live-layouts';
import { SJB_TAILGATE_REVIEWS } from './sjb-tailgate-reviews';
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

export const SJB_ASSET_AREAS = ['Brand', 'Tailgate', 'Main stage', 'Creator Zone', 'Socials', 'Print', 'Signage', 'Event materials', 'Stadium', 'Billboards', 'Email', 'Credentials', 'Apparel', 'Ticketing'] as const;
export type SjbAssetArea = typeof SJB_ASSET_AREAS[number];
export const SJB_ASSET_STATUSES = ['Current', 'Test', 'In progress', 'Superseded', 'Retired', 'Reference', 'Parked', 'Unlabeled'] as const;
export type SjbAssetStatus = typeof SJB_ASSET_STATUSES[number];
export const SJB_ASSET_KINDS = ['artwork', 'vector graphic', 'live source', 'preview', 'reference', 'dimension drawing', 'video', 'digital ticket banner'] as const;
export type SjbAssetKind = typeof SJB_ASSET_KINDS[number];
export type SjbAssetLanguage = 'EN' | 'ES' | 'Bilingual' | 'none';
export interface SjbIndexedAsset {
  id: string; title: string; area: SjbAssetArea; areas: SjbAssetArea[]; kind: SjbAssetKind; status: SjbAssetStatus;
  language: SjbAssetLanguage; sizeLabel: string; formats: string[]; sourceLiveFile: string | null; updated: string | null;
  url: string; preview: string; file: string; paths: string[]; bytes: number | null; public: boolean; adminOnly: boolean;
  registered: boolean; unfiled?: boolean; original?: SjbSelectableAsset;
}
interface Pointer { url: string; original_filename: string; size: number; created_at: string }
// Empty legacy pointers are audit findings, not importable JSON. No file is deleted.
const pointers = canonicalBowlPointers(import.meta.glob<Pointer>([
  '../assets/sjb*/**/*.asset.json', '../assets/sjb*.asset.json', '../assets/san-juan-bowl/**/*.asset.json',
  '!../assets/sjb-canva/action-accent-portrait.png.asset.json', '!../assets/sjb-canva/action-accent-story.png.asset.json', '!../assets/sjb-canva/action-accent-tall.png.asset.json',
  '!../assets/sjb-canva/stadium-email-header.png.asset.json', '!../assets/sjb-canva/stadium-email-hero.png.asset.json', '!../assets/sjb-canva/stadium-email-signature.png.asset.json',
], { eager: true, import: 'default' }));
export function inferBowlArea(text: string): SjbAssetArea {
  const t = text.toLowerCase();
  if (/mobile-ticket-banner/.test(t)) return 'Ticketing';
  if (/tailgate/.test(t)) return 'Tailgate';
  if (/creator/.test(t)) return 'Creator Zone';
  if (/screen-loop/.test(t)) return 'Billboards';
  if (/main-stage|pennant/.test(t)) return 'Main stage';
  if (/email/.test(t)) return 'Email';
  if (/billboard/.test(t)) return 'Billboards';
  if (/credential|badge/.test(t)) return 'Credentials';
  if (/shirt|tee|apparel/.test(t)) return 'Apparel';
  if (/stadium|field-paint/.test(t)) return 'Stadium';
  if (/gift|print|flyer|poster|napkin/.test(t)) return 'Print';
  if (/sign|flag|bus|hotel|lanyard/.test(t)) return 'Signage';
  if (/social|calendar|sequence|set[2-6]|varsity|team-announce|canva/.test(t)) return 'Socials';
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
  add(burst.svg, { id: burst.id, title: burst.title, area: 'Brand', areas: ['Brand', 'Signage', 'Socials', 'Apparel', 'Billboards', 'Tailgate', 'Main stage'], kind: 'vector graphic', status: 'Current', language: 'none', sizeLabel: `${burst.width} × ${burst.height} px · ${burst.ratio}`, formats: ['svg'], sourceLiveFile: SJB_COMIC_BURST_SOURCE, updated: SJB_COMIC_BURST_DATE, preview: burst.previewJpg, file: burst.file, registered: true, public: false, original: { id: burst.id, label: burst.title, file: burst.file, url: burst.svg, preview: burst.previewJpg, group: 'Comic-burst-large-format', source: `${SJB_COMIC_BURST_SOURCE} · SVG (layered, editable, transparent background)`, note: `${burst.use} ${SJB_COMIC_BURST_NOTE}` } });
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
for (const work of SJB_WORKSTREAMS) project(work, { area: inferBowlArea(work.id), status: work.status === 'concept' || work.status === 'exploratory' ? 'Test' : work.status === 'live' || work.status === 'released' ? 'Current' : 'In progress', adminOnly: work.adminOnly === true || work.id === 'creator-zone', sourceLiveFile: work.liveFile.url ?? work.liveFile.label, updated: work.updated });
project(SJB_DESIGNER_FILES, { area: 'Brand' });
project(SJB_PUBLIC_DESIGNER_FILES, { area: 'Brand', public: true });
for (const look of SJB_TAILGATE_STAGE_LOOKS) project(look, { area: 'Tailgate', status: look.id === 'a' ? 'Current' : 'Test' });
project(SJB_TAILGATE_DIAGRAM, { area: 'Tailgate', status: 'Reference', kind: 'preview', updated: SJB_TAILGATE_DIAGRAM_PROVENANCE.updated });
project(SJB_TAILGATE_B_CORRECTION, { area: 'Tailgate', status: 'Test', updated: SJB_TAILGATE_B_CORRECTION.updated });
project(SJB_TAILGATE_B_CORRECTION_PIECES, { area: 'Tailgate', status: 'Test', updated: SJB_TAILGATE_B_CORRECTION.updated });
project(SJB_TAILGATE_B_TEMPLATE, { area: 'Tailgate', status: 'Test', updated: SJB_TAILGATE_B_TEMPLATE.updated });
project(SJB_TAILGATE_B_TEMPLATE_PIECES, { area: 'Tailgate', status: 'Test', updated: SJB_TAILGATE_B_TEMPLATE.updated });
project(SJB_TAILGATE_LIVE_LAYOUTS, { area: 'Tailgate', status: 'Current' });
project(EB, { area: 'Tailgate', status: 'In progress', updated: EB.updated });
project(SJB_STAGE_ILLUSTRATOR_SETS, { area: 'Tailgate', status: 'In progress', kind: 'live source' });
project(SJB_VIP_HEADER, { area: 'Tailgate', status: 'In progress' });
project(SJB_ENTRANCE_REFERENCES, { area: 'Tailgate', status: 'Reference', kind: 'dimension drawing' });
project(SJB_TAILGATE_SUPERSEDED_LAYOUTS, { area: 'Tailgate', status: 'Superseded' });
project(SJB_TAILGATE_REVIEWS, { area: 'Tailgate', status: 'Test' });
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
  project(face, { area: 'Signage', status: face.supplied ? 'Current' : 'In progress', public: true });
  project(face, { area: 'Tailgate', status: face.supplied ? 'Current' : 'In progress', public: true });
}
project(SJB_FOOTBALL_WAYFINDING, { area: 'Signage', status: 'Current', public: true });
project(SJB_FEATHER_FLAGS, { area: 'Signage', status: 'Current', public: true });
project(SJB_BUS_WINDOW_SETS, { area: 'Signage', status: 'Current', public: true });
project(SJB_BUS_WINDOW_PACKAGE, { area: 'Signage', status: 'Current', public: true });
project(SJB_TAILGATE_LIVE_FILE, { area: 'Signage', status: 'Current', public: true });
project(SJB_HOTEL_ELEVATORS, { area: 'Signage', status: 'Current', public: true });
project(SJB_TAILGATE_WHITE_BANNER, { area: 'Signage', status: 'Test', public: true });
project(SJB_EL_GRAN_COMBO_CANVA, { area: 'Tailgate', status: 'In progress' });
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
export interface SjbAssetFilters { area?: string; status?: string; kind?: string; language?: string; showArchive?: boolean }
export function filterBowlAssets(assets: readonly SjbIndexedAsset[], filters: SjbAssetFilters = {}) {
  return assets.filter(asset => !asset.unfiled && (filters.showArchive || asset.status === 'Current' || asset.status === 'Unlabeled') && (!filters.area || filters.area === 'all' || asset.areas.includes(filters.area as SjbAssetArea)) && (!filters.status || filters.status === 'all' || asset.status === filters.status) && (!filters.kind || filters.kind === 'all' || asset.kind === filters.kind) && (!filters.language || filters.language === 'all' || asset.language === filters.language));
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