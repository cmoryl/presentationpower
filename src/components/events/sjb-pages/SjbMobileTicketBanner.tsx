import { useFollowSjbLang } from "@/lib/sjb-language";
import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_MOBILE_TICKET_BANNER, SJB_MOBILE_TICKET_BANNER_DESCRIPTION, SJB_MOBILE_TICKET_BANNER_NOTE, SJB_MOBILE_TICKET_BANNER_RELEASE, SJB_MOBILE_TICKET_BANNER_SVG_NOTE, SJB_MOBILE_TICKET_BANNER_TITLE, SJB_MOBILE_TICKET_BANNER_ZIP } from "@/lib/sjb-ticketera-sizes";

/** Approved Ticketera digital-ticket header strip; always listed first among Ticketera sizes. */
export function SjbMobileTicketBanner() {
  const [lang, setLang] = useState<"en" | "es">("en");
  useFollowSjbLang(setLang);
  const items = SJB_MOBILE_TICKET_BANNER.filter(i => i.lang === lang);
  return <section id="mobile-ticket-banner" aria-labelledby="mobile-ticket-banner-heading" className="mb-10 scroll-mt-48 space-y-4">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-2">
        <p className="inline-flex rounded-sm bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">{SJB_MOBILE_TICKET_BANNER_RELEASE.label} · {SJB_MOBILE_TICKET_BANNER_RELEASE.version}</p>
        <h2 id="mobile-ticket-banner-heading" className="text-xl font-semibold">{SJB_MOBILE_TICKET_BANNER_TITLE}</h2>
        <p className="max-w-3xl text-sm text-muted-foreground">The image strip at the top of a ticket holder’s Ticketera digital ticket — not a tickets-on-sale ad. {SJB_MOBILE_TICKET_BANNER_DESCRIPTION}</p>
      </div>
      <Button asChild size="sm"><a href={SJB_MOBILE_TICKET_BANNER_ZIP.url} download={SJB_MOBILE_TICKET_BANNER_ZIP.download}><Download className="size-4" />Download all (zip)</a></Button>
    </div>
    <p role="note" className="border-l-4 border-primary bg-muted p-3 text-sm">{SJB_MOBILE_TICKET_BANNER_NOTE}</p>
    <div role="group" aria-label="Mobile ticket banner language" className="flex gap-2">{(["en", "es"] as const).map(l => <Button key={l} size="sm" variant={lang === l ? "default" : "outline"} aria-pressed={lang === l} onClick={() => setLang(l)}>{l === "en" ? "English" : "Español"}</Button>)}</div>
    <ul className="grid gap-6 md:grid-cols-2">{items.map(i => <li key={i.id} className="flex flex-col gap-3 rounded-md border border-border bg-card p-3">
      <a href={i.image2x} target="_blank" rel="noopener noreferrer" className="block bg-muted p-2" aria-label={`Open ${i.label} ${lang === "en" ? "English" : "Español"} at @2x`}><img src={i.image} srcSet={`${i.image} 1x, ${i.image2x} 2x`} width={i.w} height={i.h} alt={`Mobile ticket banner · ${i.label} · ${lang === "en" ? "English" : "Español"}`} loading="lazy" className="h-auto w-full object-contain" style={{ aspectRatio: `${i.w} / ${i.h}` }} /></a>
      <p className="text-sm"><strong>{i.label}</strong><span className="block text-xs text-muted-foreground">{lang === "en" ? "English" : "Español"} · {i.w.toLocaleString()} × {i.h} px · @2x {(i.w * 2).toLocaleString()} × {i.h * 2}</span></p>
      <div className="flex flex-wrap gap-2">
        <Button asChild size="sm" variant="outline"><a href={i.image} download={i.download}><Download className="size-4" />PNG</a></Button>
        <Button asChild size="sm" variant="outline"><a href={i.image2x} download={i.download.replace(".png", "@2x.png")}><Download className="size-4" />@2x</a></Button>
        {i.svg ? <Button asChild size="sm" variant="outline"><a href={i.svg} download={i.download.replace(".png", ".svg")}><Download className="size-4" />SVG</a></Button> : <Button size="sm" variant="outline" disabled title="Layered SVG coming in the next upload"><Download className="size-4" />SVG · coming</Button>}
      </div>
      <p className="text-xs text-muted-foreground">{SJB_MOBILE_TICKET_BANNER_SVG_NOTE}</p>
    </li>)}</ul>
  </section>;
}
