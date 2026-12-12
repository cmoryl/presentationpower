import { SJB_TEAM_HELMETS, SJB_TEAM_HELMET_NOTE } from "@/lib/sjb-team-helmets";
import { SJB_STAGE_ILLUSTRATOR_SETS } from './sjb-stage-illustrator';
import { SJB_VIP_HEADER } from './sjb-entrances';
import { SJB_FRESNO_ACTION_PHOTOS, SJB_FRESNO_ACTION_PERMISSION } from './sjb-fresno-action';
import { SJB_TEAM_CARD_ASSETS } from './sjb-team-cards';
import { SJB_TEAM_ANNOUNCE_POSTS, SJB_TEAM_ANNOUNCE_LIVE } from './sjb-social-reveal';
import { SJB_ILLUSTRATOR_PIECES } from './sjb-master-assets';
import { SJB_COMPONENTS } from './san-juan-logo-construction';
import { SJB_DEVELOPMENT_SETS } from './sjb-development-imagery';
import { SJB_RECENT_CANVA } from './sjb-recent-canva';
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork } from './sjb-selected-billboards';
import { SJB_EMAIL_BANNERS } from './sjb-email-banners';
import { SJB_SET5_ASSETS, type SjbSet5Asset } from './sjb-set5-assets';
import { availableSet5Assets } from './sjb-set5-availability';
import { SJB_GIFT_EXAMPLES, SJB_GIFT_AVAILABILITY } from './sjb-gift-examples';
import { SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_RELEASE, SJB_MYKE_TOWERS_SOURCE_PHOTOS } from './sjb-myke-towers';
import flags from '@/assets/sjb-feather-flags/three-flags.ai.asset.json';
import tailgate from '@/assets/sjb-event-signs-tailgate/tailgate-live-file.ai.asset.json';
import lanyards from '@/assets/sjb-lanyards/SJB_lanyard_template.ai.asset.json';
import lettering from '@/assets/sjb/curved-lettering.ai.asset.json';
import { cleanSjbSocialImage } from './sjb-clean-social-image';
import { hasAiLabel } from './strip-image-metadata';
import { SJB_TEAM_LOGO_DOWNLOADS } from './sjb-team-logo-sources';
import { SJB_APPROVED_SHIRT } from './sjb-approved-shirt';
import { SJB_BURST } from './sjb-burst';
import { SJB_APP_BACKGROUNDS } from './sjb-app-backgrounds';
import { SJB_SONESTA_SCREEN as SS } from './sjb-sonesta-screen';
import { SJB_TAILGATE_ENTRANCE_BANNER as EB } from './sjb-tailgate-entrance-banner';
import { SJB_EVENT_SIGNS, SJB_REGISTRATION_TABLE_WRAPS, SJB_FOOTBALL_WAYFINDING, SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER } from './sjb-event-signs';
import { SJB_FEATHER_FLAGS } from './sjb-feather-flags';
import { SJB_BUS_WINDOW_SETS, SJB_BUS_WINDOW_PACKAGE } from './sjb-bus-windows';
import { SJB_TAILGATE_REVIEWS } from './sjb-tailgate-reviews';
import { SJB_TAILGATE_LIVE_LAYOUTS, SJB_TAILGATE_SUPERSEDED_LAYOUTS, SJB_TAILGATE_SUPERSEDED_NOTE } from './sjb-tailgate-live-layouts';
import { SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_PIECES, SJB_TAILGATE_STAGE_SOURCE } from './sjb-tailgate-stage';

export interface SjbSelectableAsset {
  id: string;
  label: string;
  file: string;
  url: string;
  preview: string;
  group: string;
  source: string;
  note: string;
}

export const SJB_PUBLIC_MASTER_ASSET_LINK = 'https://transperfectelement.lovable.app/share/san-juan-bowl/assets';
const piecePreview = (id: string) => SJB_ILLUSTRATOR_PIECES.find(piece => piece.id === id)?.image ?? '';

