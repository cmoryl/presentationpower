import { SJB_TAILGATE_LIVE_LAYOUTS } from "./sjb-tailgate-live-layouts";
import { SJB_WORKSTREAMS } from "./sjb-workstreams";

export const SJB_TAILGATE_PATH = "/events/san-juan-bowl/tailgate" as const;
export const SJB_TAILGATE_SECTIONS = [
  { id: "concept", title: "Concept renderings", icon: "stadium", status: "In progress", sentence: "TransPerfect's live concept boards showing the VIP entrance, entrance portal, photo wall and stage in place." },
  { id: "stage", title: "Stage", icon: "stadium", status: "Current", sentence: "Final print files: four strips, two team pennants, the lower front and the top badge." },
  { id: "entrance-portal", title: "Stadium entrance portal", icon: "stadium", status: "In progress", sentence: "Current WELCOME burst artwork and location board from the supplied Rotulación master; earlier designs remain separate references.", pieceId: "tailgate-live-stadium-header" },
  { id: "barriers", title: "Lightweight barriers", icon: "billboards", status: "Current", sentence: "The existing barrier artwork remains unchanged at its supplied dimensions.", pieceId: "tailgate-live-barrier" },
  { id: "photo-wall", title: "Entry photo wall", icon: "billboards", status: "In progress", sentence: "Current burst artwork from the supplied Rotulación master; earlier texture and structural studies remain separate references.", pieceId: "tailgate-live-photo-wall" },
  { id: "vip-entrance", title: "VIP entrance", icon: "stadium", status: "In progress", sentence: "New flat header review and supplied dimensions; retired arches and arrows remain archived." },
  { id: "signs", title: "Tailgate signs", icon: "billboards", status: "Current", sentence: "The supplied banner, separate white review and existing wayfinding and table-wrap files retain their own approval limits." },
  { id: "merch-mercado", title: "Merch Mercado · Price lists & price tags", icon: "production", status: "Current", sentence: "Bilingual price lists, 30 item price tags, the live Canva file and the price table in USD." },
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