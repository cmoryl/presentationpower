import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_EVENT_SIGNS, SJB_TAILGATE_LIVE_FILE as LIVE } from "@/lib/sjb-event-signs";

export function EventSigns() {
  return (
    <section id="event-signs" aria-labelledby="event-signs-heading" className="mt-12 scroll-mt-48 border-t border-border pt-6">
      <h2 id="event-signs-heading" className="text-2xl font-semibold">Event signs · Tailgate look · arches, wayfinding &amp; table wraps</h2>
      <p className="mt-2 text-sm text-muted-foreground">All event signs now follow Chris’s Tailgate / Portón live file: flat Bowl navy, the official shield placed unchanged, white Squada One capitals, English and Spanish. Made in Element; lettering is outlined so it prints exactly. Not approved press masters; sizes marked “estimated” must be confirmed with the vendor.</p>
      <article className="mt-6 border-b border-border pb-6">
        <div className="rounded-md bg-muted p-4"><img src={LIVE.png} alt={LIVE.title} loading="lazy" className="w-full" /></div>
        <h3 className="mt-3 text-lg font-semibold">{LIVE.title}</h3>
        <p className="text-sm text-muted-foreground">{LIVE.wIn} × {LIVE.hIn} in — the style reference for every sign below. Supplied original, unchanged.</p>
        <div className="mt-3 flex flex-wrap gap-2"><Button asChild size="sm"><a href={LIVE.ai} download="tailgate_start2.ai"><Download aria-hidden />Illustrator live file (.ai)</a></Button></div>
      </article>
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