export const SJB_SELECTABLE_ORIGINALS: readonly SjbSelectableAsset[] = [
  { id: 'original-flags', label: 'Feather flags · Three artboards', file: 'feather-flags.ai', url: flags.url, preview: piecePreview('flags-artboard-1-v2'), group: 'Illustrator-originals', source: 'TransPerfect · supplied Illustrator original', note: 'Unchanged native original; vendor checks remain separate.' },
  { id: 'original-tailgate', label: 'Tailgate · Original dark artwork', file: 'tailgate.ai', url: tailgate.url, preview: piecePreview('tailgate-artboard-1-v2'), group: 'Illustrator-originals', source: 'TransPerfect · supplied Illustrator original', note: 'Original dark source, not the newer white review adaptation.' },
  { id: 'original-tailgate-stage', label: SJB_TAILGATE_STAGE_SOURCE.label, file: 'tailgate-start.ai', url: SJB_TAILGATE_STAGE_SOURCE.url, preview: SJB_TAILGATE_STAGE_PACKAGE.elevation, group: 'Illustrator-originals', source: 'TransPerfect · supplied native Illustrator original · December 9', note: 'Unchanged designer source. Off-artboard concepts were used for the current native stage layouts; awaiting TransPerfect’s review.' },
  { id: 'original-lanyards', label: 'Lanyards · Original template', file: 'lanyards.ai', url: lanyards.url, preview: piecePreview('lanyards-artboard-1-v2'), group: 'Illustrator-originals', source: 'TransPerfect · supplied Illustrator original', note: 'Unchanged native source.' },
  { id: 'original-lettering', label: 'Bowl curved lettering · Original', file: 'curved-lettering.ai', url: lettering.url, preview: piecePreview('lettering-artboard-1-v2'), group: 'Illustrator-originals', source: 'TransPerfect · supplied Illustrator original', note: 'Preserve supplied lettering paths.' },
];

const GIFT_EXAMPLE_ASSETS: readonly SjbSelectableAsset[] = SJB_GIFT_EXAMPLES.flatMap(version => version.images.map(image => ({
  id: `gift-example-${image.url.split('/').pop()}`,
  label: `Giveaway card · ${version.version} · ${image.lang} · VOID example`,
  file: image.url.split('/').pop() ?? 'void-example.jpg',
  url: image.url, preview: image.url, group: 'Marketing-gift-examples',
  source: 'Existing VOID-stamped example · not redeemable',
  note: SJB_GIFT_AVAILABILITY,
})));

const RECENT_MARKETING_ASSETS: readonly SjbSelectableAsset[] = SJB_RECENT_CANVA.flatMap(design => design.pages.map((page, index) => ({
  id: `recent-${design.id}-${index + 1}`,
  label: `${design.title} · ${page.label}`,
  file: page.download,
  url: page.image,
  preview: page.image,
  group: `Marketing-${design.id}`,
  source: `Live Canva design · saved metadata-clean page export · ${design.size}`,
  note: 'Flattened PNG artwork, not a layered source or a freshly checked export. The editable Canva file remains in the signed-in designer live-file directory; no print or campaign approval is implied.',
})));

const SELECTED_BILLBOARD_ASSETS: readonly SjbSelectableAsset[] = SJB_SELECTED_BILLBOARDS.map(board => {
  const image = selectedBillboardArtwork(board.id);
  return {
    id: `selected-billboard-${board.id}`,
    label: `${board.label} · ${board.lang === 'en' ? 'English' : 'Español'} · ${board.w} × ${board.h}`,
    file: `san-juan-bowl-selected-billboard-${board.id}-${board.lang}.png`,
    url: image,
    preview: image,
    group: 'Marketing-selected-billboards',
    source: `Selected live Canva campaign design · ${board.w} × ${board.h} px`,
    note: 'Cleaned digital-display PNG from the active seven-design selection. Flattened artwork, not an editable master; private Canva links and roadside mockups are not included.',
  };
});

const MYKE_TOWERS_BILLBOARD_ASSETS: readonly SjbSelectableAsset[] = SJB_MYKE_TOWERS_BILLBOARDS.map(board => ({
  id: `myke-towers-billboard-${board.id}`,
  label: `Myke Towers · ${board.label} · ${board.lang === 'en' ? 'English' : 'Español'}`,
  file: board.download,
  url: board.image,
  preview: board.image,
  group: 'Marketing-myke-towers',
  source: `${SJB_MYKE_TOWERS_RELEASE.label} · saved metadata-clean PNG · ${board.w} × ${board.h} px`,
  note: `${SJB_MYKE_TOWERS_RELEASE.label}. Flattened digital-display artwork, not an editable master or print file. The editable Canva link remains in the signed-in designer directory; promotional approval remains separate.`,
}));

const TEAM_HELMET_ASSETS: readonly SjbSelectableAsset[] = SJB_TEAM_HELMETS.map(h => ({
  id: h.id, label: h.nameEn, file: h.file, url: h.url, preview: h.url, group: 'Team-helmets',
  source: h.id !== "helmet-south-alabama" ? `Re-rendered transparent PNG · ${h.w} × ${h.h} px · white game-day shell, illustrative` : `Supplied transparent PNG · ${h.w} × ${h.h} px · metadata-stripped, pixels unchanged`,
  note: SJB_TEAM_HELMET_NOTE,
}));

