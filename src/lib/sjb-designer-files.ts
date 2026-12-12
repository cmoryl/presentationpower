/** Designer handoff is a projection of existing sources, never a second artwork authority. */
import { sjbCanvaDesignId, sjbCanvaEditable } from './sjb-canva-editable';
import { sjbIllustratorMaster } from './sjb-illustrator-masters';
import { SJB_WORKSTREAMS } from './sjb-workstreams';
import { SJB_STAGE_ILLUSTRATOR_SETS } from './sjb-stage-illustrator';
import { SJB_TAILGATE_DESIGNED } from './sjb-tailgate-designed';
import { SJB_VIP_HEADER, SJB_ENTRANCE_REFERENCES } from './sjb-entrances';
import { SJB_VARSITY_TEMPLATES, SJB_VARSITY_ALL_PSD_URL, SJB_VARSITY_CANVA_MASTER, SJB_VARSITY_MASTER_LAYERS } from './sjb-social-varsity';
import { SJB_RECENT_CANVA } from './sjb-recent-canva';
import { SJB_STEP_REPEAT, SJB_STEP_REPEAT_COLOURS } from './sjb-step-repeat';
import { SJB_STEP_REPEAT_OPTIONS } from './sjb-step-repeat-options';
import { SJB_FEATHER_FLAGS, SJB_FEATHER_FLAG_ILLUSTRATOR } from './sjb-feather-flags';
import { SJB_LANYARD_FILES } from './sjb-lanyards';
import { SJB_BUS_WINDOW_PACKAGE, SJB_BUS_WINDOW_SETS } from './sjb-bus-windows';
import { SJB_EL_GRAN_COMBO, SJB_EL_GRAN_COMBO_CANVA } from './sjb-el-gran-combo';
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork } from './sjb-selected-billboards';
import { SJB_EMAIL_BANNERS, SJB_EMAIL_BANNER_CANVA_URL } from './sjb-email-banners';
import { SJB_MARKETING_IMAGES } from './sjb-marketing-images';
import { SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_IMAGE, SJB_MYKE_TOWERS_RELEASE, SJB_MYKE_TOWERS_SOURCE_PHOTOS } from './sjb-myke-towers';
import { SJB_TEAM_BILLBOARDS } from './sjb-team-billboards';
import { SJB_RECREATED_FRAMES, SJB_RECREATED_FRAME_SOURCE } from './sjb-recreated-frames';
import { SJB_REGISTRATION_CUBE_REVIEW_ZIP, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS, SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER } from './sjb-event-signs';
import { SJB_APPROVED_SHIRT } from './sjb-approved-shirt';
import { SJB_BURST } from './sjb-burst';
import { SJB_APP_BACKGROUNDS, SJB_APP_UPDATED } from './sjb-app-backgrounds';
import { SJB_SONESTA_SCREEN as SS } from './sjb-sonesta-screen';
import { SJB_TAILGATE_ENTRANCE_BANNER as EB } from './sjb-tailgate-entrance-banner';
import { SJB_TEAM_LOGO_DOWNLOADS, SJB_TEAM_LOGO_LIBRARY, SJB_TEAM_UNIVERSITY_GUIDE } from './sjb-team-logo-sources';
import { SJB_TAILGATE_LIVE_LAYOUTS, SJB_TAILGATE_SUPERSEDED_LAYOUTS, SJB_TAILGATE_SUPERSEDED_NOTE } from './sjb-tailgate-live-layouts';
import { SJB_TAILGATE_REVIEWS } from './sjb-tailgate-reviews';
import { SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_PIECES, SJB_TAILGATE_STAGE_PROVENANCE, SJB_TAILGATE_STAGE_SOURCE } from './sjb-tailgate-stage';
import { SJB_TAILGATE_DIMENSIONS } from './sjb-tailgate-dimensions';
import { SJB_TAILGATE_B_CORRECTION, SJB_TAILGATE_B_CORRECTION_PIECES } from './sjb-tailgate-b-correction';
import { SJB_TAILGATE_B_TEMPLATE, SJB_TAILGATE_B_TEMPLATE_PIECES } from './sjb-tailgate-b-template';
import { SJB_APPLICATION_TEMPLATES } from './sjb-application-templates';
import { SJB_PLAYER_PROFILE_TEMPLATES } from './sjb-player-profiles';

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
const teamDesignerFile = (team: 'home' | 'away'): SjbDesignerFile => {
  const primary = SJB_TEAM_LOGO_LIBRARY.find(entry => entry.primary && entry.team === team);
  const title = team === 'home' ? 'Fresno State · Primary logo & supplied alternates' : 'South Alabama · Primary lockup & supplied alternates';
  return {
    id: `team-logos-${team}`, title, area: 'Team brand sources', state: 'Primary logo replaced December 8 · original sources', updated: '2026-12-08', image: primary?.preview,
    note: 'TransPerfect selected the new full team logo as primary across Bowl data. Editable vectors and earlier supplied artwork remain separate; no separate school approval is recorded, and saved campaign artwork is not rewritten implicitly.',
    files: SJB_TEAM_LOGO_DOWNLOADS.filter(file => file.team === team).map(file => ({ label: `${file.entryLabel} · ${file.label}`, url: file.url, kind: 'source' })),
  };
};
const SJB_DESIGNER_FILE_SOURCES: readonly SjbDesignerFile[] = [
  ...SJB_PLAYER_PROFILE_TEMPLATES.map(t => ({
    id: `player-profile-${t.id}`, title: `${t.teamId === 'south-alabama' ? 'South Alabama' : 'Fresno State'} · Distressed jersey player card · ${t.format}`,
    area: 'Social & digital' as const, state: 'Review · Not for release', updated: '2026-12-12', image: t.preview,
    note: 'Jersey v3 review: navy mesh, gold/aqua/white worn-ink stripes, stitching and editable outlined number 00. Separate fabric, stripe, stadium, frame, unchanged team logo and live text layers. Private shirt artwork is not embedded. Portrait and verified roster/statistics pending; fabric and foil are simulated. Earlier Canva concepts do not match this edition.',
    files: [{ label: 'Layered PowerPoint · import into Canva', url: t.source, kind: 'source' as const }, { label: 'Blank SVG', url: t.blank, kind: 'source' as const }, { label: 'Example SVG', url: t.example, kind: 'source' as const }],
  })),
  ...SJB_STEP_REPEAT_OPTIONS.flatMap(option => option.colours.map(colour => ({
    id: `step-repeat-${option.key}-${colour.key}`, title: `Step and repeat · ${option.name} · ${colour.name} · 8 × 8 ft`,
    area: 'Print & event materials' as const, state: 'In progress · Not for release', updated: '2026-12-11', image: colour.preview,
    note: `${option.description} Scatter spacing with 2.5 in minimum clear space. Official logos unchanged. Editable SVG and PDF; no matching Canva file connected. Bleed and finishing unconfirmed.`,
    files: colour.files.map(file => ({ label: file.label, url: file.url, kind: file.label === 'Print PDF' ? 'print' as const : 'source' as const })),
  }))),
  ...SJB_APPLICATION_TEMPLATES.filter(t => t.styledSourceUrl && t.proofUrl).map(t => ({
    id: `application-${t.id}`, title: `${t.title} · ${t.size} · ${t.mode}`, area: 'Print & event materials' as const,
    state: 'Review · Not for release', updated: '2026-12-11', image: t.previewUrl,
    note: 'Bar-and-burst edition · Supplied burst artwork, editable slanted bars and unchanged shield; clean content areas. Styled PowerPoint pages and PDF proof. Original source retained; matching Canva master pending. Static artwork, not animation, alpha output or print certification.',
    files: [
      ...(t.styledSourceUrl ? [{ label: 'Styled editable PowerPoint', url: t.styledSourceUrl, kind: 'source' as const }] : []),
      ...(t.proofUrl ? [{ label: 'Styled PDF proof', url: t.proofUrl, kind: 'print' as const }] : []),
      { label: `Original ${t.format} source`, url: t.sourceUrl, kind: 'source' as const },
    ],
  })),
  ...[{ key: 'white', name: 'White', preview: SJB_STEP_REPEAT.preview, canvaUrl: SJB_STEP_REPEAT.canvaUrl, files: SJB_STEP_REPEAT.files.filter(f => !f.file.includes('casino')) }, ...SJB_STEP_REPEAT_COLOURS].map(v => ({ id: `step-repeat-${v.key}`, title: `Step and repeat · ${v.name} · 8 × 8 ft`, area: 'Print & event materials' as const, state: 'In progress · Not for release', updated: '2026-12-11', image: v.preview, note: 'Scatter pattern with 2.5 in clear space. Live Canva file: logos movable/resizable and background editable; sponsor logos placed unchanged. Bleed to be confirmed with the printer.', files: [{ label: 'Live Canva file', url: v.canvaUrl, kind: 'canva' as const }, ...v.files.map(f => ({ label: f.label, url: f.url, kind: (f.label.startsWith('Print') ? 'print' : 'source') as 'print' | 'source' }))] })),
  { id: SS.id, title: SS.title, area: 'Social & digital', state: SS.status, updated: SS.updated, image: SS.image, note: SS.note, files: [{ label: 'Live Canva file · VS screen', url: SS.canvaUrl, kind: 'source' }, { label: 'Exact-size VS screen artwork · PNG', url: SS.image, kind: 'print' }, { label: 'Earlier welcome design · editable SVG', url: SS.previous.svg, kind: 'source' }] },
  ...SJB_APP_BACKGROUNDS.map(output => ({ id: `app-${output.id}`, title: `App · ${output.title}`, area: 'Social & digital' as const, state: 'Saved Canva artwork · updated December 10', updated: SJB_APP_UPDATED, image: output.image, note: `${output.width} × ${output.height} px. Current page-1 export from the live background; metadata-clean PNG.`, files: [{ label: `${output.title} · PNG`, url: output.image, kind: 'print' as const }, { label: 'Original live Canva file', url: output.canvaUrl, kind: 'canva' as const }] })),
  { id: 'tailgate-designed-b', title: SJB_TAILGATE_DESIGNED.title, area: 'Signage', state: SJB_TAILGATE_DESIGNED.status, image: SJB_TAILGATE_DESIGNED.image, updated: '2026-12-09', note: 'Separate designed B alternative. Native B pieces plus the continuous front; team additions are example-only. Package includes the supplied Illustrator baseline, not a newly saved AI master. Rear/header pieces unsized. Not for release.', files: [{ label: 'Matching source package', url: SJB_TAILGATE_DESIGNED.zip, kind: 'source' }, { label: 'Matching eight-page PDF', url: SJB_TAILGATE_DESIGNED.combined, kind: 'source' }, { label: 'Full example PNG', url: SJB_TAILGATE_DESIGNED.detail, kind: 'source' }] },
  ...SJB_STAGE_ILLUSTRATOR_SETS.map(set => ({ id: `tailgate-illustrator-${set.id}`, title: `${set.title} · Illustrator working templates`, area: 'Signage' as const, state: 'In progress · Not for print release', updated: '2026-12-09', image: set.preview, note: 'Eight individual vector-editable templates and one master at 1:10. Confirmed ½-inch bleed on every edge with separate trim/bleed guides. Native-save helper included, execution unverified. Bleed artwork and cut contours pending; source artwork unchanged.', files: [{ label: 'Individual + master template package', url: set.zip, kind: 'source' as const }, { label: 'Eight-page master PDF', url: set.master, kind: 'source' as const }, ...set.pieces.map(piece => ({ label: `${piece.label} · Illustrator working PDF`, url: piece.pdf, kind: 'source' as const }))] })),
  { id: 'vip-header-review', title: SJB_VIP_HEADER.label, area: 'Signage', state: 'In progress · Not for release', image: SJB_VIP_HEADER.image, updated: '2026-12-09', note: SJB_VIP_HEADER.note, files: [{ label: 'Live editable SVG', url: SJB_VIP_HEADER.svg, kind: 'source' }, { label: 'Full-size review PDF', url: SJB_VIP_HEADER.pdf, kind: 'print' }] },
  { id: 'entrance-location-references', title: 'Entrances · Supplied dimensions and location', area: 'Signage', state: 'Supplied measurement references', image: SJB_ENTRANCE_REFERENCES[0].image, note: SJB_ENTRANCE_REFERENCES.map(ref => ref.note).join(' '), files: SJB_ENTRANCE_REFERENCES.map(ref => ({ label: ref.label, url: ref.url, kind: 'source' })) },
  { id: 'tailgate-current-banner', title: SJB_TAILGATE_LIVE_FILE.title, area: 'Signage', state: 'Current supplied original', image: SJB_TAILGATE_LIVE_FILE.png, note: `${SJB_TAILGATE_LIVE_FILE.wIn} × ${SJB_TAILGATE_LIVE_FILE.hIn} in. Existing designer artwork unchanged; vendor print release remains separate.`, files: [{ label: 'Supplied Illustrator original', url: SJB_TAILGATE_LIVE_FILE.ai, kind: 'source' }] },
  { id: 'tailgate-white-banner-review', title: SJB_TAILGATE_WHITE_BANNER.title, area: 'Signage', state: 'Test review · approval pending', image: SJB_TAILGATE_WHITE_BANNER.png, note: 'Existing separate white review; never replaces the supplied current dark source or implies print approval.', files: [{ label: 'Existing white review · PDF', url: SJB_TAILGATE_WHITE_BANNER.pdf, kind: 'print' }, { label: 'Existing white review · SVG', url: SJB_TAILGATE_WHITE_BANNER.svg, kind: 'source' }] },
  { id: 'tailgate-b-correction-review', title: SJB_TAILGATE_B_CORRECTION.revision, area: 'Signage', state: SJB_TAILGATE_B_CORRECTION.status, updated: SJB_TAILGATE_B_CORRECTION.updated, image: SJB_TAILGATE_B_CORRECTION.diagram, note: 'Partial correction only: front pebbled field rebuilt; failed football withheld and unchanged A pennants used temporarily. Reference-match football and palms remain unfinished. Not a press master.', files: [{ label: 'Partial corrected review · ZIP', url: SJB_TAILGATE_B_CORRECTION.zip, kind: 'source' }, { label: 'Partial corrected review · PDF', url: SJB_TAILGATE_B_CORRECTION.combined, kind: 'print' }, ...SJB_TAILGATE_B_CORRECTION_PIECES.map(piece => ({ label: `${piece.title} · Detailed PNG`, url: piece.detail, kind: 'source' as const }))] },
  { id: 'tailgate-b-template-review', title: 'Tailgate stage · Look B supplied-template review v2', area: 'Signage', state: SJB_TAILGATE_B_TEMPLATE.status, updated: SJB_TAILGATE_B_TEMPLATE.updated, image: SJB_TAILGATE_B_TEMPLATE.elevation, note: 'Separate test review fitted to the supplied B template; original identity vectors retained, recreated raster decoration detail disclosed. Not a press master; current A and issued B/C files unchanged.', files: [{ label: 'Detailed template review · ZIP', url: SJB_TAILGATE_B_TEMPLATE.zip, kind: 'source' }, { label: 'Eight-piece template review · PDF', url: SJB_TAILGATE_B_TEMPLATE.combined, kind: 'print' }, { label: 'Sizes and native detail · Manifest', url: SJB_TAILGATE_B_TEMPLATE.manifest, kind: 'source' }, ...SJB_TAILGATE_B_TEMPLATE_PIECES.map(piece => ({ label: `${piece.title} · Detailed PNG`, url: piece.detail, kind: 'source' as const }))] },
  { id: 'tailgate-stage-live', title: 'Tailgate stage · TransPerfect’s native live layouts', area: 'Signage', state: "Built from designer's file · awaiting TransPerfect's review", updated: SJB_TAILGATE_STAGE_SOURCE.updated, image: SJB_TAILGATE_STAGE_PACKAGE.elevation, note: SJB_TAILGATE_STAGE_PROVENANCE, files: [{ label: SJB_TAILGATE_STAGE_SOURCE.label, url: SJB_TAILGATE_STAGE_SOURCE.url, kind: 'source' }, { label: 'All eight pieces · Combined CMYK PDF', url: SJB_TAILGATE_STAGE_PACKAGE.combinedPdf, kind: 'print' }, { label: 'Complete supplied package · ZIP', url: SJB_TAILGATE_STAGE_PACKAGE.zip, kind: 'source' }, { label: 'Package README', url: SJB_TAILGATE_STAGE_PACKAGE.readme, kind: 'source' }, { label: 'Supplied manifest.json', url: SJB_TAILGATE_STAGE_PACKAGE.manifest, kind: 'source' }, ...SJB_TAILGATE_STAGE_PIECES.map(piece => ({ label: `${piece.label} · CMYK PDF`, url: piece.pdf, kind: 'print' as const }))] },
  { id: EB.id, title: EB.title, area: 'Signage', state: EB.status, updated: EB.updated, image: EB.image, note: EB.note, files: [{ label: 'Live editable banner SVG', url: EB.svg, kind: 'source' }, { label: 'Banner review PDF', url: EB.pdf, kind: 'print' }, { label: 'Complete banner package', url: EB.zip, kind: 'source' }] },
  { id: 'tailgate-live-layouts', title: 'Tailgate · Entrance, barrier & photo wall', area: 'Signage', state: 'Earlier live-file layouts · unchanged', updated: '2026-12-08', image: SJB_TAILGATE_LIVE_LAYOUTS[0].image, note: "The earlier supplied stadium header, barrier and photo-wall study remain unchanged. The new navy/gold entrance review is listed separately, as is current stage artwork from tailgate-start.ai.", files: SJB_TAILGATE_LIVE_LAYOUTS.flatMap(piece => [{ label: `${piece.label} · SVG`, url: piece.svg, kind: 'source' as const }, { label: `${piece.label} · PDF`, url: piece.pdf, kind: 'source' as const }]) },
  { id: 'tailgate-superseded-layouts', title: 'Tailgate stage · Superseded re-layouts', area: 'Signage', state: SJB_TAILGATE_SUPERSEDED_NOTE, updated: '2026-12-09', image: SJB_TAILGATE_SUPERSEDED_LAYOUTS[0].image, note: `${SJB_TAILGATE_SUPERSEDED_NOTE}. Original files retained for history only; not current stage artwork.`, files: SJB_TAILGATE_SUPERSEDED_LAYOUTS.flatMap(piece => [{ label: `${piece.label} · Superseded SVG`, url: piece.svg, kind: 'source' as const }, { label: `${piece.label} · Superseded PDF`, url: piece.pdf, kind: 'print' as const }]) },
  { id: 'tailgate-review-set', title: 'Tailgate · Coordinated signage reviews', area: 'Signage', state: 'Element-made review variations · approval pending', updated: '2026-12-08', image: SJB_TAILGATE_REVIEWS.find(piece => piece.id === 'tailgate-stage-elevation-review')?.image, note: 'Eight dimension-led reviews in the current Bowl look; unchanged supplied badge and outlined lettering. Photo-wall face, pennant tip inclusion, structural gaps, bleed and finishing remain unconfirmed. Original live masters and retired VIP exclusions remain unchanged; no new Canva file is claimed.', files: SJB_TAILGATE_REVIEWS.flatMap(piece => [{ label: `${piece.label} · SVG`, url: piece.svg, kind: 'source' as const }, { label: `${piece.label} · Review PDF`, url: piece.pdf, kind: 'print' as const }]) },
  ...SJB_WORKSTREAMS.filter(w => w.id === 'tailgate-dimensions').map(w => ({ id: w.id, title: 'Tailgate · Supplied dimension reference', area: 'Signage' as const, state: 'Supplied measurement reference · not artwork', updated: SJB_TAILGATE_DIMENSIONS.received, note: [...w.specs, ...w.open].join(' '), files: [{ label: 'Unchanged supplied dimension PDF', url: SJB_TAILGATE_DIMENSIONS.source, kind: 'source' as const }] })),
  teamDesignerFile('home'),
  teamDesignerFile('away'),
  { id: 'south-alabama-university-guide', title: SJB_TEAM_UNIVERSITY_GUIDE.title, area: 'Team brand sources', state: 'Supplied institutional reference · staff only', updated: '2026-12-08', image: SJB_TEAM_LOGO_LIBRARY.find(entry => entry.id === 'south-primary')?.preview, note: SJB_TEAM_UNIVERSITY_GUIDE.note, files: [{ label: `Unchanged original PDF · ${SJB_TEAM_UNIVERSITY_GUIDE.pages} pages`, url: SJB_TEAM_UNIVERSITY_GUIDE.url, kind: 'source' }] },
  { id: 'brand-burst', title: SJB_BURST.title, area: 'Social & digital', state: 'Reusable graphic device · supplied December 10', updated: SJB_BURST.supplied, image: SJB_BURST.preview, note: SJB_BURST.note, files: [{ label: 'Editable vector · SVG', url: SJB_BURST.svgUrl, kind: 'source' }, { label: 'Transparent PNG · 1448 × 1086', url: SJB_BURST.transparentPng, kind: 'source' }, { label: 'On-navy preview · PNG', url: SJB_BURST.onNavyPng, kind: 'print' }] },
  { id: 'varsity-all', title: 'Varsity Print · complete layered set', area: 'Social & digital', state: 'Template · example content', updated: SJB_WORKSTREAMS.find(work => work.id === 'social-varsity-print')?.updated, image: SJB_VARSITY_TEMPLATES[0]?.url,
    note: `${SJB_VARSITY_MASTER_LAYERS} Animated exports are withheld until final content is ready.`, files: [{ label: 'Nine active layered PSDs · ZIP', url: SJB_VARSITY_ALL_PSD_URL, kind: 'source' }, { label: 'All-in-one Canva source master', url: SJB_VARSITY_CANVA_MASTER, kind: 'canva' }] },
  ...SJB_VARSITY_TEMPLATES.map(t => ({ id: `varsity-${t.file}`, title: `Varsity Print · ${t.name}`, area: 'Social & digital' as const, state: 'Template · example content', image: t.url, note: `${t.width} × ${t.height} px. Preserve the frame, date lockup and partner footer; replace example copy before use.`, files: [{ label: 'Layered PSD · ZIP', url: t.psdUrl, kind: 'source' as const }, { label: 'Layered Canva master', url: t.canvaUrl, kind: 'canva' as const }] })),
  { id: 'feather-flags', title: 'Feather flags · three designs', area: 'Signage', state: 'Supplied original · vendor checks pending', image: SJB_FEATHER_FLAGS[0]?.image, updated: SJB_WORKSTREAMS.find(work => work.id === 'feather-flags')?.updated, note: 'Original three-artboard Illustrator source and supplied PDFs. Confirm die line, bleed and pole sleeve with the printer.', files: [{ label: 'Original Illustrator · AI', url: SJB_FEATHER_FLAG_ILLUSTRATOR.url, kind: 'source' }, ...SJB_FEATHER_FLAGS.map(flag => ({ label: `${flag.label} · PDF`, url: flag.pdf, kind: 'print' as const }))] },
  { id: 'lanyards', title: 'Lanyards · five colourways', area: 'Print & event materials', state: 'Supplied vector template', image: SJB_LANYARD_FILES.preview, note: 'Supplied vectors stay unchanged. Confirm Pantone builds, repeating imprint and vendor proof.', files: [...(SJB_LANYARD_FILES.ai ? [{ label: 'Original Illustrator · AI', url: SJB_LANYARD_FILES.ai, kind: 'source' as const }] : []), ...(SJB_LANYARD_FILES.pdf ? [{ label: 'Original template · PDF', url: SJB_LANYARD_FILES.pdf, kind: 'print' as const }] : [])] },
  { id: 'bus-windows', title: 'Bus windows · current-year print package', area: 'Signage', state: 'Print package · not editable master', image: SJB_BUS_WINDOW_SETS[0]?.image, note: '49 panel PDFs / 98 pieces, layouts and cut list. Original Illustrator source was not supplied. Resolve low-resolution logos, QR and vendor checks before release.', files: [{ label: 'Complete print package · ZIP', url: SJB_BUS_WINDOW_PACKAGE.url, kind: 'print' }] },
  ...SJB_RECENT_CANVA.filter(d => d.id !== 'DAHcrvCO2xU' && d.kind !== 'Backdrops').map(d => ({ id: d.id, title: d.title, area: (d.kind === 'Backdrops' ? 'Creator Zone · test sources' : d.kind === 'Stadium screens' ? 'Signage' : d.area === 'print' ? 'Print & event materials' : 'Social & digital') as SjbDesignerFile['area'], state: 'Live Canva · saved preview', image: d.pages[0]?.image, note: `${d.size}. Preview is a saved snapshot, not a freshly checked Canva export or press approval.`, files: [{ label: 'Open live Canva design', url: d.canvaUrl, kind: 'canva' as const }] })),
  ...(['light', 'dark'] as const).map(tone => ({ id: `frames-${tone}`, title: `Social frame overlays · ${tone === 'light' ? 'Light' : 'Dark'} · racing stripes & clean keyline`, area: 'Social & digital' as const, state: 'Rebuilt from live Canva frame · transparent centre', updated: '2026-12-08', image: SJB_RECREATED_FRAMES.find(f => f.tone === tone)?.url,
    note: 'Seven sizes × two styles, geometry from the Canva frame source; SVG plus PNG and @2x PNG per size.',
    files: [...SJB_RECREATED_FRAMES.filter(f => f.tone === tone).flatMap(f => [{ label: `${f.name} · SVG`, url: f.svg, kind: 'source' as const }, { label: `${f.name} · PNG @2x`, url: f.url2x, kind: 'source' as const }]), { label: 'Frame source · Canva', url: SJB_RECREATED_FRAME_SOURCE, kind: 'canva' as const }] })),
  { id: 'team-billboards', title: 'Teams announcement billboards · four sizes · EN / ES', area: 'Social & digital', state: 'Live Canva · saved preview', updated: '2026-12-08', image: SJB_TEAM_BILLBOARDS[0]?.image,
    note: 'Tickets-on-sale helmets billboards. Open items: team sides (home must be left) and the Spanish date spelling.',
    files: [...SJB_TEAM_BILLBOARDS.map(b => ({ label: `${b.w} × ${b.h} · ${b.lang.toUpperCase()} · PNG`, url: b.image, kind: 'print' as const })), ...[...new Set(SJB_TEAM_BILLBOARDS.map(b => b.edit))].map(url => { const b = SJB_TEAM_BILLBOARDS.find(x => x.edit === url); return { label: `Canva · ${b?.w} × ${b?.h}`, url, kind: 'canva' as const }; })] },
  { id: 'approved-shirt', title: SJB_APPROVED_SHIRT.title, area: 'Print & event materials', state: 'Final December 10 · supplied original', updated: SJB_APPROVED_SHIRT.approved, image: SJB_APPROVED_SHIRT.preview, note: SJB_APPROVED_SHIRT.note,
    files: [{ label: 'Original Illustrator file', url: SJB_APPROVED_SHIRT.original, kind: 'source' }] },
  { id: 'football-wayfinding', title: 'Football wayfinding signs · three colourways', area: 'Signage', state: 'Supplied live file · third revision', updated: '2026-12-08', image: SJB_FOOTBALL_WAYFINDING[0]?.png,
    note: 'TransPerfect\'s supplied PDFs, unchanged.', files: SJB_FOOTBALL_WAYFINDING.map(w => ({ label: `${w.title} · PDF`, url: w.pdf, kind: 'print' as const })) },
  { id: 'registration-table-wraps', title: 'Registration cubes · Five styles', area: 'Signage', state: 'Three supplied originals + two in-progress reviews', updated: '2026-12-09', image: SJB_REGISTRATION_TABLE_WRAPS[0]?.png,
    note: '30 × 30 in. Original PDFs unchanged; two screenshot-led vector reviews are In progress · Not for release, not native AI or approved press masters.', files: [...SJB_REGISTRATION_TABLE_WRAPS.flatMap(w => [{ label: `${w.title} · PDF`, url: w.pdf, kind: 'print' as const }, ...(w.svg ? [{ label: `${w.title} · Live editable SVG`, url: w.svg, kind: 'source' as const }] : [])]), { label: 'Two new styles · Editable source package', url: SJB_REGISTRATION_CUBE_REVIEW_ZIP, kind: 'source' }] },
  ...SJB_WORKSTREAMS.filter(w => w.id === 'hotel-elevators' || w.id === 'team-trifold').map(w => ({ id: w.id, title: w.name, area: 'Print & event materials' as const, state: w.id === 'hotel-elevators' ? 'Released · Production files' : 'Live Canva · VOID review renders in Production', updated: w.updated, image: w.previews?.find(p => !p.url.startsWith('private:'))?.url,
    note: w.liveFile.label, files: [...(w.liveFile.url ? [{ label: 'Live file · Canva', url: w.liveFile.url, kind: 'canva' as const }] : []), ...(w.links ?? []).filter(l => l.url.startsWith('/__l5e/') || l.url.startsWith('https://')).map(l => ({ label: l.label, url: l.url, kind: (l.url.includes('canva.com') ? 'canva' : 'print') as 'canva' | 'print' }))] })),
  ...SJB_SELECTED_BILLBOARDS.map(d => ({ id: `billboard-${d.id}`, title: `Billboard · ${d.label} · ${d.lang.toUpperCase()}`, area: 'Social & digital' as const, state: 'Live Canva · saved preview', image: selectedBillboardArtwork(d.id), note: `${d.w} × ${d.h} px. Review the live file before export; preview is the saved artwork.`, files: [{ label: 'Open live Canva design', url: d.edit, kind: 'canva' as const }] })),
  ...SJB_MYKE_TOWERS_BILLBOARDS.map(board => ({ id: `myke-billboard-${board.id}`, title: `Myke Towers · Halftime · ${board.lang.toUpperCase()} · ${board.w} × ${board.h}`, area: 'Social & digital' as const, state: SJB_MYKE_TOWERS_RELEASE.label, image: board.image, note: `${board.w} × ${board.h} px. In-progress halftime review, not for release; no conference or ticket-sales copy. Promotional approval remains separate.`, files: [{ label: `${board.w} × ${board.h} · ${board.lang.toUpperCase()} · PNG`, url: board.image, kind: 'print' as const }, { label: 'Open live Canva design', url: board.edit, kind: 'canva' as const }] })),
  { id: 'email-banners', title: 'Email banners · twelve pages', area: 'Social & digital', state: 'Live Canva · saved preview', image: SJB_EMAIL_BANNERS[0]?.image, note: '800 × 350 px. Language and artwork follow the individual saved Canva pages.', files: [{ label: 'Open live Canva design', url: SJB_EMAIL_BANNER_CANVA_URL, kind: 'canva' }] },
  ...SJB_WORKSTREAMS.filter(w => w.id === 'credentials' || w.id === 'screen-loops').map(w => ({ id: w.id, title: w.name, area: (w.tier === 2 ? 'Print & event materials' : 'Signage') as SjbDesignerFile['area'], state: 'Live Canva · release checks pending', updated: w.updated, ...(w.previews?.[0] ? { image: w.previews[0].url } : {}), note: w.id === 'credentials' ? 'Access zones, mandatory back terms and colour alignment need checking before release.' : 'Source screen dimensions and export sizes differ; confirm vendor sizing and synchronization.', files: [...(w.liveFile.url ? [{ label: 'Open live Canva design', url: w.liveFile.url, kind: 'canva' as const }] : []), ...(w.links ?? []).filter(link => link.url.includes('canva.')).filter(link => link.url !== w.liveFile.url).map(link => ({ ...link, kind: 'canva' as const }))] })),
  ...SJB_EL_GRAN_COMBO_CANVA.map(d => ({ id: `artist-${d.id}`, title: d.label, area: 'Social & digital' as const, state: 'Live Canva · artist approval not recorded', image: d.previews[0]?.image, note: `${d.detail}. Every promotion needs EGC, Corp. approval. Preserve official imagery and supplied promotional fonts.`, files: [{ label: 'Open live Canva design', url: d.url, kind: 'canva' as const }, ...d.previews.map(preview => ({ label: `${preview.label} · PNG`, url: preview.image, kind: 'print' as const }))] })),
  { id: 'artist-originals', title: 'El Gran Combo · official originals & instructions', area: 'Artist & image originals', state: 'Supplied originals · restricted use', note: 'Original images, logo, illustration, rules and fonts. Do not crop or alter artist assets. Referenced red/green PSDs were not supplied.', files: [{ label: 'Official source archive · ZIP', url: SJB_EL_GRAN_COMBO.originalsUrl, kind: 'source' }, { label: 'Artist usage instructions · PDF', url: SJB_EL_GRAN_COMBO.instructionsUrl, kind: 'print' }] },
  ...SJB_MARKETING_IMAGES.map(image => ({ id: `stock-${image.stockId}`, title: image.label, area: 'Artist & image originals' as const, state: 'Licensed source image · not layered', image: image.image, note: image.source, files: [{ label: 'Original JPG', url: image.image, kind: 'source' as const }] })),
  { id: 'artist-myke-towers-original', title: 'Myke Towers · Halftime source photograph', area: 'Artist & image originals', state: SJB_MYKE_TOWERS_RELEASE.label, image: SJB_MYKE_TOWERS_IMAGE.image, note: `${SJB_MYKE_TOWERS_RELEASE.label}. Newest supplied photograph first; the earlier supplied original is retained. ${SJB_MYKE_TOWERS_IMAGE.source}`, files: SJB_MYKE_TOWERS_SOURCE_PHOTOS.map((photo) => ({ label: `Unchanged original JPEG · ${photo.supplied}`, url: photo.image, kind: 'source' as const })) },
];

