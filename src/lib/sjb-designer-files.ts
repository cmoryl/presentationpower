/** Designer handoff is a projection of existing sources, never a second artwork authority. */
import { SJB_WORKSTREAMS } from './sjb-workstreams';
import { SJB_VARSITY_TEMPLATES, SJB_VARSITY_ALL_PSD_URL, SJB_VARSITY_CANVA_MASTER, SJB_VARSITY_MASTER_LAYERS } from './sjb-social-varsity';
import { SJB_RECENT_CANVA } from './sjb-recent-canva';
import { SJB_CREATOR_ZONE_KITS } from './sjb-creator-zone-kits';
import { SJB_FEATHER_FLAGS, SJB_FEATHER_FLAG_ILLUSTRATOR } from './sjb-feather-flags';
import { SJB_LANYARD_FILES } from './sjb-lanyards';
import { SJB_BUS_WINDOW_PACKAGE, SJB_BUS_WINDOW_SETS } from './sjb-bus-windows';
import { SJB_EL_GRAN_COMBO, SJB_EL_GRAN_COMBO_CANVA } from './sjb-el-gran-combo';
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork } from './sjb-selected-billboards';
import { SJB_EMAIL_BANNERS, SJB_EMAIL_BANNER_CANVA_URL } from './sjb-email-banners';
import { SJB_MARKETING_IMAGES } from './sjb-marketing-images';
import { SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_IMAGE } from './sjb-myke-towers';
import { SJB_TEAM_LOGO_DOWNLOADS, SJB_TEAM_LOGO_LIBRARY, SJB_TEAM_UNIVERSITY_GUIDE } from './sjb-team-logo-sources';

