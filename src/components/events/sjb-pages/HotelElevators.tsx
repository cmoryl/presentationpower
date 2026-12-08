import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";
import { SJB_HOTEL_ELEVATORS } from "@/lib/sjb-hotel-elevators";

export function HotelElevators() {
  return (
    <div className="mt-6">
      <p className="border-l-4 border-primary pl-3 text-sm font-semibold">REVIEW ARTWORK · NOT APPROVED FOR PRINT</p>
      <p className="mt-2 text-sm text-muted-foreground">Three individually sized Sonesta panels. Vector PDF and SVG at 1:1; PNGs are viewing previews. Door seams, bleed, hardware clearance and installation approval remain unconfirmed.</p>
      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {SJB_HOTEL_ELEVATORS.map((panel) => (
          <div key={panel.id} className="min-w-0" data-elevator={panel.id}>
            <PlanZoomFrame label={`Sonesta · ${panel.label}`} className="h-[30rem]">
              <img src={panel.png} alt={`Sonesta ${panel.label} · San Juan Bowl bilingual welcome review`} className="h-full w-full object-contain" loading="lazy" />
            </PlanZoomFrame>
            <h4 className="mt-3 text-lg font-semibold">{panel.label}</h4>
            <p className="text-sm text-muted-foreground">{panel.sizeLabel}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm"><a href={panel.pdf} download={`${panel.file}.pdf`}><Download aria-hidden />Vector PDF</a></Button>
              <Button asChild size="sm" variant="outline"><a href={panel.svg} download={`${panel.file}.svg`}><Download aria-hidden />SVG</a></Button>
              <Button asChild size="sm" variant="outline"><a href={panel.png} download={`${panel.file}.png`}><Download aria-hidden />PNG preview</a></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}