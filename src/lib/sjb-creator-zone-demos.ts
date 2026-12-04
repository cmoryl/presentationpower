import catchAsset from "@/assets/sjb-creator-zone/catch.png.asset.json";
import measureAsset from "@/assets/sjb-creator-zone/measure.png.asset.json";
import goodAsset from "@/assets/sjb-creator-zone/good.png.asset.json";
import playerAsset from "@/assets/sjb-creator-zone/player.png.asset.json";
import wepaAsset from "@/assets/sjb-creator-zone/wepa.png.asset.json";
import lineupAsset from "@/assets/sjb-creator-zone/lineup.png.asset.json";
import stadiumAsset from "@/assets/sjb-creator-zone/stadium.png.asset.json";
import gold1 from "@/assets/sjb-creator-zone/gold-1.png.asset.json";
import gold2 from "@/assets/sjb-creator-zone/gold-2.png.asset.json";
import gold3 from "@/assets/sjb-creator-zone/gold-3.png.asset.json";
import gold4 from "@/assets/sjb-creator-zone/gold-4.png.asset.json";
import type { SjbProductionVisual } from "./sjb-production-visuals";

export interface SjbCreatorZoneDemoGroup {
  id: string;
  title: string;
  visuals: SjbProductionVisual[];
}

function demo(label: string, image: string, designId: string, page = 1): SjbProductionVisual {
  return {
    label, image,
    source: "Demo reference · Existing Canva artwork · 2000 × 800 px snapshot · Not an installation photo or approved print master",
    sourceUrl: `https://www.canva.com/design/${designId}/edit`,
    download: `san-juan-bowl-creator-zone-${designId}-page-${page}.png`,
  };
}

export const SJB_CREATOR_ZONE_DEMOS: readonly SjbCreatorZoneDemoGroup[] = [
  { id: "interactive", title: "Interactive wall demos", visuals: [
    demo("Make the Catch", catchAsset.url, "DAHcnLd-JU0"),
    demo("Measure Up", measureAsset.url, "DAHcnNLUZ9I"),
    demo("It's Good", goodAsset.url, "DAHcnA2RMu4"),
    demo("Player of the Game", playerAsset.url, "DAHcnE3PA48"),
    demo("Wepa Bubble", wepaAsset.url, "DAHcnHglirU"),
    demo("Join the Lineup", lineupAsset.url, "DAHcnPfLwK4"),
  ] },
  { id: "backdrops", title: "Backdrop and scene references", visuals: [
    demo("Stadium backdrop · Go Live / Go Long", stadiumAsset.url, "DAHcnMQiZLM"),
    demo("Gold Player First-Ever · Artwork", gold1.url, "DAHcnI4Vu9c"),
    demo("Gold Player First-Ever · Player plate", gold2.url, "DAHcnI4Vu9c", 2),
    demo("Gold Player First-Ever · Stadium plate", gold3.url, "DAHcnI4Vu9c", 3),
    demo("Gold Player First-Ever · Stadium light plate", gold4.url, "DAHcnI4Vu9c", 4),
  ] },
];