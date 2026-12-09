import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_CREATOR_ZONE_KITS, SJB_CREATOR_ZONE_KIT_OVERVIEWS } from "@/lib/sjb-creator-zone-kits";
import { ProductionVisuals } from "./ProductionVisuals";

export interface CreatorZoneKitsProps { id?: string }
export function CreatorZoneKits({ id = "creator-zone-kits" }: CreatorZoneKitsProps) {
  return (
    <section id={id} aria-labelledby="creator-zone-kits-heading" className="mt-8 scroll-mt-48 border-t border-border pt-6">
      <p className="mb-3 border-l-4 border-primary pl-3 text-sm font-semibold">TEST COMPS · EDITABLE SOURCES · NOT APPROVED PRINT MASTERS</p>
      <h4 id="creator-zone-kits-heading" className="text-2xl font-semibold">Creator Zone · Supplied test comps &amp; editable kits</h4>
      <p className="mt-2 text-sm text-muted-foreground">Twelve supplied concepts in Football and Fun sets. Each source pack contains the original kit board, five JPG previews, five PDF-compatible Illustrator files and five SVGs. These are supplied editable files, not a verified live Canva connection or approved print masters.</p>
      <p className="mt-2 text-sm text-muted-foreground">Tier 3 · TransPerfect’s authorship or sign-off, vendor templates, image resolution and final copy still need confirmation. Source filenames state 33 × 80 in banners; the earlier written brief states 33.5 × 80 in. Confirm the required size before production.</p>
      <ProductionVisuals visuals={SJB_CREATOR_ZONE_KIT_OVERVIEWS} layout="wide" />
      {(["Football", "Fun"] as const).map((group) => <div key={group} className="mt-8">
        <h5 className="text-lg font-semibold">{group} booth kits</h5>
        <div className="mt-4 grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
          {SJB_CREATOR_ZONE_KITS.filter((kit) => kit.group === group).map((kit) => <article key={kit.id} id={`creator-kit-${kit.id}`} className="min-w-0 scroll-mt-48 border-t border-border pt-4">
            <h6 className="text-base font-semibold">{kit.title}</h6>
            <ProductionVisuals visuals={[kit.board]} layout="wide" />
            <Button asChild variant="outline" size="sm" className="mt-3"><a href={kit.sourcePack} download={kit.sourceFilename}><Download aria-hidden />Editable kit · AI + SVG (ZIP)</a></Button>
            <details className="mt-4 border-t border-border pt-3">
              <summary className="cursor-pointer text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">Five individual piece previews</summary>
              <ProductionVisuals visuals={kit.pieces} />
            </details>
          </article>)}
        </div>
      </div>)}
    </section>
  );
}