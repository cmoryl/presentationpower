import { useState } from "react";
import { Download, ExternalLink, ImageOff, Maximize2 } from "lucide-react";
import { Button } from "@/design-system/element";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SjbNotForRelease } from "./SjbNotForRelease";
import type { SjbProductionVisual } from "@/lib/sjb-production-visuals";

export interface ProductionVisualsProps {
  visuals: readonly SjbProductionVisual[];
  missing?: string | null;
  layout?: "standard" | "wide" | "portrait";
  /** Prominent review-only label for unfinished creative. */
  notForRelease?: string;
}

export function ProductionVisuals({ visuals, missing, layout = "standard", notForRelease }: ProductionVisualsProps) {
  const [selected, setSelected] = useState<SjbProductionVisual | null>(null);
  if (!visuals.length) return (
    <div className="mt-4 flex min-h-36 items-center justify-center gap-3 border border-dashed border-border bg-muted/40 px-5 text-sm text-muted-foreground">
      <ImageOff className="size-6 shrink-0" aria-hidden />
      <p>{missing ?? "Preview to follow"}</p>
    </div>
  );
  return (
    <>
      <div className={`mt-4 grid gap-4 ${visuals.length > 1 ? `sm:grid-cols-2 ${layout !== "wide" ? "lg:grid-cols-3" : ""}` : ""}`}>
        {visuals.map((visual) => (
          <figure key={`${visual.image}-${visual.label}`} className="min-w-0">
            <Button variant="ghost" className={`group relative ${layout === "wide" ? "aspect-[5/2]" : layout === "portrait" ? "aspect-[1/2]" : "aspect-[4/3]"} h-auto w-full overflow-hidden rounded-md border border-border bg-muted p-3`} onClick={() => setSelected(visual)} aria-label={`Enlarge ${visual.label}`} title={`Enlarge ${visual.label}`}>
              <img src={visual.image} alt={visual.label} loading="lazy" className="h-full w-full object-contain" />
              {notForRelease && <SjbNotForRelease variant="overlay" label={notForRelease} />}
              <Maximize2 className="absolute right-2 top-2 size-6 rounded bg-background p-1 text-foreground" aria-hidden />
            </Button>
            <figcaption className="mt-2 space-y-1">
              <p className="text-sm font-medium">{visual.label}</p>
              <p className="text-xs text-muted-foreground">{visual.source}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {visual.sourceUrl && <Button asChild variant="outline" size="sm"><a href={visual.sourceUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Source file</a></Button>}
                {visual.files?.map((file) => <Button key={file.url} asChild variant="outline" size="sm"><a href={file.url} download={file.download}><Download aria-hidden />{file.label}</a></Button>)}
                {visual.download && <Button asChild variant="outline" size="sm"><a href={visual.image} download={visual.download}><Download aria-hidden />{visual.downloadLabel ?? (/\.jpe?g$/i.test(visual.download) ? "JPG" : "PNG")}</a></Button>}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-h-[94dvh] w-[96vw] max-w-6xl overflow-auto sm:max-w-6xl" aria-describedby={undefined}>
          <DialogTitle className="pr-8">{selected?.label}</DialogTitle>
          {notForRelease && <SjbNotForRelease label={notForRelease} />}
          {selected && <><img src={selected.image} alt={selected.label} className="h-[70dvh] w-full object-contain" /><p className="text-xs text-muted-foreground">{selected.source}</p>{selected.download && <Button asChild variant="outline" size="sm" className="self-start"><a href={selected.image} download={selected.download}><Download aria-hidden />{selected.downloadLabel ?? (/\.jpe?g$/i.test(selected.download) ? "JPG" : "PNG")}</a></Button>}</>}
        </DialogContent>
      </Dialog>
    </>
  );
}