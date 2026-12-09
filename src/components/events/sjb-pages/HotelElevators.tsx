import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";
import { SJB_HOTEL_ELEVATORS } from "@/lib/sjb-hotel-elevators";

export function HotelElevators() {
  return (
    <div className="mt-6">
      <p className="border-l-4 border-primary pl-3 text-sm font-semibold">REVIEW ARTWORK · NOT APPROVED FOR PRINT</p>
      <p className="mt-2 text-sm text-muted-foreground">Three individually sized Sonesta panels, with confirmed centre door divisions. Pink marks the panel edge; aqua marks the division; green marks a 1½-inch review safe inset from each door’s edges. Review margins are not vendor-approved. Remove the REVIEW-GUIDES group from the SVG for art-only output; clean originals remain below. Bleed, hardware clearance and installation approval remain unconfirmed.</p>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {SJB_HOTEL_ELEVATORS.map((panel) => (
          <div key={panel.id} className="min-w-0" data-elevator={panel.id}>
            <div className="mx-auto w-full max-w-sm overflow-hidden" style={{ aspectRatio: `${panel.wIn} / ${panel.hIn}` }}>
              <PlanZoomFrame label={`Sonesta · ${panel.label}`} className="h-full">
                <img src={panel.guides.png} alt={`Sonesta ${panel.label} · Centre division and 1½-inch review safe zones`} className="h-full w-full object-contain" loading="lazy" />
              </PlanZoomFrame>
            </div>
            <h4 className="mt-3 text-lg font-semibold">{panel.label}</h4>
            <p className="text-sm text-muted-foreground">{panel.sizeLabel}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm"><a href={panel.guides.pdf} download={`${panel.guides.file}.pdf`}><Download aria-hidden />Guided PDF</a></Button>
              <Button asChild size="sm" variant="outline"><a href={panel.guides.svg} download={`${panel.guides.file}.svg`}><Download aria-hidden />Guided SVG</a></Button>
              <Button asChild size="sm" variant="outline"><a href={panel.guides.png} download={`${panel.guides.file}.png`}><Download aria-hidden />PNG preview</a></Button>
            </div>
            <details className="mt-3 text-sm">
              <summary className="cursor-pointer font-medium">Clean artwork without guides</summary>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline"><a href={panel.pdf} download={`${panel.file}.pdf`}><Download aria-hidden />Clean PDF</a></Button>
                <Button asChild size="sm" variant="outline"><a href={panel.svg} download={`${panel.file}.svg`}><Download aria-hidden />Clean SVG</a></Button>
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}