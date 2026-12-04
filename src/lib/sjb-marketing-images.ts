import stiffArm from "@/assets/sjb-marketing-images/shutterstock-626425451.jpg.asset.json";
import front from "@/assets/sjb-marketing-images/shutterstock-626425613.jpg.asset.json";
import angled from "@/assets/sjb-marketing-images/shutterstock-626425616.jpg.asset.json";
import goldSmoke from "@/assets/sjb-marketing-images/shutterstock-2088424402.jpg.asset.json";
import ball from "@/assets/sjb-marketing-images/shutterstock-609512696.jpg.asset.json";
import blueGold from "@/assets/sjb-marketing-images/shutterstock-2728018009.jpg.asset.json";
import stadiumOriginal from "@/assets/sjb-marketing-images/stadium-original.png.asset.json";
import stadiumPrint from "@/assets/sjb-marketing-images/stadium-300dpi.png.asset.json";
import type { SjbProductionVisual } from "./sjb-production-visuals";

export interface SjbMarketingImage extends SjbProductionVisual {
  stockId: string;
  width: number;
  height: number;
  licensing: "user-confirmed";
  tier: 3;
}

/** Supplied stock originals; marketing-use licence confirmed by the user, not campaign approval. */
export const SJB_MARKETING_IMAGES: readonly SjbMarketingImage[] = [
  { stockId: "626425451", label: "Gold player · Stiff-arm portrait", image: stiffArm.url, width: 1280, height: 1920 },
  { stockId: "626425613", label: "Gold player · Front-facing football pose", image: front.url, width: 1920, height: 1280 },
  { stockId: "626425616", label: "Gold player · Angled football pose", image: angled.url, width: 1920, height: 1280 },
  { stockId: "2088424402", label: "Gold player · Gold-smoke backdrop", image: goldSmoke.url, width: 1920, height: 861 },
  { stockId: "609512696", label: "Gold player · Floating football", image: ball.url, width: 1920, height: 1280 },
  { stockId: "2728018009", label: "Gold player · Blue-and-gold smoke", image: blueGold.url, width: 1920, height: 1094 },
].map((image) => ({
  ...image,
  licensing: "user-confirmed" as const,
  tier: 3 as const,
  download: `shutterstock_${image.stockId}.jpg`,
  source: `Shutterstock ${image.stockId} · ${image.width} × ${image.height} px · Supplied original · Marketing licence confirmed by user`,
}));

/** Separate supplied campaign background; DPI tagging does not create additional detail. */
export const SJB_MARKETING_STADIUM = {
  label: "Stadium · Reusable campaign background",
  image: stadiumPrint.url,
  download: "Stadium_300dpi.png",
  original: stadiumOriginal.url,
  originalDownload: "Stadium_original.webp",
  width: 1440,
  height: 1920,
  dpi: 300,
  printWidthInches: 4.8,
  printHeightInches: 6.4,
  tier: 3,
  source: "Supplied stadium artwork · 1440 × 1920 px · 300 DPI PNG · 4.8 × 6.4 in at 300 DPI · Pixels unchanged; not verified venue photography",
} as const satisfies SjbProductionVisual & {
  original: string; originalDownload: string; width: number; height: number;
  dpi: number; printWidthInches: number; printHeightInches: number; tier: 3;
};