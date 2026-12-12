import { SJB_TAILGATE_ENTRY_FINAL, SJB_TAILGATE_ENTRY_FINAL_PIECES } from "./sjb-tailgate-entry-final";
import { SJB_RECENT_CANVA_ADMIN_BACKDROPS } from "./sjb-recent-canva";
import { SJB_LANYARD_FILES } from "./sjb-lanyards";
import { SJB_RECENT_CANVA } from "./sjb-recent-canva";
import { SJB_WORKSTREAMS } from "./sjb-workstreams";
import coachWaves from "@/assets/sjb-bus-wrap-references/coach-wave-layouts.png.asset.json";
import coachBoard from "@/assets/sjb-bus-wrap-references/coach-wrap-concept-board.png.asset.json";
import coachTemplate from "@/assets/sjb-bus-wrap-references/coach-template-layout.png.asset.json";
import cityBoard from "@/assets/sjb-bus-wrap-references/city-bus-concept-board.png.asset.json";
import { SJB_FEATHER_FLAGS } from "./sjb-feather-flags";
import { SJB_BUS_WINDOW_SETS } from "./sjb-bus-windows";
import { SJB_TAILGATE_STAGE_FINAL, SJB_TAILGATE_STAGE_FINAL_PIECES } from "./sjb-tailgate-stage-final";

export interface SjbProductionVisual {
  label: string;
  image: string;
  source: string;
  sourceUrl?: string;
  download?: string;
  downloadLabel?: string;
  files?: readonly { label: string; url: string; download: string }[];
}

/** Supplied future studies only; never substitute these for the windows-only live brief. */
export const SJB_BUS_WRAP_REFERENCES: readonly SjbProductionVisual[] = [
  { label: "Coach · Wave layout studies", image: coachWaves.url, download: "san-juan-bowl-coach-wave-layouts-reference.png", downloadLabel: "Download reference PNG", source: "Supplied layout screenshot · 672 × 537 px · Future reference, not a print master" },
  { label: "Coach · Full-wrap concept board", image: coachBoard.url, download: "san-juan-bowl-coach-wrap-concept-reference.png", downloadLabel: "Download reference PNG", source: "Supplied concept board · 1672 × 941 px · Illustration, not an installation photo or approved production artwork" },
  { label: "Coach · Template layout study", image: coachTemplate.url, download: "san-juan-bowl-coach-template-reference.png", downloadLabel: "Download reference PNG", source: "Supplied layout screenshot · 1920 × 544 px · Template measurements are unverified, not vendor specifications" },
  { label: "City bus · Red-accent concept board", image: cityBoard.url, download: "san-juan-bowl-city-bus-concept-reference.png", downloadLabel: "Download reference PNG", source: "Supplied concept board · 1920 × 640 px · Illustration; alternate colours and restyled marks are not approved brand additions" },
];

/** Saved pixels only; absence must never turn a concept into a live-file preview. */
function canvaVisuals(ids: readonly string[]): SjbProductionVisual[] {
  return [...SJB_RECENT_CANVA, ...SJB_RECENT_CANVA_ADMIN_BACKDROPS].filter((design) => ids.includes(design.id)).flatMap((design) =>
    design.pages.filter((page) => page.image).map((page) => ({
      label: `${design.title} · ${page.label}`,
      image: page.image,
      source: `Saved Canva page · ${design.size} · Preview, not a print master`,
      sourceUrl: design.canvaUrl,
      download: page.download,
    })),
  );
}

const available: Record<string, SjbProductionVisual[]> = {
  "tailgate-dimensions": [
    { label: "Final Tailgate stage · Proof sheet · all pieces", image: SJB_TAILGATE_STAGE_FINAL.proof, source: `${SJB_TAILGATE_STAGE_FINAL.status} · all eight pieces at one common scale.`, files: [{ label: "All final print files · ZIP", url: SJB_TAILGATE_STAGE_FINAL.zip, download: SJB_TAILGATE_STAGE_FINAL.zipFile }, { label: "Print notes", url: SJB_TAILGATE_STAGE_FINAL.readme, download: SJB_TAILGATE_STAGE_FINAL.readmeFile }] },
    ...SJB_TAILGATE_STAGE_FINAL_PIECES.map(piece => ({ label: piece.label, image: piece.image, source: `Final print file · ${piece.wIn} × ${piece.hIn} in, ${piece.bleedIn} in bleed · ${piece.note}`, sourceUrl: piece.pdf, files: [{ label: "Print PDF · CMYK vector", url: piece.pdf, download: piece.file }] })),
    { label: "Final Tailgate entry areas · Proof sheet · all pieces", image: SJB_TAILGATE_ENTRY_FINAL.proof, source: `${SJB_TAILGATE_ENTRY_FINAL.status} · all five pieces at one common scale.`, files: [{ label: "All final print files · ZIP", url: SJB_TAILGATE_ENTRY_FINAL.zip, download: SJB_TAILGATE_ENTRY_FINAL.zipFile }, { label: "Print notes", url: SJB_TAILGATE_ENTRY_FINAL.readme, download: SJB_TAILGATE_ENTRY_FINAL.readmeFile }] },
    ...SJB_TAILGATE_ENTRY_FINAL_PIECES.map(piece => ({ label: piece.label, image: piece.image, source: `Final print file · ${piece.wIn} × ${piece.hIn} in, ${piece.bleedIn} in bleed · ${piece.note}`, sourceUrl: piece.pdf, files: [{ label: "Print PDF · CMYK vector", url: piece.pdf, download: piece.file }] })),
  ],
  "bus-wraps": [...SJB_BUS_WINDOW_SETS],
  "feather-flags": [...SJB_FEATHER_FLAGS],
  // Credentials: admin-only on the badges page (private storage); never listed here.
  "creator-zone": canvaVisuals(["DAHcnBwf_mM", "DAHcnGeNFN4"]),
  lanyards: SJB_LANYARD_FILES.preview ? [{
    label: "Five lanyard colourways · Supplied template", image: SJB_LANYARD_FILES.preview,
    source: "Vector preview from the supplied designer PDF; original files unchanged",
    ...(SJB_LANYARD_FILES.pdf ? { sourceUrl: SJB_LANYARD_FILES.pdf } : {}),
  }] : [],
};

export const SJB_PRODUCTION_VISUALS = SJB_WORKSTREAMS.map((work) => ({
  workstreamId: work.id,
  visuals: (work.previews ?? []).filter((preview) => preview.url).map((preview) =>
    available[work.id]?.find((visual) => visual.image === preview.url && visual.label === preview.label) ?? {
      label: preview.label, image: preview.url, source: "Supplied designer preview",
    },
  ),
  missing: work.previews?.length ? null : "Preview to follow",
}));

/** Physical print collateral only. Screens and Creator Zone remain in their workstreams. */
export const SJB_PRODUCTION_PRINT_MATERIALS = SJB_RECENT_CANVA.filter((design) =>
  ["DAHbYLnqkFo", "DAHcsOLENOk", "DAHctm9EcLg", "DAHcl41dccs"].includes(design.id),
).map((design) => ({
  id: design.id,
  title: design.title,
  size: design.size,
  canvaUrl: design.canvaUrl,
  visuals: canvaVisuals([design.id]),
}));