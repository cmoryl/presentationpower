import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { type SjbSignGround, SJB_EVENT_SIGNS, SJB_TAILGATE_LIVE_FILE as LIVE } from "@/lib/sjb-event-signs";

export function EventSigns() {
  const [ground, setGround] = useState<SjbSignGround>("dark");
  const [footer, setFooter] = useState(false);
  const opt = (on: boolean, label: string, onClick: () => void) => (
    <Button key={label} size="sm" variant={on ? "default" : "outline"} aria-pressed={on} onClick={onClick}>{label}</Button>
  );
  return (
    <section id="event-signs" aria-labelledby="event-signs-heading" className="mt-12 scroll-mt-48 border-t border-border pt-6">
      <h2 id="event-signs-heading" className="text-2xl font-semibold">Event signs · Tailgate look · arches, wayfinding &amp; table wraps</h2>
      <p className="mt-2 text-sm text-muted-foreground">All event signs now follow Chris’s Tailgate / Portón live file, in dark or light grounds, the official shield placed unchanged, Bowl heading lettering (Barlow Condensed Bold Italic), English and Spanish. Made in Element; lettering is outlined so it prints exactly. Not approved press masters; sizes marked “estimated” must be confirmed with the vendor.</p>
      <article className="mt-6 border-b border-border pb-6">
        <div className="rounded-md bg-muted p-4"><img src={LIVE.png} alt={LIVE.title} loading="lazy" className="w-full" /></div>
        <h3 className="mt-3 text-lg font-semibold">{LIVE.title}</h3>
        <p className="text-sm text-muted-foreground">{LIVE.wIn} × {LIVE.hIn} in — the style reference for every sign below. Supplied original, unchanged.</p>
        <div className="mt-3 flex flex-wrap gap-2"><Button asChild size="sm"><a href={LIVE.ai} download="tailgate_start2.ai"><Download aria-hidden />Illustrator live file (.ai)</a></Button></div>
      </article>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2" role="group" aria-label="Sign look">
        <div className="flex gap-2"><span className="self-center text-sm font-medium">Ground</span>{opt(ground === "dark", "Dark", () => setGround("dark"))}{opt(ground === "light", "Light", () => setGround("light"))}{opt(ground === "flag", "Feather flag", () => setGround("flag"))}</div>
        <div className="flex gap-2"><span className="self-center text-sm font-medium">Footer frame</span>{opt(!footer, "None", () => setFooter(false))}{opt(footer, "Gold frame + footer", () => setFooter(true))}</div>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">Lettering is slanted with a sky-blue drop shadow. The footer frame adds a gold keyline, the official CBS Sports Network mark and SANJUANBOWL.COM (Ticketera is not in the build yet). Dark ground uses the white-outline shield; light ground uses the full-colour shield. Feather flag carries the look of Chris’s feather flags (flag sky blue, white lettering, white and gold diagonal stripes over a navy corner) across the tailgate and VIP signs, with the full-colour shield.</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {SJB_EVENT_SIGNS.map((sign) => ({ ...sign, ...sign.look(ground, footer) })).map((s) => (
          <article key={s.slug} className="border-b border-border pb-6">
            <div className="flex items-center justify-center rounded-md bg-muted p-4"><img src={s.png} alt={s.title} loading="lazy" className="max-h-72 w-auto" /></div>
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.wIn} × {s.hIn} in{s.workingSize ? " · estimated size" : ""} — {"supplied" in s && s.supplied ? "Chris’s supplied file, unchanged. Same for every look option." : s.note}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.pdf && <Button asChild size="sm"><a href={s.pdf} download={`${s.file}.pdf`}><Download aria-hidden />Illustrator PDF</a></Button>}
              {s.canvaUrl && <Button asChild size="sm" variant="outline"><a href={s.canvaUrl} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden />Open in Canva</a></Button>}
              {s.svg && <Button asChild size="sm" variant="outline"><a href={s.svg} download={`${s.file}.svg`}><Download aria-hidden />SVG</a></Button>}
              <Button asChild size="sm" variant="outline"><a href={s.png} download={`${s.file}.png`}><Download aria-hidden />PNG preview</a></Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