const MYKE_TOWERS_SOURCE_ASSETS: readonly SjbSelectableAsset[] = SJB_MYKE_TOWERS_SOURCE_PHOTOS.map((photo) => ({
  id: `myke-towers-halftime-source-${photo.supplied}`,
  label: photo.label,
  file: photo.download,
  url: photo.image,
  preview: photo.image,
  group: 'Marketing-myke-towers',
  source: photo.source,
  note: `${SJB_MYKE_TOWERS_RELEASE.label}. TransPerfect explicitly approved public source downloads on December 8, 2026. Unchanged ${photo.width} × ${photo.height} JPEG; this download is for review, not campaign release.`,
}));

const EMAIL_BANNER_ASSETS: readonly SjbSelectableAsset[] = SJB_EMAIL_BANNERS.map(banner => ({
  id: `email-banner-${banner.id}`,
  label: banner.label,
  file: banner.download,
  url: banner.image,
  preview: banner.image,
  group: 'Marketing-email-banners',
  source: `Live Canva email master · page ${banner.page} · ${banner.width} × ${banner.height} px`,
  note: 'Current metadata-clean page export with exact saved pixels and actual page language. Flattened PNG, not a layered source; the Canva edit link remains in the signed-in designer directory.',
}));

function set5SelectableAssets(removed: readonly string[] = []): SjbSelectableAsset[] {
  return availableSet5Assets(removed).flatMap((asset: SjbSet5Asset) => {
    const base: SjbSelectableAsset = {
      id: `set5-${asset.id}`,
      label: `${asset.title} · ${asset.dimensions}`,
      file: asset.filename,
      url: asset.downloadUrl,
      preview: asset.previewUrl,
      group: 'Marketing-set5',
      source: `Design Set 5 · ${asset.category}`,
      note: `${asset.note}. Native raster detail and enlargement limits remain as stated; no universal large-format readiness is claimed.`,
    };
    if (!asset.vectorUrl) return [base];
    return [base, {
      ...base,
      id: `${base.id}-vector`,
      label: `${asset.title} · Vector companion`,
      file: asset.filename.replace(/\.[^.]+$/, '.svg'),
      url: asset.vectorUrl,
      note: 'Separate editable SVG companion. The matching raster effect remains available as its own asset.',
    }];
  });
}

const TEAM_LOGO_SOURCE_ASSETS: readonly SjbSelectableAsset[] = SJB_TEAM_LOGO_DOWNLOADS.map(file => ({
  id: file.id,
  label: `${file.entryLabel} · ${file.label}`,
  file: file.filename,
  url: file.url,
  preview: file.preview,
  group: 'Team-logo-sources',
  source: `TransPerfect · supplied ${file.current === 'legacy' ? 'earlier' : 'December 8'} original · ${file.current}`,
  note: `${file.note} Original bytes retained; no separate school approval is recorded.`,
}));

