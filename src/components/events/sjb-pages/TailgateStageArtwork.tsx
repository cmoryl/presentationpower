import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_TAILGATE_STAGE_GROUPS, SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_PIECES, SJB_TAILGATE_STAGE_PROVENANCE } from "@/lib/sjb-tailgate-stage";
import { SJB_TAILGATE_LIVE_LAYOUTS, SJB_TAILGATE_SUPERSEDED_LAYOUTS, SJB_TAILGATE_SUPERSEDED_NOTE } from "@/lib/sjb-tailgate-live-layouts";
import { SJB_TAILGATE_REVIEWS } from "@/lib/sjb-tailgate-reviews";
import type { SjbProductionVisual } from "@/lib/sjb-production-visuals";
import { ProductionVisuals } from "./ProductionVisuals";

type StagePiece = (typeof SJB_TAILGATE_STAGE_PIECES)[number];
type LivePiece = (typeof SJB_TAILGATE_LIVE_LAYOUTS)[number] | (typeof SJB_TAILGATE_SUPERSEDED_LAYOUTS)[number];

function stageVisual(piece: StagePiece): SjbProductionVisual {
  return {
    label: piece.label,
    image: piece.image,
    source: `${piece.wIn} × ${piece.hIn} in · ${piece.note}`,
    download: `${piece.id}.png`,
    downloadLabel: "PNG preview",
    files: [
      { label: "PDF · CMYK vector", url: piece.pdf, download: `${piece.id}.pdf` },
      { label: "SVG · RGB preview", url: piece.svg, download: `${piece.id}.svg` },
    ],
  };
}

function liveVisual(piece: LivePiece, superseded = false): SjbProductionVisual {
  return {
    label: piece.label,
    image: piece.image,
    source: `${superseded ? `${SJB_TAILGATE_SUPERSEDED_NOTE} · ` : ""}${piece.wIn} × ${piece.hIn} in${piece.count > 1 ? ` · ×${piece.count}` : ""}`,
    files: [
      { label: "PDF", url: piece.pdf, download: `${piece.id}.pdf` },
      { label: "SVG", url: piece.svg, download: `${piece.id}.svg` },
    ],
  };
}

export function TailgateStageArtwork() {
  const elevationVisual: SjbProductionVisual = {
    label: "Complete tailgate stage · schematic elevation",
    image: SJB_TAILGATE_STAGE_PACKAGE.elevation,
    source: "Every current piece in place. Pieces use the supplied sizes; spacing is schematic and not a vendor drawing or installation photograph.",
    download: "tailgate-stage-elevation.png",
    downloadLabel: "Download elevation PNG",
  };
  return (
    <div className="mt-6" data-tailgate-stage="current">
      <section aria-labelledby="tailgate-stage-current-heading">
        <h4 id="tailgate-stage-current-heading" className="text-xl font-semibold">Current stage artwork · Chris's native layouts</h4>
        <p className="mt-2 max-w-4xl text-sm text-muted-foreground">{SJB_TAILGATE_STAGE_PROVENANCE}</p>
        <ProductionVisuals visuals={[elevationVisual]} layout="wide" />
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild size="sm"><a href={SJB_TAILGATE_STAGE_PACKAGE.combinedPdf} download="SJB-Tailgate-Stage-Live-Layouts.pdf"><Download aria-hidden />Download all stage files · Combined PDF</a></Button>
          <Button asChild variant="outline" size="sm"><a href={SJB_TAILGATE_STAGE_PACKAGE.zip} download="SJB-Tailgate-Stage-Live-Layouts.zip"><Download aria-hidden />Download complete package · ZIP</a></Button>
        </div>
        <div className="mt-8 space-y-8">
          {SJB_TAILGATE_STAGE_GROUPS.map((group) => {
            const pieces = SJB_TAILGATE_STAGE_PIECES.filter((piece) => piece.group === group.id);
            return (
              <section key={group.id} aria-labelledby={`tailgate-stage-${group.id}`} data-stage-group={group.id}>
                <h5 id={`tailgate-stage-${group.id}`} className="border-b border-border pb-2 text-base font-semibold">{group.title} <span className="font-normal text-muted-foreground">· {group.count}</span></h5>
                <ProductionVisuals visuals={pieces.map(stageVisual)} layout={group.id === "strips" || group.id === "pennants" ? "portrait" : group.id === "front" ? "wide" : "standard"} />
              </section>
            );
          })}
        </div>
      </section>

      <details className="mt-8 border-t border-border pt-5" open>
        <summary className="cursor-pointer text-base font-semibold">Other current Tailgate pieces · unchanged</summary>
        <p className="mt-2 text-sm text-muted-foreground">The stadium header, lightweight barrier and photo-wall study remain as they are for now.</p>
        <ProductionVisuals visuals={SJB_TAILGATE_LIVE_LAYOUTS.map((piece) => liveVisual(piece))} />
      </details>

      <details className="mt-6 border-t border-border pt-5">
        <summary className="cursor-pointer text-base font-semibold">Earlier Element-made review studies</summary>
        <p className="mt-2 text-sm text-muted-foreground">Retained separately as design-session references, not current native stage layouts.</p>
        <ProductionVisuals visuals={SJB_TAILGATE_REVIEWS.map((piece) => ({ label: piece.label, image: piece.image, source: `Element-made Tier 2 review · ${piece.wIn} × ${piece.hIn} in · ${piece.note}`, files: [{ label: "Review PDF", url: piece.pdf, download: `${piece.id}.pdf` }, { label: "Review SVG", url: piece.svg, download: `${piece.id}.svg` }] }))} />
      </details>

      <details className="mt-6 border-t border-border pt-5" data-tailgate-stage="superseded">
        <summary className="cursor-pointer text-base font-semibold">{SJB_TAILGATE_SUPERSEDED_NOTE}</summary>
        <p className="mt-2 text-sm text-muted-foreground">Original files retained for history only. They are not the current stage artwork.</p>
        <ProductionVisuals visuals={SJB_TAILGATE_SUPERSEDED_LAYOUTS.map((piece) => liveVisual(piece, true))} />
      </details>
    </div>
  );
}
