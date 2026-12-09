import { canonicalBowlPointers } from './sjb-asset-canonical';
/** Supplied square originals plus transparent aspect-ratio adaptations of their border artwork. */
export interface SjbSocialFrame {
  id: string; name: string; nameEs: string; width: number; height: number;
  file: string; url: string; file2x: string; url2x: string; canvaUrl: string; madeBy: string; date: string;
  adapted?: boolean;
}
const dir = "/downloads/sjb-social-frames";
const pointers = canonicalBowlPointers(import.meta.glob<{ url: string }>('../assets/sjb-social-frames/*.asset.json', { eager: true, import: 'default' }));
const adaptationSizes = [
  ['portrait', 'Portrait · 4:5', 'Retrato · 4:5', 1080, 1350],
  ['tall', 'Tall · 3:4', 'Vertical · 3:4', 1080, 1440],
  ['story', 'Story · 9:16', 'Historia · 9:16', 1080, 1920],
  ['landscape', 'Landscape · 16:9', 'Horizontal · 16:9', 1920, 1080],
  ['link', 'Link · 1.91:1', 'Enlace · 1.91:1', 1200, 628],
] as const;
export const SJB_SOCIAL_FRAMES: readonly SjbSocialFrame[] = [
  { id: "white-square", name: "White frame · Square", nameEs: "Marco blanco · Cuadrado", width: 1080, height: 1080,
    file: "SJB-Frame-White-1080x1080.png", url: `${dir}/SJB-Frame-White-1080x1080.png`,
    file2x: "SJB-Frame-White-1080x1080@2x.png", url2x: `${dir}/SJB-Frame-White-1080x1080@2x.png`,
    canvaUrl: "https://www.canva.com/d/y9p6u5ZR2HKZYtr", madeBy: "TransPerfect", date: "2026-12-06" },
  ...adaptationSizes.map(([id, name, nameEs, width, height]) => {
    const basename = `white-frame-${width}x${height}`;
    const url = pointers[`../assets/sjb-social-frames/${basename}.png.asset.json`]?.url;
    const url2x = pointers[`../assets/sjb-social-frames/${basename}-2x.png.asset.json`]?.url;
    if (!url || !url2x) throw new Error(`Missing frame overlay: ${width}×${height}`);
    return { id: `white-${id}`, name: `White frame · ${name}`, nameEs: `Marco blanco · ${nameEs}`, width, height,
      file: `SJB-Frame-White-${width}x${height}.png`, url,
      file2x: `SJB-Frame-White-${width}x${height}@2x.png`, url2x,
      canvaUrl: 'https://www.canva.com/d/y9p6u5ZR2HKZYtr', madeBy: 'Adapted from TransPerfect’s supplied frame', date: '2026-12-08', adapted: true };
  }),
];
