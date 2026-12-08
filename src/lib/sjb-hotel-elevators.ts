import sizes from "./sjb-hotel-elevators.json";

const assets = import.meta.glob<{ url: string }>("../assets/sjb-hotel-elevators/*.asset.json", { eager: true, import: "default" });

function fileUrl(id: string, extension: string): string {
  const pointer = assets[`../assets/sjb-hotel-elevators/${id}-review.${extension}.asset.json`];
  if (!pointer) throw new Error(`Missing hotel elevator review: ${id}.${extension}`);
  return pointer.url;
}

/** Supplied panel sizes, not inferred door leaves, bleed or release approval. */
export const SJB_HOTEL_ELEVATORS = sizes.map((panel) => ({
  ...panel,
  hotel: "Sonesta",
  file: `${panel.id}-review`,
  png: fileUrl(panel.id, "png"),
  pdf: fileUrl(panel.id, "pdf"),
  svg: fileUrl(panel.id, "svg"),
}));