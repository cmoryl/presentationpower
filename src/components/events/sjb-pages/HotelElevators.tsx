import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";
import { SJB_HOTEL_ELEVATORS } from "@/lib/sjb-hotel-elevators";

/** Released Sonesta panels: artwork at each panel's own size, with optional door guides. */
export function HotelElevators() {
  return (
    <div className="mt-6">
      <p className="mt-2 text-sm text-muted-foreground">Three individually sized Sonesta panels with confirmed centre door divisions. Each panel below is the released artwork at its own size; the door-guide files add the division and safe-area lines for the printer.</p>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {SJB_HOTEL_ELEVATORS.map((panel) => (
          <div key={panel.id} className="min-w-0" data-elevator={panel.id}>
            <div className="mx-auto w-full max-w-sm overflow-hidden" style={{ aspectRatio: `${panel.wIn} / ${panel.hIn}` }}>
              <PlanZoomFrame label={`Sonesta · ${panel.label}`} className="h-full">
                <img src={panel.png} alt={`Sonesta ${panel.label} · elevator artwork`} className="h-full w-full object-contain" loading="lazy" />
              </PlanZoomFrame>
            </div>
            <h4 className="mt-3 text-lg font-semibold">{panel.label}</h4>
            <p className="text-sm text-muted-foreground">{panel.sizeLabel}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm"><a href={panel.pdf} download={`${panel.file}.pdf`}><Download aria-hidden />Panel PDF</a></Button>
              <Button asChild size="sm" variant="outline"><a href={panel.svg} download={`${panel.file}.svg`}><Download aria-hidden />Panel SVG</a></Button>
              <Button asChild size="sm" variant="outline"><a href={panel.png} download={`${panel.file}.png`}><Download aria-hidden />PNG preview</a></Button>
            </div>
            <details className="mt-3 text-sm">
              <summary className="cursor-pointer font-medium">Door-division guides</summary>
              <p className="mt-2 text-xs text-muted-foreground">Pink marks the panel edge, aqua the centre division and green a 1½-inch safe inset from each door’s edges. Remove the REVIEW-GUIDES group from the guided SVG for art-only output.</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline"><a href={panel.guides.pdf} download={`${panel.guides.file}.pdf`}><Download aria-hidden />Guided PDF</a></Button>
                <Button asChild size="sm" variant="outline"><a href={panel.guides.svg} download={`${panel.guides.file}.svg`}><Download aria-hidden />Guided SVG</a></Button>
                <Button asChild size="sm" variant="outline"><a href={panel.guides.png} download={`${panel.guides.file}.png`}><Download aria-hidden />Guided PNG</a></Button>
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
