import { SJB_ILLUSTRATOR_PIECES } from './sjb-master-assets';
import { SJB_COMPONENTS } from './san-juan-logo-construction';
import { SJB_DEVELOPMENT_SETS } from './sjb-development-imagery';
import flags from '@/assets/sjb-feather-flags/three-flags.ai.asset.json';
import tailgate from '@/assets/sjb-event-signs-tailgate/tailgate-live-file.ai.asset.json';
import lanyards from '@/assets/sjb-lanyards/SJB_lanyard_template.ai.asset.json';
import lettering from '@/assets/sjb/curved-lettering.ai.asset.json';
import { cleanSjbSocialImage } from './sjb-clean-social-image';
import { hasAiLabel } from './strip-image-metadata';

export interface SjbSelectableAsset {
  id: string; label: string; file: string; url: string; group: string; source: string; note: string;
}
export const SJB_PUBLIC_MASTER_ASSET_LINK = 'https://transperfectelement.lovable.app/share/san-juan-bowl/assets';
export const SJB_SELECTABLE_ORIGINALS: readonly SjbSelectableAsset[] = [
  { id: 'original-flags', label: 'Feather flags · Three artboards', file: 'feather-flags.ai', url: flags.url, group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Unchanged native original; vendor checks remain separate.' },
  { id: 'original-tailgate', label: 'Tailgate · Original dark artwork', file: 'tailgate.ai', url: tailgate.url, group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Original dark source, not the newer white review adaptation.' },
  { id: 'original-lanyards', label: 'Lanyards · Original template', file: 'lanyards.ai', url: lanyards.url, group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Unchanged native source.' },
  { id: 'original-lettering', label: 'Bowl curved lettering · Original', file: 'curved-lettering.ai', url: lettering.url, group: 'Illustrator-originals', source: 'Chris · supplied Illustrator original', note: 'Preserve supplied lettering paths.' },
];
export const SJB_SELECTABLE_ASSETS: readonly SjbSelectableAsset[] = [
  ...SJB_SELECTABLE_ORIGINALS,
  ...SJB_ILLUSTRATOR_PIECES.map(p => ({ id: p.id, label: p.label, file: p.svg, url: p.url, group: 'Illustrator-extracts', source: p.source, note: p.note })),
  ...SJB_COMPONENTS.map(p => ({ id: `logo-${p.id}`, label: p.definition?.role ?? p.id, file: `${p.id}.svg`, url: p.url, group: 'Logo-reference', source: 'Supplied master · exact source shapes', note: p.definition?.rule ?? 'Reference only' })),
  ...SJB_DEVELOPMENT_SETS.flatMap(set => set.images.map(image => ({ id: `${set.id}/${image.file}`, label: image.label, file: image.file, url: image.url, group: `Social-${set.id}`, source: image.source, note: image.note }))),
];

/** Only registered public assets enter a custom pack; selection order cannot change filenames. */
export function selectedBowlAssets(ids: readonly string[]): SjbSelectableAsset[] {
  const selected = new Set(ids);
  return SJB_SELECTABLE_ASSETS.filter(asset => selected.has(asset.id));
}

export async function prepareBowlAssetZip(ids: readonly string[], options: {
  fetchFile?: (url: string) => Promise<Uint8Array>;
  onProgress?: (done: number, total: number) => void;
} = {}): Promise<Blob> {
  const assets = selectedBowlAssets(ids);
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
  zip.file('manifest.json', JSON.stringify(assets.map(({ url: _url, ...asset }) => asset), null, 2));
  zip.file('README.txt', 'San Juan Bowl selected asset handoff. Source artwork and proportions remain unchanged. Logo pieces are construction references, not permission to restyle logos. Fused artwork remains fused. Restricted standalone stock/artist originals, unstamped certificates and private records are excluded. Native Illustrator originals remain distinct from SVG extracts. No print or campaign approval is implied.');
  return zip.generateAsync({ type: 'blob', compression: 'STORE' });
}