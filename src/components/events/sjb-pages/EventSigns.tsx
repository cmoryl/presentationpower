import { SjbNotForRelease } from "./SjbNotForRelease";
import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_EVENT_SIGNS, SJB_TAILGATE_LIVE_FILE as LIVE, SJB_TAILGATE_WHITE_BANNER as WHITE, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from "@/lib/sjb-event-signs";

export function EventSigns() {
  return (
    <section id="event-signs" aria-labelledby="event-signs-heading" className="mt-12 scroll-mt-48 border-t border-border pt-6">
      <h2 id="event-signs-heading" className="text-2xl font-semibold">Event signs · Tailgate look · football wayfinding &amp; table wraps</h2>
      <p className="mt-2 text-sm text-muted-foreground">All event signs follow TransPerfect’s Tailgate / Portón live file, with the official shield placed unchanged, Bowl heading lettering (Barlow Condensed Bold Italic), English and Spanish. Made in Element; lettering is outlined so it prints exactly. Not approved press masters; sizes marked “estimated” must be confirmed with the vendor. The VIP arches and the wayfinding arrow signs are retired and no longer listed.</p>
      <article className="mt-6 border-b border-border pb-6">
        <div className="rounded-md bg-muted p-4"><img src={WHITE.png} alt={WHITE.title} loading="lazy" className="w-full" /></div>
        <h3 className="mt-3 text-lg font-semibold">{WHITE.title}</h3>
        <p className="text-sm text-muted-foreground">{WHITE.wIn} × {WHITE.hIn} in · Review artwork — white ground, blue-and-gold collegiate lettering and the supplied wrap artwork placed proportionally. Confirm finishing and approval before print.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild size="sm"><a href={WHITE.pdf} download={`${WHITE.file}.pdf`}><Download aria-hidden />Illustrator PDF</a></Button>
          <Button asChild size="sm" variant="outline"><a href={WHITE.svg} download={`${WHITE.file}.svg`}><Download aria-hidden />SVG</a></Button>
          <Button asChild size="sm" variant="outline"><a href={WHITE.png} download={`${WHITE.file}.png`}><Download aria-hidden />PNG preview</a></Button>
        </div>
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-medium">TransPerfect’s original dark Illustrator source</summary>
          <img src={LIVE.png} alt={LIVE.title} loading="lazy" className="mt-3 w-full" />
          <p className="mt-2 text-muted-foreground">Supplied original, unchanged; separate from the white review above.</p>
          <Button asChild size="sm" variant="outline" className="mt-3"><a href={LIVE.ai} download="tailgate_start2.ai"><Download aria-hidden />Original Illustrator file (.ai)</a></Button>
        </details>
      </article>
      <article className="mt-6 border-b border-border pb-6" aria-labelledby="football-wayfinding-heading">
        <h3 id="football-wayfinding-heading" className="text-lg font-semibold">Football wayfinding signs · TransPerfect’s supplied files</h3>
        <p className="text-sm text-muted-foreground">36 × 48 in finished cut, three colourways. Files are unchanged: colour runs 0.5 in past the cut, 1.5 in safe area, optional base slots and spare arrows are included; turn off the guide, cut and slot layers for art-only output.</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          {SJB_FOOTBALL_WAYFINDING.map((w) => (
            <div key={w.file}>
              <div className="flex items-center justify-center rounded-md bg-muted p-4"><img src={w.png} alt={w.title} loading="lazy" className="max-h-80 w-auto" /></div>
              <h4 className="mt-3 font-semibold">{w.title}</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button asChild size="sm"><a href={w.pdf} download={`${w.file}.pdf`}><Download aria-hidden />Illustrator PDF</a></Button>
                <Button asChild size="sm" variant="outline"><a href={w.png} download={`${w.file}.png`}><Download aria-hidden />PNG preview</a></Button>
              </div>
            </div>
          ))}
        </div>
      </article>
      <article className="mt-6 border-b border-border pb-6" aria-labelledby="registration-wraps-heading">
        <h3 id="registration-wraps-heading" className="text-lg font-semibold">Registration cubes · All styles</h3>
        <p className="text-sm text-muted-foreground">30 × 30 in faces · Three supplied originals plus two diagonal review styles. Original files stay unchanged; new reviews require print approval and finishing confirmation.</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-3">
          {SJB_REGISTRATION_TABLE_WRAPS.map((w) => (
            <div key={w.file}>
              <div className="relative flex items-center justify-center rounded-md bg-muted p-4"><img src={w.png} alt={w.title} loading="lazy" className="max-h-72 w-auto" />{!w.supplied && <SjbNotForRelease variant="overlay" />}</div>
              <h4 className="mt-3 font-semibold">{w.title}</h4>
              {w.svg && <Button asChild size="sm" variant="outline" className="mt-2"><a href={w.svg} download={`${w.file}.svg`}><Download aria-hidden />Live editable SVG</a></Button>}
              <div className="mt-2 flex flex-wrap gap-2">
                <Button asChild size="sm"><a href={w.pdf} download={`${w.file}.pdf`}><Download aria-hidden />Illustrator PDF</a></Button>
                <Button asChild size="sm" variant="outline"><a href={w.png} download={`${w.file}.png`}><Download aria-hidden />PNG preview</a></Button>
              </div>
            </div>
          ))}
        </div>
      </article>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {SJB_EVENT_SIGNS.map((sign) => ({ ...sign, ...sign.look("dark", false) })).map((s) => (
          <article key={s.slug} className="border-b border-border pb-6">
            <div className="flex items-center justify-center rounded-md bg-muted p-4"><img src={s.png} alt={s.title} loading="lazy" className="max-h-72 w-auto" /></div>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.wIn} × {s.hIn} in{s.workingSize ? " · estimated size" : ""} — {"supplied" in s && s.supplied ? "TransPerfect’s supplied file, unchanged." : s.note}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.pdf && <Button asChild size="sm"><a href={s.pdf} download={`${s.file}.pdf`}><Download aria-hidden />Illustrator PDF</a></Button>}
              {s.svg && <Button asChild size="sm" variant="outline"><a href={s.svg} download={`${s.file}.svg`}><Download aria-hidden />SVG</a></Button>}
              <Button asChild size="sm" variant="outline"><a href={s.png} download={`${s.file}.png`}><Download aria-hidden />PNG preview</a></Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
