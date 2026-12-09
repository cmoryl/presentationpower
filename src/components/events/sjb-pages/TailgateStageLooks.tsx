import { useEffect, useId, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { SJB_CONTINUOUS_FRONTS } from "@/lib/sjb-tailgate-continuous-front";
import { Download } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SJB_TAILGATE_STAGE_GROUPS } from "@/lib/sjb-tailgate-stage";
import { SJB_TAILGATE_STAGE_LOOKS, stageLookFromSearch, type TailgateStagePiece } from "@/lib/sjb-tailgate-stage-looks";
import { SJB_TAILGATE_DIAGRAM } from "@/lib/sjb-tailgate-diagram";
import type { SjbProductionVisual } from "@/lib/sjb-production-visuals";
import { ProductionVisuals } from "./ProductionVisuals";
import { TailgateBReferenceReview } from "./TailgateBReferenceReview";
import { SjbStageIllustratorDownloads } from './SjbStageIllustratorDownloads';
import { sjbStageIllustratorPiece } from '@/lib/sjb-stage-illustrator';
import { TailgateDesignedExample } from './TailgateDesignedExample';

export interface TailgateStageLooksProps { className?: string }

function pieceVisual(piece: TailgateStagePiece, setId: 'a' | 'b' | 'c'): SjbProductionVisual {
  const template = sjbStageIllustratorPiece(setId, piece.id);
  return { label: piece.label, image: piece.image, source: `${piece.wIn} × ${piece.hIn} in · ${piece.note}`, download: `${piece.id}.png`, downloadLabel: "PNG preview", files: [{ label: piece.note.startsWith("One continuous") ? "PDF · Continuous strip review" : "PDF · CMYK vector", url: piece.pdf, download: `${piece.id}.pdf` }, ...(template ? [{ label: 'Illustrator template PDF · 1:10', url: template.pdf, download: template.file }] : [])] };
}

export function TailgateStageLooks({ className }: TailgateStageLooksProps) {
  const [active, setActive] = useState<"a" | "b" | "c">("a");
  const [bView, setBView] = useState<"designed" | "reference" | "original">("designed");
  const location = useLocation();
  const id = useId();
  useEffect(() => { setActive(stageLookFromSearch(location.searchStr)); }, [location.searchStr]);
  const look = SJB_TAILGATE_STAGE_LOOKS.find(item => item.id === active);
  if (!look) return null;
  const diagram = SJB_TAILGATE_DIAGRAM[active];
  const front = SJB_CONTINUOUS_FRONTS[active];
  return (
    <div className={className} data-stage-look={look.id}>
      <div role="tablist" aria-label="Stage looks" className="flex flex-wrap gap-2 border-b border-border pb-3">
        {SJB_TAILGATE_STAGE_LOOKS.map((item, index) => (
          <Button key={item.id} role="tab" id={`${id}-${item.id}`} aria-controls={`${id}-panel`} aria-selected={active === item.id} tabIndex={active === item.id ? 0 : -1} variant={active === item.id ? "default" : "outline"}
            onClick={() => setActive(item.id)}
            onKeyDown={event => {
              const next = event.key === "ArrowRight" ? (index + 1) % 3 : event.key === "ArrowLeft" ? (index + 2) % 3 : event.key === "Home" ? 0 : event.key === "End" ? 2 : null;
              const target = next === null ? undefined : SJB_TAILGATE_STAGE_LOOKS[next];
              if (target) { event.preventDefault(); setActive(target.id); document.getElementById(`${id}-${target.id}`)?.focus(); }
            }}>
            {item.id.toUpperCase()} ({item.id === "a" ? "current" : "test"})
          </Button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${active}`} className="pt-4">
        <div className="flex flex-wrap items-center gap-3"><h3 className="text-xl font-semibold">{look.label}</h3><Badge variant={look.id === "a" ? "default" : "outline"}>{look.status}</Badge></div>
        <p className="mt-2 max-w-4xl text-sm text-muted-foreground">{look.note}</p>
        <p className="mt-3 border-l-4 border-primary pl-3 text-sm font-semibold">Lower front: one continuous 32 × 5 ft strip. A/B front adaptations are review-only; C’s continuous artwork is retained. Issued originals remain in the archive.</p>
        <SjbStageIllustratorDownloads setId={active === 'b' && bView === 'reference' ? 'b-review' : active} />
        {active === "b" && <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Look B version"><Button variant={bView === "designed" ? "default" : "outline"} aria-pressed={bView === "designed"} onClick={() => setBView("designed")}>Designed palm / football</Button><Button variant={bView === "reference" ? "default" : "outline"} aria-pressed={bView === "reference"} onClick={() => setBView("reference")}>Partial correction review</Button><Button variant={bView === "original" ? "default" : "outline"} aria-pressed={bView === "original"} onClick={() => setBView("original")}>Original B files</Button></div>}
        {active === "b" && bView === "designed" ? <TailgateDesignedExample /> : active === "b" && bView === "reference" ? <TailgateBReferenceReview /> : <>
        <ProductionVisuals key={`${active}-elevation`} visuals={[{ label: `${look.label} · Complete stage elevation`, image: diagram.image, source:  "Artwork mapped proportionally onto the supplied December 9 diagram. Grey structure, screen, badge and dimensions are retained; screenshot spacing is not to scale. Review proof, not a print master.", files: [{ label: "Mapped diagram PNG", url: diagram.detail, download: diagram.file }] }]} layout="wide" />
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild size="sm"><a href={front.zip} download={`${front.filename}-package.zip`}><Download aria-hidden />Download updated review · ZIP</a></Button>
          <Button asChild variant="outline" size="sm"><a href={front.combined} download={`${front.filename}-combined.pdf`}><Download aria-hidden />Combined PDF</a></Button>
        </div>
        <div className="mt-8 space-y-8">
          {SJB_TAILGATE_STAGE_GROUPS.map(group => <section key={group.id} data-stage-group={group.id}>
            <h4 className="border-b border-border pb-2 text-base font-semibold">{group.title} <span className="font-normal text-muted-foreground">· {group.count}</span></h4>
            <ProductionVisuals key={`${active}-${group.id}`} visuals={look.pieces.filter(piece => piece.group === group.id).map(piece => pieceVisual(piece.group === "front" ? { ...piece, image: front.image, pdf: front.pdf, note: front.note } : piece, active))} layout={group.id === "strips" || group.id === "pennants" ? "portrait" : group.id === "front" ? "wide" : "standard"} />
          </section>)}
        </div>
        <details className="mt-6 border-t border-border pt-4"><summary className="cursor-pointer font-semibold">Issued original files · Archive</summary><div className="mt-3 flex gap-2"><Button asChild variant="outline"><a href={look.zip} download>Original ZIP</a></Button><Button asChild variant="outline"><a href={look.combinedPdf} download>Original PDF</a></Button></div></details>
        </>}
      </div>
    </div>
  );
}