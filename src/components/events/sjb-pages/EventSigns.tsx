import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_EVENT_SIGNS } from "@/lib/sjb-event-signs";

export function EventSigns() {
  return (
    <section id="event-signs" aria-labelledby="event-signs-heading" className="mt-12 scroll-mt-48 border-t border-border pt-6">
      <h2 id="event-signs-heading" className="text-2xl font-semibold">Event signs · Varsity look · VIP arches, wayfinding &amp; table wraps</h2>
      <p className="mt-2 text-sm text-muted-foreground">First versions in the Varsity Print look (navy frame, gold keyline, corner stripes, halftone, condensed lettering), made in Element with the official Bowl logo placed unchanged. The Illustrator PDF opens with editable layers; headlines are outlined so they print exactly, smaller lines stay live text. Each piece also has a live Canva file. Not approved press masters; sizes marked “estimated” must be confirmed with the vendor.</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {SJB_EVENT_SIGNS.map((s) => (
          <article key={s.slug} className="border-b border-border pb-6">
            <div className="flex items-center justify-center rounded-md bg-muted p-4"><img src={s.png} alt={s.title} loading="lazy" className="max-h-72 w-auto" /></div>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.wIn} × {s.hIn} in{s.workingSize ? " · estimated size" : ""} — {s.note}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.pdf && <Button asChild size="sm"><a href={s.pdf} download={`${s.slug}.pdf`}><Download aria-hidden />Illustrator PDF</a></Button>}
              {s.canvaUrl && <Button asChild size="sm" variant="outline"><a href={s.canvaUrl} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden />Open in Canva</a></Button>}
              {s.svg && <Button asChild size="sm" variant="outline"><a href={s.svg} download={`${s.slug}.svg`}><Download aria-hidden />SVG</a></Button>}
              <Button asChild size="sm" variant="outline"><a href={s.png} download={`${s.slug}.png`}><Download aria-hidden />PNG preview</a></Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
