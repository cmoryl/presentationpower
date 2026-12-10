import cover from '@/assets/sjb-app/cover-dec10.png.asset.json';
import splash from '@/assets/sjb-app/splash-dec10.png.asset.json';
import { SJB_APP_SPECS, validSjbAppOutput } from './sjb-app-specs';

const sources = [
  { id: 'cover-photo', asset: cover, designId: 'DAHdQYKN8K8', canvaUrl: 'https://www.canva.com/d/UrUga4Czlbc4932', file: 'sjb-app-cover-navy-en-800x512.png' },
  { id: 'splash-screen', asset: splash, designId: 'DAHdQSjHd54', canvaUrl: 'https://www.canva.com/d/A5WO8VwvEHWac7k', file: 'sjb-app-splash-navy-en-430x932.png' },
] as const;

export const SJB_APP_CANVA_SAVED = true;
export const SJB_APP_UPDATED = '2026-12-10';
export const SJB_APP_BACKGROUNDS = SJB_APP_SPECS.map(spec => {
  const source = sources.find(item => item.id === spec.id);
  if (!source || !validSjbAppOutput(spec.id, { width: spec.width, height: spec.height, format: 'png', bytes: source.asset.size })) throw new Error(`Invalid app output: ${spec.id}`);
  return { ...spec, ...source, image: source.asset.url, bytes: source.asset.size, format: 'png' as const };
});