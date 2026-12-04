import stiffArm from "@/assets/sjb-marketing-images/shutterstock-626425451.jpg.asset.json";
import front from "@/assets/sjb-marketing-images/shutterstock-626425613.jpg.asset.json";
import angled from "@/assets/sjb-marketing-images/shutterstock-626425616.jpg.asset.json";
import goldSmoke from "@/assets/sjb-marketing-images/shutterstock-2088424402.jpg.asset.json";
import ball from "@/assets/sjb-marketing-images/shutterstock-609512696.jpg.asset.json";
import blueGold from "@/assets/sjb-marketing-images/shutterstock-2728018009.jpg.asset.json";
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