/** Everything except availability-dependent Set 5 artwork. */
export const SJB_SELECTABLE_CORE_ASSETS: readonly SjbSelectableAsset[] = [
  { id: `${SS.id}-png`, label: `${SS.title} · VS · PNG`, file: `${SS.filename}.png`, url: SS.image, preview: SS.image, group: 'Sonesta-screen', source: SS.status, note: SS.note },
  { id: `${SS.id}-svg`, label: `${SS.title} · earlier welcome design · SVG`, file: `${SS.previous.filename}.svg`, url: SS.previous.svg, preview: SS.previous.image, group: 'Sonesta-screen', source: SS.status, note: 'Earlier welcome-burst vector design, kept for reference.' },
  ...SJB_APP_BACKGROUNDS.map(output => ({ id: `app-${output.id}`, label: `App · ${output.title}`, file: output.file, url: output.image, preview: output.image, group: 'App-backgrounds', source: 'Saved Canva artwork · refreshed December 10', note: `${output.width} × ${output.height} px · metadata-clean PNG. Original live Canva design retained.` })),
  ...(['svg', 'pdf', 'zip'] as const).map(format => ({ id: `${EB.id}-${format}`, label: `${EB.title} · ${format.toUpperCase()}`, file: `${EB.filename}.${format}`, url: EB[format], preview: EB.image, group: 'Tailgate-entrance-review', source: EB.status, note: EB.note })),
  ...SJB_STAGE_ILLUSTRATOR_SETS.flatMap(set => [...set.pieces.map(piece => ({ id: `illustrator-${set.id}-${piece.key}`, label: `${piece.label} · ${set.id.toUpperCase()} · Illustrator working template`, file: piece.file, url: piece.pdf, preview: piece.image, group: 'Tailgate-illustrator-templates', source: 'In progress · Not for print release · Source-preserving working scale 1:10', note: `${piece.wIn} × ${piece.hIn} in physical size. Confirmed ½-inch bleed on every edge. Bleed artwork and cut contours pending; native .ai saving requires the included Illustrator helper and remains unverified.` })), { id: `illustrator-${set.id}-package`, label: `${set.title} · Individual + master Illustrator templates`, file: `sjb-tailgate-stage-${set.id}-none-illustrator-templates.zip`, url: set.zip, preview: set.preview, group: 'Tailgate-illustrator-templates', source: 'In progress · Not for print release · Four separate source-based sets', note: 'Eight vector-editable PDF templates, one master PDF and native Illustrator save helper; 1:10 working scale with confirmed ½-inch bleed guides. Native .ai execution, bleed artwork and die lines remain unfinished.' }]),
  ...(['svg', 'pdf'] as const).map(format => ({ id: `vip-header-review-${format}`, label: `${SJB_VIP_HEADER.label} · ${format.toUpperCase()}`, file: `sjb-vip-header-navy-en-es-192x36in-review.${format}`, url: SJB_VIP_HEADER[format], preview: SJB_VIP_HEADER.image, group: 'VIP-header-review', source: 'In progress · Not for release · Separate Tier 2 review', note: SJB_VIP_HEADER.note })),
  ...SJB_TAILGATE_STAGE_PIECES.flatMap(piece => (['pdf'] as const).map(format => ({ id: `${piece.id}-${format}`, label: `${piece.label} · ${format.toUpperCase()}`, file: `${piece.id}.${format}`, url: piece[format], preview: piece.image, group: 'Tailgate-stage-live', source: "TransPerfect's tailgate-start.ai · native off-artboard artwork · December 9", note: `${piece.wIn} × ${piece.hIn} in. ${piece.note.replaceAll('SJB', 'San Juan Bowl')}. 1:1 CMYK vector PDF; Rev 2 large-page UserUnit and preview seam fixes. Awaiting TransPerfect's review; no bleed or safe zone yet.` }))),
  { id: 'tailgate-stage-combined-pdf', label: 'Tailgate stage · All eight native pieces', file: 'SJB-Tailgate-Stage-Live-Layouts.pdf', url: SJB_TAILGATE_STAGE_PACKAGE.combinedPdf, preview: SJB_TAILGATE_STAGE_PACKAGE.elevation, group: 'Tailgate-stage-live', source: "TransPerfect's tailgate-start.ai · combined eight-page CMYK vector PDF", note: 'One page per current native stage piece at its supplied size. Awaiting TransPerfect’s review; vendor print specifications remain open.' },
  { id: 'tailgate-stage-complete-zip', label: 'Tailgate stage · Complete supplied package', file: 'SJB-Tailgate-Stage-Live-Layouts.zip', url: SJB_TAILGATE_STAGE_PACKAGE.zip, preview: SJB_TAILGATE_STAGE_PACKAGE.elevation, group: 'Tailgate-stage-live', source: 'Complete supplied package · PDF, PNG, scripts and unchanged designer source', note: 'Original supplied ZIP, including TransPerfect’s live Illustrator file (tailgate-start.ai), combined PDF and manifest.' },
  { id: 'tailgate-stage-elevation-png', label: 'Tailgate stage · Complete schematic elevation', file: 'tailgate-stage-elevation.png', url: SJB_TAILGATE_STAGE_PACKAGE.elevation, preview: SJB_TAILGATE_STAGE_PACKAGE.elevation, group: 'Tailgate-stage-live', source: 'Supplied schematic elevation · metadata-clean PNG', note: 'Every current stage piece in place; spacing is schematic, not a vendor drawing or installation photograph.' },
  ...SJB_TAILGATE_LIVE_LAYOUTS.flatMap(piece => (['svg', 'pdf'] as const).map(format => ({ id: `${piece.id}-${format}`, label: `${piece.label} · ${format.toUpperCase()}`, file: `${piece.id}.${format}`, url: piece[format], preview: piece.image, group: 'Tailgate-live-layouts', source: "TransPerfect's live Tailgate Illustrator file · re-laid out at supplied dimensions", note: `${piece.wIn} × ${piece.hIn} in${piece.count > 1 ? ` · ×${piece.count}` : ''}. Unchanged non-stage layout; bleed, safe zones and finishing not confirmed.` }))),
  ...SJB_TAILGATE_SUPERSEDED_LAYOUTS.flatMap(piece => (['svg', 'pdf'] as const).map(format => ({ id: `${piece.id}-${format}`, label: `${piece.label} · Superseded ${format.toUpperCase()}`, file: `${piece.id}.${format}`, url: piece[format], preview: piece.image, group: 'Tailgate-superseded-2026-12-09', source: SJB_TAILGATE_SUPERSEDED_NOTE, note: `${SJB_TAILGATE_SUPERSEDED_NOTE}. ${piece.wIn} × ${piece.hIn} in${piece.count > 1 ? ` · ×${piece.count}` : ''}. Retained for history only; not current stage artwork.` }))),
  ...SJB_TAILGATE_REVIEWS.flatMap(piece => (['svg', 'pdf'] as const).map(format => ({ id: `${piece.id}-${format}`, label: `${piece.label} · ${format.toUpperCase()}`, file: `${piece.id}.${format}`, url: piece[format], preview: piece.image, group: 'Tailgate-review-set', source: 'Element-made Tier 2 review · unchanged approved badge', note: `${piece.wIn} × ${piece.hIn} in. ${piece.note} Review only: designer/vendor approval, print face, bleed and finishing pending. Original live masters are unchanged.` }))),
  { id: 'approved-matchup-tee', label: SJB_APPROVED_SHIRT.title, file: SJB_APPROVED_SHIRT.filename, url: SJB_APPROVED_SHIRT.original, preview: SJB_APPROVED_SHIRT.preview, group: 'Approved-apparel', source: 'TransPerfect · approved supplied Illustrator original', note: SJB_APPROVED_SHIRT.note },
  { id: 'brand-burst-svg', label: `${SJB_BURST.title} · SVG`, file: SJB_BURST.filename, url: SJB_BURST.svgUrl, preview: SJB_BURST.preview, group: 'Brand-burst', source: 'TransPerfect · supplied graphic device · December 10', note: SJB_BURST.note },
  { id: 'brand-burst-transparent-png', label: `${SJB_BURST.title} · Transparent PNG`, file: 'sjb-burst-transparent.png', url: SJB_BURST.transparentPng, preview: SJB_BURST.preview, group: 'Brand-burst', source: 'TransPerfect · supplied graphic device · December 10', note: '1448 × 1086 px flattened preview with a transparent background; the editable vector remains the source.' },
  { id: 'brand-burst-on-navy-png', label: `${SJB_BURST.title} · On-navy PNG`, file: 'sjb-burst-on-navy.png', url: SJB_BURST.onNavyPng, preview: SJB_BURST.onNavyPng, group: 'Brand-burst', source: 'TransPerfect · supplied graphic device · December 10', note: '1448 × 1086 px flattened preview on a navy ground, showing the white layer; a viewing picture, not a print file.' },
  { id: 'tailgate-current-banner', label: SJB_TAILGATE_LIVE_FILE.title, file: 'tailgate-live-file-preview.png', url: SJB_TAILGATE_LIVE_FILE.png, preview: SJB_TAILGATE_LIVE_FILE.png, group: 'Signage-current', source: "TransPerfect's supplied current Tailgate Illustrator file", note: `${SJB_TAILGATE_LIVE_FILE.wIn} × ${SJB_TAILGATE_LIVE_FILE.hIn} in. Current supplied artwork preview; original Illustrator source remains separately available. No print approval implied.` },
  ...(['pdf', 'svg'] as const).map(format => ({ id: `tailgate-white-banner-${format}`, label: `${SJB_TAILGATE_WHITE_BANNER.title} · ${format.toUpperCase()}`, file: `${SJB_TAILGATE_WHITE_BANNER.file}.${format}`, url: SJB_TAILGATE_WHITE_BANNER[format], preview: SJB_TAILGATE_WHITE_BANNER.png, group: 'Signage-review', source: 'Existing white table-wrap review; original dark designer source unchanged', note: `${SJB_TAILGATE_WHITE_BANNER.wIn} × ${SJB_TAILGATE_WHITE_BANNER.hIn} in. Test review, not current approved artwork; designer and vendor checks pending.` })),
  ...SJB_FOOTBALL_WAYFINDING.map(sign => ({ id: `signage-${sign.file}`, label: sign.title, file: `${sign.file}.pdf`, url: sign.pdf, preview: sign.png, group: 'Signage-current', source: 'TransPerfect · December 8 updated supplied PDF, unchanged', note: `${sign.wIn} × ${sign.hIn} in. Current supplied original; vendor release checks remain separate.` })),
  ...SJB_FEATHER_FLAGS.map(flag => ({ id: `signage-${flag.id}`, label: `Feather ${flag.label}`, file: `${flag.id}.pdf`, url: flag.pdf, preview: flag.image, group: 'Signage-current', source: 'TransPerfect · supplied current flag PDF, unchanged', note: `${flag.widthInches} × ${flag.heightInches} in. Current supplied artwork; measured page size is not vendor die-line approval.` })),
  ...SJB_BUS_WINDOW_SETS.map(set => ({ id: `signage-bus-${set.id}`, label: set.label, file: `${set.id}-proof.pdf`, url: set.sourceUrl ?? '', preview: set.image, group: 'Signage-current', source: set.source ?? 'Supplied current bus-window package', note: `Current supplied layout proof, not an installation photo or print release. ${set.panelFiles} panel files; ${set.pieces} pieces. Source PDF is 1:10.` })),
  { id: 'signage-bus-window-package', label: 'Bus window wraps · Current supplied package', file: SJB_BUS_WINDOW_PACKAGE.filename, url: SJB_BUS_WINDOW_PACKAGE.url, preview: SJB_BUS_WINDOW_SETS[0]?.image ?? '', group: 'Signage-current', source: 'Existing curated public designer handoff · supplied package unchanged', note: `Current window-artwork package: ${SJB_BUS_WINDOW_PACKAGE.panelFiles} full-size panel PDFs, ${SJB_BUS_WINDOW_PACKAGE.pieces} pieces. Print approval is not recorded; vendor checks remain required.` },
  ...SJB_EVENT_SIGNS.map(sign => ({ sign, look: sign.look('dark', false) })).filter(({ look }) => 'supplied' in look && look.supplied).map(({ sign, look }) => ({ id: `table-wrap/${sign.slug}`, label: sign.title, file: `${look.file}.pdf`, url: look.pdf, preview: look.png, group: 'Table-wraps', source: 'TransPerfect · supplied PDF, unchanged', note: `${sign.wIn} × ${sign.hIn} in.` })),
  ...SJB_REGISTRATION_TABLE_WRAPS.flatMap(w => (w.svg ? ['pdf', 'svg'] as const : ['pdf'] as const).map(format => ({ id: `table-wrap/${w.file}${format === 'svg' ? '/svg' : ''}`, label: w.title, file: `${w.file}.${format}`, url: w[format], preview: w.png, group: 'Table-wraps', source: w.supplied ? 'TransPerfect · supplied PDF, unchanged' : 'TransPerfect · Screenshot-led vector review · In progress · Not for release', note: `${w.wIn} × ${w.hIn} in. ${w.status}${w.supplied ? '' : ' · Not native AI; bleed and finishing unconfirmed.'}` }))),
  ...TEAM_LOGO_SOURCE_ASSETS,
  ...SJB_SELECTABLE_ORIGINALS,
  ...GIFT_EXAMPLE_ASSETS,
  ...SJB_ILLUSTRATOR_PIECES.map(piece => ({ id: piece.id, label: piece.label, file: piece.svg, url: piece.url, preview: piece.image, group: 'Illustrator-extracts', source: piece.source, note: piece.note })),
  ...SJB_COMPONENTS.map(piece => ({ id: `logo-${piece.id}`, label: piece.definition?.role ?? piece.id, file: `${piece.id}.svg`, url: piece.url, preview: piece.url, group: 'Logo-reference', source: 'Supplied master · exact source shapes', note: piece.definition?.rule ?? 'Reference only' })),
  ...SJB_DEVELOPMENT_SETS.flatMap(set => set.images.map(image => ({ id: `${set.id}/${image.file}`, label: image.label, file: image.file, url: image.url, preview: image.preview, group: `Social-${set.id}`, source: image.source, note: image.note }))),
  ...RECENT_MARKETING_ASSETS,
  ...SELECTED_BILLBOARD_ASSETS,
  ...MYKE_TOWERS_SOURCE_ASSETS,
  ...TEAM_HELMET_ASSETS,
  ...SJB_TEAM_ANNOUNCE_POSTS.map(post => ({ id: `team-announcement-${post.key}`, label: post.nameEn, file: post.file, url: post.url, preview: post.url, group: 'Team-announcements', source: `TransPerfect · current Canva page ${post.page} · 1080 × 1080 px`, note: `Saved ${SJB_TEAM_ANNOUNCE_LIVE.exportedAt} from the live team announcement file. Metadata stripped without changing artwork pixels.` })),
  ...SJB_FRESNO_ACTION_PHOTOS.map(photo => ({ id: photo.id, label: photo.label, file: photo.file, url: photo.image, preview: photo.preview, group: 'Team-fresno-action', source: `TransPerfect-supplied original JPG · ${photo.width} × ${photo.height} px`, note: SJB_FRESNO_ACTION_PERMISSION.note })),
  ...MYKE_TOWERS_BILLBOARD_ASSETS,
  ...EMAIL_BANNER_ASSETS,
  ...SJB_TEAM_CARD_ASSETS.map(c => ({ id: c.id, label: c.title, file: c.file, url: c.url, preview: c.url, group: c.template ? 'Team-player-card-templates' : 'Team-player-social-banners', source: `Live Canva file · ${c.canvaUrl}`, note: `${c.review ? 'In progress · awaiting review' : 'Current'} · ${c.width} × ${c.height} px JPG from the live Canva template. Team logo use pending approval.` })),
];

