import illustrator from "@/assets/sjb-feather-flags/three-flags.ai.asset.json";
import pdf1 from "@/assets/sjb-feather-flags/flag-1.pdf.asset.json";
import pdf2 from "@/assets/sjb-feather-flags/flag-2.pdf.asset.json";
import pdf3 from "@/assets/sjb-feather-flags/flag-3.pdf.asset.json";
import preview1 from "@/assets/sjb-feather-flags/flag-1.png.asset.json";
import preview2 from "@/assets/sjb-feather-flags/flag-2.png.asset.json";
import preview3 from "@/assets/sjb-feather-flags/flag-3.png.asset.json";
import type { SjbProductionVisual } from "./sjb-production-visuals";

export interface SjbFeatherFlag extends SjbProductionVisual {
  id: string;
  pdf: string;
  widthInches: number;
  heightInches: number;
}

/** Supplied December 4 originals; measured PDF page sizes are not vendor die-line approval. */
export const SJB_FEATHER_FLAGS: readonly SjbFeatherFlag[] = [
  { id: "flag-1", label: "Flag 1 · Gold header and full badge", image: preview1.url, pdf: pdf1.url },
  { id: "flag-2", label: "Flag 2 · White header and wave lettering", image: preview2.url, pdf: pdf2.url },
  { id: "flag-3", label: "Flag 3 · Navy header and wave lettering", image: preview3.url, pdf: pdf3.url },
].map((flag) => ({
  ...flag, widthInches: 24.5, heightInches: 105.5,
  sourceUrl: flag.pdf, download: `san-juan-bowl-${flag.id}-preview.png`,
  source: "Supplied designer PDF · December 4 update · 24.5 × 105.5 in page · Raster preview, not a print master",
}));

export const SJB_FEATHER_FLAG_ILLUSTRATOR = { url: illustrator.url, filename: "3_flags.ai", artboards: 3 } as const;