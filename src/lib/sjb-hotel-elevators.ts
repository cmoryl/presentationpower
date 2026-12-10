import { canonicalBowlPointers } from './sjb-asset-canonical';
import sizes from "./sjb-hotel-elevators.json";
import guides from "./sjb-hotel-elevator-guides.json";

const assets = canonicalBowlPointers(import.meta.glob<{ url: string }>("../assets/sjb-hotel-elevators/*.asset.json", { eager: true, import: "default" }));

function fileUrl(id: string, extension: string, suffix = "review"): string {
  const pointer = assets[`../assets/sjb-hotel-elevators/${id}-${suffix}.${extension}.asset.json`];
  if (!pointer) throw new Error(`Missing hotel elevator review: ${id}.${extension}`);
  return pointer.url;
}

/** Supplied panel sizes, not inferred door leaves, bleed or release approval. */
export const SJB_HOTEL_ELEVATORS = sizes.map((panel) => ({
  ...panel,
  hotel: "Sonesta",
  /** Final print files supplied December 10; earlier review PDF/PNG stay under `review`. */
  file: `${panel.id}-final`,
  png: fileUrl(panel.id, "png", "final"),
  pdf: fileUrl(panel.id, "pdf", "final"),
  review: { png: fileUrl(panel.id, "png"), pdf: fileUrl(panel.id, "pdf") },
  svg: fileUrl(panel.id, "svg"),
  guides: {
    file: `${panel.id}-${guides.suffix}`,
    safeInsetIn: guides.safeInsetIn,
    divisionIn: panel.wIn / 2,
    png: fileUrl(panel.id, "png", guides.suffix),
    pdf: fileUrl(panel.id, "pdf", guides.suffix),
    svg: fileUrl(panel.id, "svg", guides.suffix),
  },
}));