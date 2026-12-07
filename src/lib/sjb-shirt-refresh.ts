import { SJB_EVENT } from "./san-juan-bowl";
import navyPair from "@/assets/sjb-shirt-refresh/matchup-pair-navy.jpg.asset.json";
import navyStudio from "@/assets/sjb-shirt-refresh/matchup-studio-navy.jpg.asset.json";
import navyArt from "@/assets/sjb-shirt-refresh/matchup-art-navy.png.asset.json";
import whitePair from "@/assets/sjb-shirt-refresh/matchup-pair-white.jpg.asset.json";
import whiteStudio from "@/assets/sjb-shirt-refresh/matchup-studio-white.jpg.asset.json";
import whiteArt from "@/assets/sjb-shirt-refresh/matchup-art-white.png.asset.json";
import charcoalPair from "@/assets/sjb-shirt-refresh/matchup-pair-charcoal.jpg.asset.json";
import charcoalStudio from "@/assets/sjb-shirt-refresh/matchup-studio-charcoal.jpg.asset.json";
import charcoalArt from "@/assets/sjb-shirt-refresh/matchup-art-charcoal.png.asset.json";
import jersey from "@/assets/sjb-shirt-refresh/jersey-no-conference-marks.jpg.asset.json";
import kids from "@/assets/sjb-shirt-refresh/fitted/distressed-kids-placement.jpg.asset.json";
import men from "@/assets/sjb-shirt-refresh/distressed-men-placement.jpg.asset.json";
import women from "@/assets/sjb-shirt-refresh/fitted/distressed-women-placement.jpg.asset.json";

export interface SjbMatchupShirtExample {
  id: string;
  label: string;
  pair: string;
  studio: string;
  artwork: string;
}

/** Review examples only; these never replace the designer's live Illustrator master. */
export const SJB_MATCHUP_SHIRT_EXAMPLES: readonly SjbMatchupShirtExample[] = [
  { id: "navy", label: "Navy", pair: navyPair.url, studio: navyStudio.url, artwork: navyArt.url },
  { id: "white", label: "White", pair: whitePair.url, studio: whiteStudio.url, artwork: whiteArt.url },
  { id: "charcoal", label: "Charcoal", pair: charcoalPair.url, studio: charcoalStudio.url, artwork: charcoalArt.url },
];

export const SJB_SHIRT_MATCHUP_ORDER = [SJB_EVENT.home, SJB_EVENT.away] as const;
export const SJB_SHIRT_REFRESH_DATE = "2026-12-07";

export const SJB_SHIRT_PICTURE_OVERRIDES: Readonly<Record<string, string>> = {
  "distressed-jersey-navy-gold": jersey.url,
  "distressed-kids-black": kids.url,
  "distressed-men-charcoal": men.url,
  "distressed-women-navy": women.url,
};

type Pointer = { url: string };
const placementPointers = import.meta.glob<Pointer>("../assets/sjb-shirt-refresh/placement-*.asset.json", { eager: true, import: "default" });
const fittedPointers = import.meta.glob<Pointer>("../assets/sjb-shirt-refresh/fitted/placement-*.asset.json", { eager: true, import: "default" });
const placementBySet = new Map([...Object.entries(placementPointers), ...Object.entries(fittedPointers)].map(([path, pointer]) => [
  (path.split("/").pop() ?? path).replace(/^placement-/, "").replace(/\.jpg\.asset\.json$/, ""), pointer.url,
]));

export function sjbCurrentShirtPicture(name: string, original: string): string {
  return SJB_SHIRT_PICTURE_OVERRIDES[name] ?? placementBySet.get(name) ?? original;
}