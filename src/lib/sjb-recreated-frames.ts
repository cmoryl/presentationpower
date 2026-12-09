import { canonicalBowlPointers } from './sjb-asset-canonical';
import manifest from './sjb-recreated-frames.json';
import darkManifest from './sjb-dark-frames.json';
const pointers = canonicalBowlPointers(import.meta.glob<{ url: string }>('../assets/sjb-social-frames/*.asset.json', { eager: true, import: 'default' }));
export const SJB_RECREATED_FRAME_SOURCE = 'https://www.canva.com/design/DAHdKF6WVyg/edit';
function asset(file: string) {
  const pointer = pointers[`../assets/sjb-social-frames/${file}.asset.json`];
  if (!pointer) throw new Error(`Missing recreated frame: ${file}`);
  return pointer.url;
}
export const SJB_RECREATED_FRAMES = [...manifest.map(frame => ({ ...frame, tone: 'light' as const })), ...darkManifest.map(frame => ({ ...frame, tone: 'dark' as const }))].map(frame => ({
  ...frame,
  name: `${frame.tone === 'dark' ? 'Dark' : 'Light'} · ${frame.style === 'full' ? 'Racing stripes' : 'Clean keyline'} · ${frame.width}×${frame.height}`,
  url: asset(`${frame.file}.png`),
  url2x: asset(`${frame.file}-2x.png`),
  svg: asset(`${frame.file}.svg`),
}));