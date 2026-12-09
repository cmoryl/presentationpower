import { Download } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SJB_TAILGATE_B_REFERENCE, SJB_TAILGATE_B_REFERENCE_PIECES } from "@/lib/sjb-tailgate-b-reference";
import { ProductionVisuals } from "./ProductionVisuals";

export interface TailgateBReferenceReviewProps { className?: string }
export function TailgateBReferenceReview({ className = "" }: TailgateBReferenceReviewProps) {
  const review = SJB_TAILGATE_B_REFERENCE;
  return <section className={`space-y-6 ${className}`} aria-label="Look B reference-match review">
    <div><h4 className="text-xl font-semibold">Reference-match review · B</h4><Badge variant="outline">{review.status}</Badge><p className="mt-3 text-sm text-muted-foreground">New palm-and-football pennant grounds with original vector badges. Quiet strips, badge and front retain Chris’s original artwork. The full reference match is not finished; these are review files, not press masters.</p></div>
    <ProductionVisuals layout="wide" visuals={[{ label: "Chris’s AI-rendered reference", image: review.reference, source: "Supplied reference · 1920 × 1085 px · Visual direction, not a print file or installation photograph." }, { label: "Assembled reference-match review", image: review.schematic, source: "Schematic, not to vendor geometry. Rear panels remain unresolved; front retains the original cyan artwork, not the reference’s navy layout." }]} />
    <div className="flex flex-wrap gap-2"><Button asChild size="sm"><a href={review.zip} download="sjb-tailgate-stage-b-reference-review-none-package.zip"><Download aria-hidden />Review package · ZIP</a></Button><Button asChild variant="outline" size="sm"><a href={review.combined} download="sjb-tailgate-stage-b-reference-review-en-combined.pdf"><Download aria-hidden />Eight-page review PDF</a></Button></div>
    <p className="border-l-4 border-primary pl-4 text-sm text-muted-foreground">Raster detail is limited by the generated source; enlarging a download does not create new detail. The pennant grounds are assembled at 2400 × 6857 px on 84 × 240 in pages—about 28.6 pixels per inch before source-detail limits. Vendor resolution, bleed, finishing and approval remain unconfirmed.</p>
    {SJB_TAILGATE_B_REFERENCE_PIECES.map(piece => <section key={piece.id} className="border-t border-border pt-5"><h5 className="text-lg font-semibold">{piece.title}</h5><ProductionVisuals layout={piece.id.includes("strip") || piece.id.includes("pennant") ? "portrait" : "wide"} visuals={[{ label: piece.title, image: piece.image, source: `${piece.widthIn && piece.heightIn ? `${piece.widthIn} × ${piece.heightIn} in` : "Finished size unconfirmed"} · ${piece.kind}. ${piece.note}`, download: `${piece.id}-b-review.png`, downloadLabel: "PNG review", ...(piece.pdf ? { files: [{ label: piece.kind.includes("Raster") ? "PDF · Raster ground / vector badge" : "PDF · Unchanged vector", url: piece.pdf, download: `${piece.id}-b-review.pdf` }] } : {}) }]} /></section>)}
  </section>;
}