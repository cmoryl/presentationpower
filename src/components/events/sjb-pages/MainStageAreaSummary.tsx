import { Link } from "@tanstack/react-router";
import { Button } from "@/design-system/element";
import type { SjbWorkstream } from "@/lib/sjb-workstreams";
import { mainStagePreview, SJB_MAIN_STAGE_PATH } from "@/lib/sjb-main-stage-area";
import { SjbArtworkStatus } from "./SjbArtworkStatus";

export interface MainStageAreaSummaryProps { work: SjbWorkstream }
export function MainStageAreaSummary({ work }: MainStageAreaSummaryProps) {
  const preview = mainStagePreview();
  return <div className="mt-5 flex flex-col gap-4 rounded-md border border-border p-4 sm:flex-row">
    {preview ? <img src={preview.url} alt={preview.label} className="h-28 w-full object-contain sm:w-48" /> : <div className="flex h-28 w-full shrink-0 items-center justify-center bg-muted text-sm text-muted-foreground sm:w-48">Preview to follow</div>}
    <div className="min-w-0 space-y-3"><SjbArtworkStatus status={work.status} /><p className="text-sm text-muted-foreground">Stage master and pennant variations are together in the Main stage area. Dedicated digital screen and animated-banner templates still need to be created; existing campaign animations are separate.</p><Button asChild variant="outline"><Link to={SJB_MAIN_STAGE_PATH} hash={work.id}>Open Main stage area</Link></Button>
      {work.id === "screen-loops" && <div id="bar-takeovers" className="scroll-mt-48"><Button asChild variant="link"><Link to={SJB_MAIN_STAGE_PATH} hash="screen-loops">Existing campaign videos · Not stage templates</Link></Button></div>}
    </div>
  </div>;
}