import { canonicalBowlPointers } from './sjb-asset-canonical';
/** Source-labelled imagery snapshots; existing campaign registries remain authoritative. */
import records from './sjb-development-imagery.json';
import { SJB_SOCIAL_STUDIO_COLLECTIONS } from './sjb-social-studio';
import { SJB_SOCIAL_FRAMES } from './sjb-social-frames';
import { SJB_RECREATED_FRAMES } from './sjb-recreated-frames';
import { SJB_EVENT } from './san-juan-bowl';
import { sjbDevelopmentArtworkRetired } from './sjb-retired-announcements';

const pointers = canonicalBowlPointers(import.meta.glob<{ url: string }>('../assets/sjb-development-imagery/*.asset.json', { eager: true, import: 'default' }));
const assetUrl = (file: string) => pointers[`../assets/sjb-development-imagery/${file}.asset.json`]?.url ?? '';

export interface SjbDevelopmentImage {
  label: string; file: string; url: string; preview: string;
  width: number | null; height: number | null; source: string; note: string;
}
export interface SjbDevelopmentSet {
  id: string; title: string; note: string; images: SjbDevelopmentImage[]; zip: string;
}
function extracted(id: string, title: string, note: string): SjbDevelopmentSet {
  const zip = id === 'varsity-cream' ? assetUrl('varsity-cream-active-imagery.zip') : assetUrl(`${id}-imagery.zip`);
  return { id, title, note, zip, images: records.filter(r => r.setId === id && !sjbDevelopmentArtworkRetired(r.file)).map(r => ({
    ...r, url: assetUrl(r.file), preview: assetUrl(r.file.replace('.png', '-preview.png')),
  })) };
}
const sharedNote = 'Extracted Canva master imagery. Fused artwork remains one image; additional banner-specific layers are not certified complete. Obsolete conference marks excluded.';
export const SJB_DEVELOPMENT_SETS: readonly SjbDevelopmentSet[] = [
  { id: 'recreated-frames', title: 'Frame overlays · Recreated vectors', note: 'Frame-only Canva vector extracts and review size adaptations. Light and Dark in Racing stripes and Clean keyline; no campaign content. Earlier supplied frames remain separate.', zip: '', images: SJB_RECREATED_FRAMES.flatMap(f => [
    { label: f.name, file: `${f.file}.png`, url: f.url, preview: f.url, width: f.width, height: f.height, source: 'Canva frame vectors · Page 1', note: 'Transparent frame-only review variation' },
    { label: `${f.name} · @2x`, file: `${f.file}-2x.png`, url: f.url2x, preview: f.url, width: f.width*2, height: f.height*2, source: 'Rendered from extracted vectors', note: 'Transparent doubled vector render' },
    { label: `${f.name} · SVG`, file: `${f.file}.svg`, url: f.svg, preview: f.url, width: f.width, height: f.height, source: 'Canva frame vectors · Page 1', note: 'Vector frame-only review variation' },
  ]) },
  extracted('varsity-cream', 'Varsity Print · Cream', '80 image layers from the nine active supplied PSD formats. Backgrounds, halftone, palms, texture, logo, footer, partners and frames; example text/date layers and the withdrawn square placeholder are omitted.'),
  extracted('varsity-white', 'Varsity Print · White', 'Eight embedded images from the White Canva master; other formats retain their original Canva sources. Not ten newly extracted White PSDs.'),
  ...SJB_SOCIAL_STUDIO_COLLECTIONS.map(c => extracted(c.id, c.name, sharedNote)),
  extracted('feed', 'New social ads · Feed options', 'Active source pages 1, 7, 8 and 9 only. Retired announcement pages, old team/conference marks and restricted standalone stock originals excluded.'),
  extracted('email', 'Email banners · Current set', 'Reusable images from the twelve-page Canva email master. Restricted standalone stock photos and obsolete conference marks excluded; backgrounds may retain fused details.'),
  { id: 'frames', title: 'Frame overlays', note: 'Six social aspect ratios, each with standard and doubled PNGs. Square originals remain unchanged; other ratios adapt the supplied border without stretching lettering or corner artwork. Doubled exports do not create new source detail.', zip: '', images: SJB_SOCIAL_FRAMES.flatMap(f => [
    { label: f.name, file: f.file, url: f.url, preview: f.url, width: f.width, height: f.height, source: f.adapted ? 'Aspect-ratio adaptation · TransPerfect’s supplied frame' : 'TransPerfect · supplied PNG', note: 'Transparent frame overlay' },
    { label: `${f.name} · @2x`, file: f.file2x, url: f.url2x, preview: f.url, width: f.width * 2, height: f.height * 2, source: f.adapted ? 'Aspect-ratio adaptation · TransPerfect’s supplied frame' : 'TransPerfect · supplied PNG', note: f.adapted ? 'Doubled PNG adaptation; source-detail limits remain' : 'Supplied @2x export' },
  ]) },
  { id: 'matchup', title: `Team reveal · ${SJB_EVENT.home.name} vs. ${SJB_EVENT.away.name}`, note: 'Current supplied team marks only, home left. No separate full-reveal imagery source has been supplied; school approval is not implied.', zip: '', images: [SJB_EVENT.home, SJB_EVENT.away].map(team => ({ label: team.name, file: team.logo.filename, url: team.logo.url, preview: team.logo.url, width: null, height: null, source: 'TransPerfect · supplied team logo', note: 'Use supplied pixels unchanged; observe school brand restrictions.' })) },
];