/** Public master catalogue with persisted Set 5 and admin gallery removals applied before display or ZIP selection. */
export function sjbMasterAssets(removedSet5: readonly string[] = [], removedMaster: readonly string[] = []): readonly SjbSelectableAsset[] {
  const removed = new Set(removedMaster);
  return [...SJB_SELECTABLE_CORE_ASSETS, ...set5SelectableAssets(removedSet5)].filter(asset => !removed.has(asset.id));
}

export const SJB_SELECTABLE_ASSETS: readonly SjbSelectableAsset[] = sjbMasterAssets();

/**
 * Pixel-identical preview audit, 2026-12-08. These aliases only condense the
 * gallery; every source file, download and ZIP selection remains distinct.
 */
export const SJB_ARTWORK_ALIASES: Readonly<Record<string, string>> = {
  'flag-2-object-0-v2': 'flag-1-object-0-v2',
  'flag-3-object-0-v2': 'flag-1-object-0-v2',
  'varsity-white/varsity-white-sky-gradient.png': 'varsity-cream/varsity-cream-header-1500x500-02-halftone.png',
  'varsity-white/varsity-white-palm-fronds.png': 'varsity-cream/varsity-cream-header-1500x500-03-palm-fronds.png',
  'varsity-cream/varsity-cream-portrait-1080x1350-30-footer-bar.png': 'varsity-cream/varsity-cream-main-1080x1080-30-footer-bar.png',
  'varsity-cream/varsity-cream-story-1080x1920-30-footer-bar.png': 'varsity-cream/varsity-cream-main-1080x1080-30-footer-bar.png',
  'varsity-cream/varsity-cream-tall-1080x1440-30-footer-bar.png': 'varsity-cream/varsity-cream-main-1080x1080-30-footer-bar.png',
  'varsity-cream/varsity-cream-story-1080x1920-32-partner-ticketera.png': 'varsity-cream/varsity-cream-main-1080x1080-32-partner-ticketera.png',
  'varsity-cream/varsity-cream-tall-1080x1440-32-partner-ticketera.png': 'varsity-cream/varsity-cream-main-1080x1080-32-partner-ticketera.png',
  'varsity-cream/varsity-cream-story-1080x1920-31-partner-cbs-sports-network.png': 'varsity-cream/varsity-cream-portrait-1080x1350-31-partner-cbs-sports-network.png',
  'varsity-cream/varsity-cream-tall-1080x1440-31-partner-cbs-sports-network.png': 'varsity-cream/varsity-cream-portrait-1080x1350-31-partner-cbs-sports-network.png',
  'set3/set3-bowl-shield.png': 'set2/set2-bowl-shield.png',
  'set4/set4-bowl-shield.png': 'set2/set2-bowl-shield.png',
  'email/email-bowl-shield.png': 'feed/feed-bowl-shield.png',
  'email/email-ribbon.png': 'feed/feed-cbs-sports-network.png',
  'email/email-ticketera.png': 'feed/feed-cbs-alternate.png',
  'email/email-night-stadium.png': 'feed/feed-light-stadium-ground.png',
  'set5-base-rebuilt-backgrounds-email-6000px-composite.png': 'set5-base-layered-compositions-email-layered.svg',
  'set5-base-rebuilt-backgrounds-portrait-6000px-composite.png': 'set5-base-layered-compositions-portrait-layered.svg',
  'set5-base-rebuilt-backgrounds-tall-6000px-composite.png': 'set5-base-layered-compositions-tall-layered.svg',
  'set5-base-rebuilt-backgrounds-wide-6000px-composite.png': 'set5-base-layered-compositions-wide-layered.svg',
  'set5-motion-layered-leather-hero.svg': 'set5-motion-composites-leather-hero-3000px.png',
  'set5-motion-layered-leather-restrained.svg': 'set5-motion-composites-leather-restrained-3000px.png',
  'set5-motion-layered-leather-velocity.svg': 'set5-motion-composites-leather-velocity-3000px.png',
  'set5-motion-layered-navy-hero.svg': 'set5-motion-composites-navy-hero-3000px.png',
  'set5-motion-layered-navy-restrained.svg': 'set5-motion-composites-navy-restrained-3000px.png',
  'set5-motion-layered-navy-velocity.svg': 'set5-motion-composites-navy-velocity-3000px.png',
  'set5-motion-effects-leather-hero-front-wrap.png-vector': 'set5-motion-effects-leather-hero-front-wrap.png',
  'set5-motion-effects-navy-hero-front-wrap.png': 'set5-motion-effects-leather-hero-front-wrap.png',
  'set5-motion-effects-navy-hero-front-wrap.png-vector': 'set5-motion-effects-leather-hero-front-wrap.png',
  'set5-motion-effects-leather-restrained-front-wrap.png-vector': 'set5-motion-effects-leather-restrained-front-wrap.png',
  'set5-motion-effects-navy-restrained-front-wrap.png': 'set5-motion-effects-leather-restrained-front-wrap.png',
  'set5-motion-effects-navy-restrained-front-wrap.png-vector': 'set5-motion-effects-leather-restrained-front-wrap.png',
  'set5-motion-effects-leather-velocity-front-wrap.png-vector': 'set5-motion-effects-leather-velocity-front-wrap.png',
  'set5-motion-effects-navy-velocity-front-wrap.png': 'set5-motion-effects-leather-velocity-front-wrap.png',
  'set5-motion-effects-navy-velocity-front-wrap.png-vector': 'set5-motion-effects-leather-velocity-front-wrap.png',
  'frames/SJB-Frame-White-1080x1080@2x.png': 'frames/SJB-Frame-White-1080x1080.png',
};