/** Jersey templates are unlisted; original sources remain retained above. */
const withEditableExports = (file: SjbDesignerFile): SjbDesignerFile => ({ ...file, files: file.files.flatMap(link => {
  if (link.kind !== 'canva') return [link];
  const ex = sjbCanvaEditable(link.url);
  if (!ex) return [link];
  const illustrator = sjbIllustratorMaster(sjbCanvaDesignId(link.url) ?? '');
  return [
    { label: `${link.label} · Import into Canva (.pptx)`, url: ex.pptx, kind: 'source' as const },
    ...(illustrator ? [{ label: `${link.label} · Illustrator vector package (SVG)`, url: illustrator, kind: 'source' as const }] : []),
    { label: `${link.label} · PDF`, url: ex.pdf, kind: 'print' as const },
    { ...link, label: `${link.label} · Original Canva (sign-in may be required)` },
  ];
}) });
export const SJB_DESIGNER_FILES = SJB_DESIGNER_FILE_SOURCES.filter(file => !file.id.startsWith('varsity-')).map(withEditableExports);

const PUBLIC_SOURCE_IDS = new Set([
  ...SJB_STAGE_ILLUSTRATOR_SETS.map(set => `tailgate-illustrator-${set.id}`),
  'team-logos-home',
  'team-logos-away',
  'varsity-all',
  ...SJB_VARSITY_TEMPLATES.map(template => `varsity-${template.file}`),
  'feather-flags',
  'lanyards',
  'bus-windows',
  'artist-myke-towers-original',
  'frames-light',
  'frames-dark',
  'approved-shirt',
  'registration-table-wraps',
  'tailgate-review-set',
  'tailgate-stage-live',
  'tailgate-current-banner',
  'tailgate-white-banner-review',
  'football-wayfinding',
  'tailgate-live-layouts',
  'tailgate-superseded-layouts',
]);

