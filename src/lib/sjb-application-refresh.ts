/** Checked template artwork; Canva-generated alternatives are not matching masters. */
import manifest from './sjb-application-refresh.json';
const assets = import.meta.glob<{ url: string }>('../assets/sjb-applications/v2/*.asset.json', { eager: true, import: 'default' });
const asset = (name: string) => {
  const value = assets[`../assets/sjb-applications/v2/${name}.asset.json`]?.url;
  if (!value) throw new Error(`Missing styled application asset: ${name}`);
  return value;
};
export const SJB_APPLICATION_REFRESH = manifest.map(t => ({
  ...t,
  previewUrl: asset(`sjb-application-${t.id}-v2.png`),
  styledSourceUrl: asset(t.source.replace('.pptx', '-checked.pptx')),
  proofUrl: asset(`sjb-application-${t.id}-v2.pdf`),
  status: 'Review · Not for release',
  canvaStatus: 'Matching Canva master pending',
}));