const SJB_ARTWORK_CANONICAL_IDS = new Set(Object.values(SJB_ARTWORK_ALIASES));

export interface SjbArtworkGroup {
  key: string;
  primary: SjbSelectableAsset;
  assets: readonly SjbSelectableAsset[];
}

/** Group identical previews without discarding any downloadable file. */
export function groupSjbArtwork(assets: readonly SjbSelectableAsset[]): SjbArtworkGroup[] {
  const grouped = new Map<string, SjbSelectableAsset[]>();
  for (const asset of assets) {
    const key = SJB_ARTWORK_ALIASES[asset.id] ?? (SJB_ARTWORK_CANONICAL_IDS.has(asset.id) ? asset.id : asset.preview);
    grouped.set(key, [...(grouped.get(key) ?? []), asset]);
  }
  return [...grouped].flatMap(([key, matches]) => {
    const primary = matches[0];
    return primary ? [{ key, primary, assets: matches }] : [];
  });
}

/** Only registered public assets enter a custom pack; selection order cannot change filenames. */
export function selectedBowlAssets(ids: readonly string[], catalogue: readonly SjbSelectableAsset[] = SJB_SELECTABLE_ASSETS): SjbSelectableAsset[] {
  const selected = new Set(ids);
  return catalogue.filter(asset => selected.has(asset.id));
}

