import { SJB_CREDENTIAL_BADGES, SJB_CREDENTIAL_CANVA_URL } from "./sjb-credential-badges";
import { SJB_LANYARD_FILES } from "./sjb-lanyards";
import { SJB_RECENT_CANVA } from "./sjb-recent-canva";
import { SJB_WORKSTREAMS } from "./sjb-workstreams";

export interface SjbProductionVisual {
  label: string;
  image: string;
  source: string;
  sourceUrl?: string;
  download?: string;
}

/** Saved pixels only; absence must never turn a concept into a live-file preview. */
function canvaVisuals(ids: readonly string[]): SjbProductionVisual[] {
  return SJB_RECENT_CANVA.filter((design) => ids.includes(design.id)).flatMap((design) =>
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
  credentials: SJB_CREDENTIAL_BADGES.map((badge) => ({
    label: badge.label, image: badge.image, download: badge.download,
    source: "Saved credential artwork · December 4 export", sourceUrl: SJB_CREDENTIAL_CANVA_URL,
  })),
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
    available[work.id]?.find((visual) => visual.image === preview.url) ?? {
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