/** Public handoff: every Bowl design set and its live Canva/source links, except admin-only credentials,
 *  El Gran Combo's contract-restricted original artist package and licensed standalone stock images.
 *  Saved El Gran Combo campaign designs are included for agency review; artist approval is still required. */
const isPublicDesignerFile = (file: SjbDesignerFile) => file.id !== 'credentials' && file.id !== 'south-alabama-university-guide' && file.id !== 'artist-originals' && !file.id.startsWith('stock-');
export const SJB_PUBLIC_DESIGNER_FILES: readonly SjbDesignerFile[] = SJB_DESIGNER_FILES
  .filter(file => isPublicDesignerFile(file) || file.id === 'artist-myke-towers-original')
  .filter(file => file.files.length > 0);
void PUBLIC_SOURCE_IDS;

export function sjbDesignerFilesForAccess(share: boolean, userId: string | null | undefined) {
  return !share && Boolean(userId) ? SJB_DESIGNER_FILES : SJB_PUBLIC_DESIGNER_FILES;
}
export function filterSjbDesignerFiles(files: readonly SjbDesignerFile[], area: string, search: string) {
  const terms = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return files.filter(file => (area === 'All files' || file.area === area) && terms.every(term => `${file.title} ${file.note} ${file.state} ${file.files.map(link => link.label).join(' ')}`.toLowerCase().includes(term)));
}