export async function prepareBowlAssetZip(ids: readonly string[], options: {
  fetchFile?: (url: string) => Promise<Uint8Array>;
  onProgress?: (done: number, total: number) => void;
  assets?: readonly SjbSelectableAsset[];
} = {}): Promise<Blob> {
  const assets = selectedBowlAssets(ids, options.assets);
  if (!assets.length) throw new Error('Select at least one asset.');
  if (new Set(ids).size !== assets.length) throw new Error('An asset is no longer available. Refresh the page and select again.');
  const fetchFile = options.fetchFile ?? (async (url: string) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error('An asset could not be downloaded. No ZIP was created.');
    return new Uint8Array(await response.arrayBuffer());
  });
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  for (const [index, asset] of assets.entries()) {
    let bytes = await fetchFile(asset.url);
    if (!bytes.length) throw new Error(`${asset.label} is empty. No ZIP was created.`);
    if (/\.(png|jpe?g|webp)$/i.test(asset.file)) {
      bytes = cleanSjbSocialImage(bytes);
      if (hasAiLabel(bytes)) throw new Error('Image metadata cleanup could not be verified.');
    } else if (asset.file.endsWith('.svg')) {
      if (!new TextDecoder().decode(bytes).trim().match(/^(?:<\?xml[^>]*>\s*)?<svg\b/)) throw new Error(`${asset.label} is not a readable SVG.`);
    } else if (asset.file.endsWith('.ai') && new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') {
      throw new Error(`${asset.label} is not the supplied Illustrator file.`);
    }
    zip.file(`${asset.group}/${asset.file}`, bytes);
    options.onProgress?.(index + 1, assets.length);
  }
  zip.file('manifest.json', JSON.stringify(assets.map(({ url: _url, preview: _preview, ...asset }) => asset), null, 2));
  zip.file('README.txt', 'San Juan Bowl selected asset handoff. Source artwork and proportions remain unchanged. Logo pieces are construction references, not permission to restyle logos. Fused artwork remains fused. Restricted standalone stock/artist originals, numbered certificate print PDFs, booth/redemption records and private files are excluded. Giveaway cards are VOID examples only; live files are not available on request. Varsity PSD packages come from the existing curated public designer handoff. Recent Canva pages are flattened cleaned exports, not layered masters. Set 5 native-detail and enlargement limits remain stated on each item. Native Illustrator originals remain distinct from SVG extracts. No print or campaign approval is implied.');
  return zip.generateAsync({ type: 'blob', compression: 'STORE' });
}
