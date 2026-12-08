import { SJB_ILLUSTRATOR_PIECES } from './sjb-master-assets';
import { SJB_COMPONENTS } from './san-juan-logo-construction';
import { SJB_DEVELOPMENT_SETS } from './sjb-development-imagery';
import { SJB_RECENT_CANVA } from './sjb-recent-canva';
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork } from './sjb-selected-billboards';
import { SJB_EMAIL_BANNERS } from './sjb-email-banners';
import { SJB_SET5_ASSETS, type SjbSet5Asset } from './sjb-set5-assets';
import { availableSet5Assets } from './sjb-set5-availability';
import { SJB_VARSITY_ALL_PSD, SJB_VARSITY_ALL_PSD_URL, SJB_VARSITY_TEMPLATES } from './sjb-social-varsity';
import { SJB_WORKSTREAMS } from './sjb-workstreams';
import flags from '@/assets/sjb-feather-flags/three-flags.ai.asset.json';
import tailgate from '@/assets/sjb-event-signs-tailgate/tailgate-live-file.ai.asset.json';
import lanyards from '@/assets/sjb-lanyards/SJB_lanyard_template.ai.asset.json';
import lettering from '@/assets/sjb/curved-lettering.ai.asset.json';
import { cleanSjbSocialImage } from './sjb-clean-social-image';
import { hasAiLabel } from './strip-image-metadata';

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
  { id: 'original-flags', label: 'Feather flags · Three artboards', file: 'feather-flags.ai', url: flags.url, preview: piecePreview('flags-artboard-1-v2'), group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Unchanged native original; vendor checks remain separate.' },
  { id: 'original-tailgate', label: 'Tailgate · Original dark artwork', file: 'tailgate.ai', url: tailgate.url, preview: piecePreview('tailgate-artboard-1-v2'), group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Original dark source, not the newer white review adaptation.' },
  { id: 'original-lanyards', label: 'Lanyards · Original template', file: 'lanyards.ai', url: lanyards.url, preview: piecePreview('lanyards-artboard-1-v2'), group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Unchanged native source.' },
  { id: 'original-lettering', label: 'Bowl curved lettering · Original', file: 'curved-lettering.ai', url: lettering.url, preview: piecePreview('lettering-artboard-1-v2'), group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Preserve supplied lettering paths.' },
];

const gift = SJB_WORKSTREAMS.find(work => work.id === 'gift-certificate');
function giftPreview(url: string) {
  const value = /-(?:EN|ES)-(?:50|25)-/.test(url) ? url.match(/-(?:EN|ES)-(50|25)-/)?.[1] : undefined;
  const spanish = /-ES(?:-|$)/.test(url);
  return gift?.previews?.find(preview => {
    const previewValue = preview.label.match(/^\$(50|25)\b/)?.[1];
    return previewValue === value && preview.label.includes(spanish ? 'Español' : 'English');
  })?.url ?? '';
}
const GIFT_SOURCE_ASSETS: readonly SjbSelectableAsset[] = (gift?.links ?? [])
  .filter(link => link.url.endsWith('.svg'))
  .map(link => ({
    id: `gift-source-${link.url.split('/').pop() ?? link.label}`,
    label: link.label.replace('SVG por capas · Español', 'Layered SVG · Español'),
    file: link.url.split('/').pop() ?? 'gift-certificate-source.svg',
    url: link.url,
    preview: giftPreview(link.url),
    group: 'Marketing-gift-sources',
    source: 'Chris-approved giveaway design · existing curated public source handoff',
    note: 'Editable, unstamped layered SVG. Numbered print PDFs, booth records and redemption logs are not included; confirm wording, serial controls and print release before use.',
  }));

const VARSITY_SOURCE_ASSETS: readonly SjbSelectableAsset[] = [
  {
    id: 'varsity-source-complete', label: 'Varsity Print · All ten layered PSD masters', file: SJB_VARSITY_ALL_PSD,
    url: SJB_VARSITY_ALL_PSD_URL, preview: SJB_VARSITY_TEMPLATES[0]?.url ?? '', group: 'Marketing-varsity-sources',
    source: 'Chris · supplied layered Photoshop sources', note: 'Complete Cream set. Example copy must be replaced; White uses its public Canva masters and has no supplied PSD set.',
  },
  ...SJB_VARSITY_TEMPLATES.map(template => ({
    id: `varsity-source-${template.psd}`, label: `Varsity Print · ${template.name} · Layered PSD`,
    file: template.psd, url: template.psdUrl, preview: template.url, group: 'Marketing-varsity-sources',
    source: `Chris · supplied layered Photoshop source · ${template.width} × ${template.height} px`,
    note: 'Cream template ZIP with an unchanged layered PSD. Replace example copy before use; frame, date lockup and partner footer remain fixed.',
  })),
];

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

/** Everything except availability-dependent Set 5 artwork. */
export const SJB_SELECTABLE_CORE_ASSETS: readonly SjbSelectableAsset[] = [
  ...SJB_SELECTABLE_ORIGINALS,
  ...GIFT_SOURCE_ASSETS,
  ...VARSITY_SOURCE_ASSETS,
  ...SJB_ILLUSTRATOR_PIECES.map(piece => ({ id: piece.id, label: piece.label, file: piece.svg, url: piece.url, preview: piece.image, group: 'Illustrator-extracts', source: piece.source, note: piece.note })),
  ...SJB_COMPONENTS.map(piece => ({ id: `logo-${piece.id}`, label: piece.definition?.role ?? piece.id, file: `${piece.id}.svg`, url: piece.url, preview: piece.url, group: 'Logo-reference', source: 'Supplied master · exact source shapes', note: piece.definition?.rule ?? 'Reference only' })),
  ...SJB_DEVELOPMENT_SETS.flatMap(set => set.images.map(image => ({ id: `${set.id}/${image.file}`, label: image.label, file: image.file, url: image.url, preview: image.preview, group: `Social-${set.id}`, source: image.source, note: image.note }))),
  ...RECENT_MARKETING_ASSETS,
  ...SELECTED_BILLBOARD_ASSETS,
  ...EMAIL_BANNER_ASSETS,
];

/** Public master catalogue with persisted Set 5 deletions applied before display or ZIP selection. */
export function sjbMasterAssets(removedSet5: readonly string[] = []): readonly SjbSelectableAsset[] {
  return [...SJB_SELECTABLE_CORE_ASSETS, ...set5SelectableAssets(removedSet5)];
}

export const SJB_SELECTABLE_ASSETS: readonly SjbSelectableAsset[] = sjbMasterAssets();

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
  zip.file('README.txt', 'San Juan Bowl selected asset handoff. Source artwork and proportions remain unchanged. Logo pieces are construction references, not permission to restyle logos. Fused artwork remains fused. Restricted standalone stock/artist originals, numbered certificate print PDFs, booth/redemption records and private files are excluded. Editable giveaway SVGs and Varsity PSD packages come from the existing curated public designer handoff. Recent Canva pages are flattened cleaned exports, not layered masters. Set 5 native-detail and enlargement limits remain stated on each item. Native Illustrator originals remain distinct from SVG extracts. No print or campaign approval is implied.');
  return zip.generateAsync({ type: 'blob', compression: 'STORE' });
}
