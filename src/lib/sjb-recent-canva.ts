import { canonicalBowlPointers } from './sjb-asset-canonical';
import { SJB_RETIRED_FEED_OPTION_PAGES } from "./sjb-retired-announcements";
// Recent San Juan Bowl Canva work (Dec 2026): social ads, print posters,
// flyers, napkins, backdrops and stadium screens. Pictures are page exports of
// the live Canva designs with AI-generation metadata stripped; edit in Canva.
const ptr = canonicalBowlPointers(import.meta.glob<{ url: string }>("../assets/sjb/recent/*.asset.json", { eager: true, import: "default" }));
const pic = (slug: string) => ptr[`../assets/sjb/recent/sjb-recent-${slug}.png.asset.json`]?.url ?? "";

export type SjbRecentArea = "social" | "print";

export interface SjbRecentCanvaDesign {
  id: string;
  area: SjbRecentArea;
  title: string;
  kind: string;
  size: string;
  canvaUrl: string;
  pages: { label: string; image: string; download: string }[];
}

function pages(slug: string, labels: string[]) {
  return labels.map((label, i) => ({ label, image: pic(`${slug}-${i + 1}`), download: `san-juan-bowl-${slug}-${i + 1}.png` }));
}

export const SJB_RECENT_CANVA_ORIGINALS: SjbRecentCanvaDesign[] = [
  { id: "DAHch0uZhy0", area: "social", title: "Feed ad options", kind: "Social ads", size: "1080 × 1080 px", canvaUrl: "https://www.canva.com/d/HIqhmqMOJ0W6-tW",
    pages: pages("social-options", ["Player · date", "Team vs team", "Buy tickets · vs", "Buy tickets · player", "Big VS", "Gold VS", "Buy tickets", "Player light · date", "Football · black & white"]) },
  { id: "DAHcrvCO2xU", area: "social", title: "El Gran Combo post", kind: "Social ads", size: "1080 × 1080 px", canvaUrl: "https://www.canva.com/design/DAHcrvCO2xU/edit",
    pages: pages("gran-combo", ["English", "Spanish"]) },
  { id: "DAHbYLnqkFo", area: "print", title: "Poster 18 × 24 in", kind: "Print posters", size: "18 × 24 in", canvaUrl: "https://www.canva.com/d/37mKceqzDSH9TVk",
    pages: pages("poster", ["Spanish · live on CBS", "English · tickets", "Spanish · tickets", "English · tickets (alt)", "Player · first-ever"]) },
  { id: "DAHcsOLENOk", area: "print", title: "Flyers 5 × 7 in", kind: "Print flyers", size: "5 × 7 in", canvaUrl: "https://www.canva.com/d/c8z-O7lhheTyYnx",
    pages: pages("flyer", ["Spanish", "Spanish · gold", "Spanish · light"]) },
  { id: "DAHctm9EcLg", area: "print", title: "4 × 6 tops", kind: "Print flyers", size: "4 × 6 in", canvaUrl: "https://www.canva.com/d/YBTerTnuvbWuugv",
    pages: pages("tops", ["Player · QR", "Player gold · QR", "Player light · QR"]) },
  { id: "DAHcl41dccs", area: "print", title: "Napkins", kind: "Event print", size: "Square", canvaUrl: "https://www.canva.com/d/ACSyH_t-uYcPiG3",
    pages: pages("napkins", ["Colour · presented by share.com", "One colour on navy"]) },
  { id: "DAHcnBwf_mM", area: "print", title: "Creator Zone backdrop — Gold player", kind: "Backdrops", size: "10 × 8 ft", canvaUrl: "https://www.canva.com/d/IMy73DSLqGVh8e6",
    pages: pages("backdrop-gold-player", ["Backdrop"]) },
  { id: "DAHcnGeNFN4", area: "print", title: "Creator Zone backdrop — Two players light", kind: "Backdrops", size: "10 × 8 ft", canvaUrl: "https://www.canva.com/d/7zQCJiNybPEj-Dk",
    pages: pages("backdrop-two-players", ["Backdrop"]) },
  { id: "DAHctQ9z8tY", area: "print", title: "Stadium large screen", kind: "Stadium screens", size: "3840 × 960 px", canvaUrl: "https://www.canva.com/d/Jwy-GKe62_LdX9D",
    pages: pages("large-screen", ["Large screen"]) },
  { id: "DAHctSDxolk", area: "print", title: "Stadium side strip", kind: "Stadium screens", size: "1920 × 70 px", canvaUrl: "https://www.canva.com/d/COB-TjQ9W5HxXs9",
    pages: pages("side-strip", ["Side strip"]) },
  { id: "DAHctmHxKwc", area: "print", title: "Date strip banners", kind: "Stadium screens", size: "1280 × 200 px", canvaUrl: "https://www.canva.com/d/5c667dvode8X5-_",
    pages: pages("date-strip", ["Game", "El Gran Combo pre-game"]) },
];

/** Active views omit retired feed options; originals stay archived above. */
/** Creator Zone backdrops are admin-only comps (private storage); use SJB_RECENT_CANVA_ADMIN_BACKDROPS. */
export const SJB_RECENT_CANVA_ADMIN_BACKDROPS = SJB_RECENT_CANVA_ORIGINALS.filter(d => d.kind === "Backdrops");
export const SJB_RECENT_CANVA: SjbRecentCanvaDesign[] = SJB_RECENT_CANVA_ORIGINALS.filter(d => d.kind !== "Backdrops").map(design =>
  design.id === "DAHch0uZhy0"
    ? { ...design, pages: design.pages.filter((_, index) => !SJB_RETIRED_FEED_OPTION_PAGES.some(page => page === index + 1)) }
    : design,
);
