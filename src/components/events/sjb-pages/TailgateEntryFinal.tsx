import { Download } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SJB_TAILGATE_ENTRY_FINAL as FINAL, SJB_TAILGATE_ENTRY_FINAL_OPEN_ITEMS, SJB_TAILGATE_ENTRY_SCENES as SCENES, SJB_VIP_EXIT_HEADER, tailgateEntryPieces, tailgateEntryScenes, type SjbTailgateEntryGroup } from "@/lib/sjb-tailgate-entry-final";
import { ProductionVisuals } from "./ProductionVisuals";

export interface TailgateEntryFinalProps { group: SjbTailgateEntryGroup; className?: string }

const feet = (inches: number) => inches % 12 === 0 ? `${inches / 12} ft` : `${Math.floor(inches / 12)} ft ${inches % 12} in`;

/** One entry-area piece group (VIP header, barricade cover, entrance portal or photo wall): the final print files only. */
export function TailgateEntryFinal({ group, className }: TailgateEntryFinalProps) {
  const pieces = tailgateEntryPieces(group);
  const scenes = tailgateEntryScenes(group);
  const checks = SJB_TAILGATE_ENTRY_FINAL_OPEN_ITEMS.filter(item => group === "portal" ? /portal|hems/.test(item) : group === "photo-wall" ? /photo-op|hems/.test(item) : /hems/.test(item));
  return (
    <div className={className} data-entry-final={group}>
      <div className="flex flex-wrap items-center gap-3"><Badge>{FINAL.status}</Badge><span className="text-sm text-muted-foreground">{FINAL.revision}</span></div>
      <ProductionVisuals layout="wide" visuals={pieces.filter(piece => piece.id !== SJB_VIP_EXIT_HEADER.id).map(piece => ({ label: piece.label, image: piece.image, source: `${feet(piece.wIn)} × ${feet(piece.hIn)} finished · ${piece.bleedIn} in bleed · ${piece.note}`, files: [{ label: "Print PDF · CMYK vector", url: piece.pdf, download: piece.file }] }))} />
      {group === "vip" && <div className="mt-6" data-vip-exit>
        <Badge>Supplied print file · December 13</Badge>
        <ProductionVisuals layout="wide" visuals={[{ label: SJB_VIP_EXIT_HEADER.label, image: SJB_VIP_EXIT_HEADER.image, source: SJB_VIP_EXIT_HEADER.note, files: [{ label: "VIP exit header · Print PDF", url: SJB_VIP_EXIT_HEADER.pdf, download: SJB_VIP_EXIT_HEADER.file }] }]} />
      </div>}
      {scenes.length > 0 && <div className="mt-6" data-entry-scenes={group}>
        <h4 className="border-b border-border pb-2 text-base font-semibold">{SCENES.title} <span className="font-normal text-muted-foreground">· {scenes.length} options</span></h4>
        <p className="mt-2 max-w-4xl text-sm text-muted-foreground">{SCENES.note}</p>
        <ProductionVisuals layout="wide" visuals={scenes.map(scene => ({ label: scene.label, image: scene.image, source: `Realistic scene · ${scene.spec} · final print files placed to scale · visualisation only`, download: scene.file, downloadLabel: "Scene JPG" }))} />
      </div>}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild size="sm" className="min-h-11"><a href={FINAL.zip} download={FINAL.zipFile}><Download aria-hidden />All entry-area print files · ZIP</a></Button>
        <Button asChild variant="outline" size="sm" className="min-h-11"><a href={FINAL.readme} download={FINAL.readmeFile}><Download aria-hidden />Print notes</a></Button>
        <Button asChild variant="outline" size="sm" className="min-h-11"><a href={FINAL.proof} download={FINAL.proofFile}><Download aria-hidden />Proof sheet · all five pieces</a></Button>
      </div>
      <p className="mt-3 max-w-4xl text-sm text-muted-foreground">{FINAL.provenance}</p>
      <div className="mt-5 border-l-4 border-primary pl-4">
        <h4 className="font-semibold">Check with the vendor before print</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{checks.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  );
}
