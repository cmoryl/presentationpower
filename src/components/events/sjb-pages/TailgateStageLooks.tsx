import { Download } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SJB_TAILGATE_STAGE_GROUPS } from "@/lib/sjb-tailgate-stage";
import { SJB_TAILGATE_STAGE_FINAL as FINAL, SJB_TAILGATE_STAGE_FINAL_OPEN_ITEMS, SJB_TAILGATE_STAGE_FINAL_PIECES, SJB_TAILGATE_STAGE_PIECE_SCENES as PIECE_SCENES, SJB_TAILGATE_STAGE_SCENES as SCENES } from "@/lib/sjb-tailgate-stage-final";
import { ProductionVisuals } from "./ProductionVisuals";

export interface TailgateStageLooksProps { className?: string }

/** The Tailgate stage: the final print files only. Earlier looks and working versions are archived, not listed. */
export function TailgateStageLooks({ className }: TailgateStageLooksProps) {
  return (
    <div className={className} data-stage-final>
      <div className="flex flex-wrap items-center gap-3"><h3 className="text-xl font-semibold">{FINAL.title}</h3><Badge>{FINAL.status}</Badge></div>
      <p className="mt-2 max-w-4xl text-sm text-muted-foreground">{FINAL.provenance}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild size="sm" className="min-h-11"><a href={FINAL.zip} download={FINAL.zipFile}><Download aria-hidden />Download all print files · ZIP</a></Button>
        <Button asChild variant="outline" size="sm" className="min-h-11"><a href={FINAL.readme} download={FINAL.readmeFile}><Download aria-hidden />Print notes</a></Button>
      </div>
      <ProductionVisuals layout="wide" visuals={[{ label: "Proof sheet · all eight pieces at one common scale", image: FINAL.proof, source: `${FINAL.revision}. Finished sizes; viewing proof, not a print file.`, download: FINAL.proofFile, downloadLabel: "Proof sheet PNG" }]} />
      <section className="mt-8" data-stage-scenes>
        <h4 className="border-b border-border pb-2 text-base font-semibold">{SCENES.title} <span className="font-normal text-muted-foreground">· {SCENES.scenes.length} options</span></h4>
        <p className="mt-2 max-w-4xl text-sm text-muted-foreground">{SCENES.note}</p>
        <ProductionVisuals layout="wide" visuals={SCENES.scenes.map(scene => ({ label: scene.label, image: scene.image, source: "Realistic scene · final print files placed to scale · visualisation only", download: scene.file, downloadLabel: "Scene JPG" }))} />
      </section>
      <section className="mt-8" data-stage-piece-scenes>
        <h4 className="border-b border-border pb-2 text-base font-semibold">{PIECE_SCENES.title} <span className="font-normal text-muted-foreground">· {PIECE_SCENES.scenes.length} scenes</span></h4>
        <p className="mt-2 max-w-4xl text-sm text-muted-foreground">{PIECE_SCENES.note}</p>
        {(["portrait", "wide"] as const).map(shape => <ProductionVisuals key={shape} layout={shape} visuals={PIECE_SCENES.scenes.filter(scene => scene.shape === shape).map(scene => ({ label: scene.label, image: scene.image, source: "Realistic scene · final print file placed at its finished proportions · visualisation only", download: scene.file, downloadLabel: "Scene JPG" }))} />)}
      </section>
      <div className="mt-8 space-y-8">
        {SJB_TAILGATE_STAGE_GROUPS.map(group => <section key={group.id} data-stage-group={group.id}>
          <h4 className="border-b border-border pb-2 text-base font-semibold">{group.title} <span className="font-normal text-muted-foreground">· {group.count}</span></h4>
          <ProductionVisuals layout={group.id === "strips" || group.id === "pennants" ? "portrait" : group.id === "front" ? "wide" : "standard"}
            visuals={SJB_TAILGATE_STAGE_FINAL_PIECES.filter(piece => piece.group === group.id).map(piece => ({ label: piece.label, image: piece.image, source: `${piece.wIn} × ${piece.hIn} in finished · ${piece.bleedIn} in bleed${piece.dieCut ? " · die-cut" : ""} · ${piece.note}`, files: [{ label: "Print PDF · CMYK vector", url: piece.pdf, download: piece.file }] }))} />
        </section>)}
      </div>
      <div className="mt-8 border-l-4 border-primary pl-4">
        <h4 className="font-semibold">Check with the vendor before print</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{SJB_TAILGATE_STAGE_FINAL_OPEN_ITEMS.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  );
}