export interface SjbDesignerFileLink { label: string; url: string; kind: 'canva' | 'source' | 'print' }
export interface SjbDesignerFile {
  id: string;
  title: string;
  area: 'Team brand sources' | 'Social & digital' | 'Print & event materials' | 'Signage' | 'Creator Zone · test sources' | 'Artist & image originals';
  state: string;
  image?: string | undefined;
  updated?: string | undefined;
  note: string;
  files: SjbDesignerFileLink[];
}
const gift = SJB_WORKSTREAMS.find(work => work.id === 'gift-certificate');
const teamDesignerFile = (team: 'home' | 'away'): SjbDesignerFile => {
  const primary = SJB_TEAM_LOGO_LIBRARY.find(entry => entry.primary && entry.team === team);
  const title = team === 'home' ? 'Fresno State · Primary logo & supplied alternates' : 'South Alabama · Primary lockup & supplied alternates';
  return {
    id: `team-logos-${team}`, title, area: 'Team brand sources', state: 'Primary logo replaced December 8 · original sources', updated: '2026-12-08', image: primary?.preview,
    note: 'Chris selected the new full team logo as primary across Bowl data. Editable vectors and earlier supplied artwork remain separate; no separate school approval is recorded, and saved campaign artwork is not rewritten implicitly.',
    files: SJB_TEAM_LOGO_DOWNLOADS.filter(file => file.team === team).map(file => ({ label: `${file.entryLabel} · ${file.label}`, url: file.url, kind: 'source' })),
  };
};
export const SJB_DESIGNER_FILES: readonly SjbDesignerFile[] = [
  teamDesignerFile('home'),
  teamDesignerFile('away'),
  { id: 'south-alabama-university-guide', title: SJB_TEAM_UNIVERSITY_GUIDE.title, area: 'Team brand sources', state: 'Supplied institutional reference · staff only', updated: '2026-12-08', image: SJB_TEAM_LOGO_LIBRARY.find(entry => entry.id === 'south-primary')?.preview, note: SJB_TEAM_UNIVERSITY_GUIDE.note, files: [{ label: `Unchanged original PDF · ${SJB_TEAM_UNIVERSITY_GUIDE.pages} pages`, url: SJB_TEAM_UNIVERSITY_GUIDE.url, kind: 'source' }] },
  { id: 'varsity-all', title: 'Varsity Print · complete layered set', area: 'Social & digital', state: 'Template · example content', updated: SJB_WORKSTREAMS.find(work => work.id === 'social-varsity-print')?.updated, image: SJB_VARSITY_TEMPLATES[0]?.url,
    note: `${SJB_VARSITY_MASTER_LAYERS} Animated exports are withheld until final content is ready.`, files: [{ label: 'All ten layered PSDs · ZIP', url: SJB_VARSITY_ALL_PSD_URL, kind: 'source' }, { label: 'All-in-one Canva master · 10 pages', url: SJB_VARSITY_CANVA_MASTER, kind: 'canva' }] },
  ...SJB_VARSITY_TEMPLATES.map(t => ({ id: `varsity-${t.file}`, title: `Varsity Print · ${t.name}`, area: 'Social & digital' as const, state: 'Template · example content', image: t.url, note: `${t.width} × ${t.height} px. Preserve the frame, date lockup and partner footer; replace example copy before use.`, files: [{ label: 'Layered PSD · ZIP', url: t.psdUrl, kind: 'source' as const }, { label: 'Layered Canva master', url: t.canvaUrl, kind: 'canva' as const }] })),
  ...(gift ? [{ id: gift.id, title: 'Gift certificates · 1 item / $50 / $25 · EN / ES', area: 'Print & event materials' as const, state: 'Live source · print checks pending', updated: gift.updated, image: gift.previews?.[0]?.url, note: 'Layered SVGs and numbered print PDFs. Confirm wording and quantities before printing; redemption logs are private and not included.', files: (gift.links ?? []).map(link => ({ ...link, kind: (link.url.endsWith('.svg') ? 'source' : 'print') as 'source' | 'print' })) }] : []),
  { id: 'feather-flags', title: 'Feather flags · three designs', area: 'Signage', state: 'Supplied original · vendor checks pending', image: SJB_FEATHER_FLAGS[0]?.image, updated: SJB_WORKSTREAMS.find(work => work.id === 'feather-flags')?.updated, note: 'Original three-artboard Illustrator source and supplied PDFs. Confirm die line, bleed and pole sleeve with the printer.', files: [{ label: 'Original Illustrator · AI', url: SJB_FEATHER_FLAG_ILLUSTRATOR.url, kind: 'source' }, ...SJB_FEATHER_FLAGS.map(flag => ({ label: `${flag.label} · PDF`, url: flag.pdf, kind: 'print' as const }))] },
  { id: 'lanyards', title: 'Lanyards · five colourways', area: 'Print & event materials', state: 'Supplied vector template', image: SJB_LANYARD_FILES.preview, note: 'Supplied vectors stay unchanged. Confirm Pantone builds, repeating imprint and vendor proof.', files: [...(SJB_LANYARD_FILES.ai ? [{ label: 'Original Illustrator · AI', url: SJB_LANYARD_FILES.ai, kind: 'source' as const }] : []), ...(SJB_LANYARD_FILES.pdf ? [{ label: 'Original template · PDF', url: SJB_LANYARD_FILES.pdf, kind: 'print' as const }] : [])] },
  { id: 'bus-windows', title: 'Bus windows · current-year print package', area: 'Signage', state: 'Print package · not editable master', image: SJB_BUS_WINDOW_SETS[0]?.image, note: '49 panel PDFs / 98 pieces, layouts and cut list. Original Illustrator source was not supplied. Resolve low-resolution logos, QR and vendor checks before release.', files: [{ label: 'Complete print package · ZIP', url: SJB_BUS_WINDOW_PACKAGE.url, kind: 'print' }] },
  ...SJB_RECENT_CANVA.filter(d => d.id !== 'DAHcrvCO2xU').map(d => ({ id: d.id, title: d.title, area: (d.kind === 'Backdrops' ? 'Creator Zone · test sources' : d.kind === 'Stadium screens' ? 'Signage' : d.area === 'print' ? 'Print & event materials' : 'Social & digital') as SjbDesignerFile['area'], state: 'Live Canva · saved preview', image: d.pages[0]?.image, note: `${d.size}. Preview is a saved snapshot, not a freshly checked Canva export or press approval.`, files: [{ label: 'Open live Canva design', url: d.canvaUrl, kind: 'canva' as const }] })),
  ...SJB_SELECTED_BILLBOARDS.map(d => ({ id: `billboard-${d.id}`, title: `Billboard · ${d.label} · ${d.lang.toUpperCase()}`, area: 'Social & digital' as const, state: 'Live Canva · saved preview', image: selectedBillboardArtwork(d.id), note: `${d.w} × ${d.h} px. Review the live file before export; preview is the saved artwork.`, files: [{ label: 'Open live Canva design', url: d.edit, kind: 'canva' as const }] })),
  ...SJB_MYKE_TOWERS_BILLBOARDS.map(board => ({ id: `myke-billboard-${board.id}`, title: `Myke Towers · Halftime · ${board.lang.toUpperCase()} · ${board.w} × ${board.h}`, area: 'Social & digital' as const, state: 'User-approved live Canva · cleaned saved preview', image: board.image, note: `${board.w} × ${board.h} px. Approved portrait-led halftime design; no conference or ticket-sales copy. Promotional approval remains separate.`, files: [{ label: 'Open live Canva design', url: board.edit, kind: 'canva' as const }] })),
  { id: 'email-banners', title: 'Email banners · twelve pages', area: 'Social & digital', state: 'Live Canva · saved preview', image: SJB_EMAIL_BANNERS[0]?.image, note: '800 × 350 px. Language and artwork follow the individual saved Canva pages.', files: [{ label: 'Open live Canva design', url: SJB_EMAIL_BANNER_CANVA_URL, kind: 'canva' }] },
  ...SJB_WORKSTREAMS.filter(w => w.id === 'credentials' || w.id === 'screen-loops').map(w => ({ id: w.id, title: w.name, area: (w.tier === 2 ? 'Print & event materials' : 'Signage') as SjbDesignerFile['area'], state: 'Live Canva · release checks pending', updated: w.updated, ...(w.previews?.[0] ? { image: w.previews[0].url } : {}), note: w.id === 'credentials' ? 'Access zones, mandatory back terms and colour alignment need checking before release.' : 'Source screen dimensions and export sizes differ; confirm vendor sizing and synchronization.', files: [...(w.liveFile.url ? [{ label: 'Open live Canva design', url: w.liveFile.url, kind: 'canva' as const }] : []), ...(w.links ?? []).filter(link => link.url.includes('canva.')).filter(link => link.url !== w.liveFile.url).map(link => ({ ...link, kind: 'canva' as const }))] })),
  ...SJB_CREATOR_ZONE_KITS.map(kit => ({ id: `kit-${kit.id}`, title: `Creator Zone · ${kit.title}`, area: 'Creator Zone · test sources' as const, state: 'Test comp · not approved print master', image: kit.board.image, note: 'Five AI and five SVG originals per kit. Designer sign-off and vendor dimensions remain unconfirmed; no live Canva connection is implied.', files: [{ label: 'Editable AI + SVG sources · ZIP', url: kit.sourcePack, kind: 'source' as const }] })),
  ...SJB_EL_GRAN_COMBO_CANVA.map(d => ({ id: `artist-${d.id}`, title: d.label, area: 'Artist & image originals' as const, state: 'Live Canva · artist approval not recorded', image: d.previews[0]?.image, note: `${d.detail}. Every promotion needs EGC, Corp. approval. Preserve official imagery and supplied promotional fonts.`, files: [{ label: 'Open live Canva design', url: d.url, kind: 'canva' as const }] })),
  { id: 'artist-originals', title: 'El Gran Combo · official originals & instructions', area: 'Artist & image originals', state: 'Supplied originals · restricted use', note: 'Original images, logo, illustration, rules and fonts. Do not crop or alter artist assets. Referenced red/green PSDs were not supplied.', files: [{ label: 'Official source archive · ZIP', url: SJB_EL_GRAN_COMBO.originalsUrl, kind: 'source' }, { label: 'Artist usage instructions · PDF', url: SJB_EL_GRAN_COMBO.instructionsUrl, kind: 'print' }] },
  ...SJB_MARKETING_IMAGES.map(image => ({ id: `stock-${image.stockId}`, title: image.label, area: 'Artist & image originals' as const, state: 'Licensed source image · not layered', image: image.image, note: image.source, files: [{ label: 'Original JPG', url: image.image, kind: 'source' as const }] })),
  { id: 'artist-myke-towers-original', title: 'Myke Towers · Halftime source photograph', area: 'Artist & image originals', state: 'Supplied original · promotional approval not recorded', image: SJB_MYKE_TOWERS_IMAGE.image, note: SJB_MYKE_TOWERS_IMAGE.source, files: [{ label: 'Unchanged original JPEG', url: SJB_MYKE_TOWERS_IMAGE.image, kind: 'source' }] },
];

