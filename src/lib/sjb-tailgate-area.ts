import { SJB_TAILGATE_LIVE_LAYOUTS } from "./sjb-tailgate-live-layouts";
import { SJB_WORKSTREAMS } from "./sjb-workstreams";

export const SJB_TAILGATE_PATH = "/events/san-juan-bowl/tailgate" as const;
export const SJB_TAILGATE_SECTIONS = [
  // Final print files lead; the earlier concept boards follow the current pieces.
  { id: "stage", title: "Stage", icon: "stadium", status: "Current", sentence: "Final print files: four strips, two team pennants, the lower front and the top badge." },
  { id: "entrance-portal", title: "Stadium entrance portal", icon: "stadium", status: "Current", sentence: "Final print files: the 40 ft × 4 ft ENTRADA portal in two versions, with the supplied location reference." },
  { id: "barriers", title: "Lightweight barriers", icon: "billboards", status: "Current", sentence: "Final print file: the 7 ft 6 in × 3 ft barricade cover." },
  { id: "photo-wall", title: "Entry photo wall", icon: "billboards", status: "Current", sentence: "Final print file: the 20 ft × 12 ft photo-op wall." },
  { id: "vip-entrance", title: "VIP entrance", icon: "stadium", status: "Current", sentence: "Final print file: the 16 ft × 3 ft VIP entrance header, with the supplied dimensions." },
  { id: "signs", title: "Tailgate signs", icon: "billboards", status: "Current", sentence: "Football wayfinding signs and registration table faces and cubes." },
  { id: "merch-mercado", title: "Merch Mercado · Price lists & price tags", icon: "production", status: "Current", sentence: "Bilingual price lists, 30 item price tags, the live Canva file and the price table in USD." },
  { id: "concept", title: "Concept renderings", icon: "stadium", status: "In progress", sentence: "TransPerfect's live concept boards showing the VIP entrance, entrance portal, photo wall and stage in place." },
  { id: "el-gran-combo", title: "El Gran Combo performance", icon: "social", status: "Waiting", sentence: "Official artist originals, usage rules, approval contacts and existing Canva designs stay together." },
  { id: "live-files", title: "Live files and dimensions", icon: "production", status: "Current", sentence: "Unchanged designer sources and supplied measurements remain separate from print approval." },
  { id: "open-items", title: "Open items", icon: "production", status: "Waiting", sentence: "Outstanding designer decisions and vendor specifications from the production register." },
] as const;

export const SJB_TAILGATE_AREA_TOOLS = [
  ["Concepts", "concept"], ["Stage", "stage"], ["Entrance portal", "entrance-portal"], ["Barriers", "barriers"],
  ["Photo wall", "photo-wall"], ["Signs", "signs"], ["Merch Mercado prices", "merch-mercado"], ["El Gran Combo", "el-gran-combo"], ["Live files", "live-files"],
] as const;

export function tailgateAreaPiece(id: string) { return SJB_TAILGATE_LIVE_LAYOUTS.find(piece => piece.id === id); }
export function tailgateOpenItems() { return SJB_WORKSTREAMS.find(work => work.id === "tailgate-dimensions")?.open ?? []; }