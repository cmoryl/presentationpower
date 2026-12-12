import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SJB_TAILGATE_STAGE_FINAL, SJB_TAILGATE_STAGE_FINAL_PIECES } from "@/lib/sjb-tailgate-stage-final";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";
import { SJB_TAILGATE_PATH } from "@/lib/sjb-tailgate-area";

export interface TailgateAreaSummaryProps { className?: string }
export function TailgateAreaSummary({ className = "" }: TailgateAreaSummaryProps) {
  const work = SJB_WORKSTREAMS.find(item => item.id === "tailgate-dimensions");
  return <article className={`mt-5 flex flex-col gap-4 rounded-md border border-border bg-card p-4 sm:flex-row sm:items-center ${className}`}>
    <img src={SJB_TAILGATE_STAGE_FINAL.proof} alt="Final Tailgate stage print pieces at one common scale" className="aspect-[2/1] w-full object-contain sm:w-56" />
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-semibold">Tailgate area</h3><Badge>Final print files</Badge></div>
      <p className="mt-1 text-sm text-muted-foreground">{SJB_TAILGATE_STAGE_FINAL_PIECES.length} stage pieces · {work?.status}</p>
      <p className="mt-1 text-sm text-muted-foreground">Final stage and entry-area print files, signs, artist materials and live files.</p>
      <Button asChild variant="outline" className="mt-3"><Link to={SJB_TAILGATE_PATH} hash="stage">Open Tailgate area<ArrowRight aria-hidden /></Link></Button>
    </div>
  </article>;
}