const PUBLIC_SOURCE_IDS = new Set([
  'team-logos-home',
  'team-logos-away',
  'varsity-all',
  ...SJB_VARSITY_TEMPLATES.map(template => `varsity-${template.file}`),
  'gift-certificate',
  'feather-flags',
  'lanyards',
  'bus-windows',
  ...SJB_CREATOR_ZONE_KITS.map(kit => `kit-${kit.id}`),
  'artist-myke-towers-original',
]);

/** Curated source handoff: no edit links, restricted artist originals or standalone stock images. */
export const SJB_PUBLIC_DESIGNER_FILES: readonly SjbDesignerFile[] = SJB_DESIGNER_FILES
  .filter(file => PUBLIC_SOURCE_IDS.has(file.id))
  .map(file => ({ ...file, files: file.files.filter(link => link.kind !== 'canva') }))
  .filter(file => file.files.length > 0);

export function sjbDesignerFilesForAccess(share: boolean, userId: string | null | undefined) {
  return !share && Boolean(userId) ? SJB_DESIGNER_FILES : SJB_PUBLIC_DESIGNER_FILES;
}
export function filterSjbDesignerFiles(files: readonly SjbDesignerFile[], area: string, search: string) {
  const terms = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return files.filter(file => (area === 'All files' || file.area === area) && terms.every(term => `${file.title} ${file.note} ${file.state} ${file.files.map(link => link.label).join(' ')}`.toLowerCase().includes(term)));
}