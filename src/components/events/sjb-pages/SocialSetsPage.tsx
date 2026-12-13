import { useFollowSjbLang } from "@/lib/sjb-language";
import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SjbShell, SjbLink, useSjbShare } from "@/components/events/SjbShare";
import { SJB_SOCIAL_SETS, SJB_SET_USES, SJB_TICKET_SIZES_NOTE, sjbSetUse } from "@/lib/sjb-social-sets";
import { SjbMobileTicketBanner } from "@/components/events/sjb-pages/SjbMobileTicketBanner";
import { SjbVendorPacks } from "@/components/events/sjb-pages/SjbVendorPacks";

export interface SocialSetsPageProps { className?: string }

/** Ad sets organised one per set, then by where each picture is used, in plain words. */
export function SocialSetsPage({ className = "" }: SocialSetsPageProps) {
  const share = useSjbShare();
  const [lang, setLang] = useState<"en" | "es">("en");
  useFollowSjbLang(setLang);
  return <SjbShell><main className={`mx-auto max-w-6xl px-4 py-6 sm:px-6 ${className}`}>
    <h1 className="text-3xl font-bold">Social sets</h1>
    <p className="mt-2 max-w-2xl text-muted-foreground">Each set is one ad made in every size you need. Pick a set, choose a language, then download the picture for the place you're posting.</p>
    <div className="mt-6"><SjbVendorPacks /></div>
    <div role="group" aria-label="Language" className="mt-8 flex gap-2">
      <Button size="sm" variant={lang === "en" ? "default" : "outline"} aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</Button>
      <Button size="sm" variant={lang === "es" ? "default" : "outline"} aria-pressed={lang === "es"} onClick={() => setLang("es")}>Español</Button>
    </div>
    <nav aria-label="Sets" className="mt-6 grid gap-4 sm:grid-cols-2">
      {SJB_SOCIAL_SETS.map(set => <a key={set.id} href={`#set-${set.id}`} className="group flex gap-4 rounded-md border border-border bg-card p-3 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring">
        <img src={set.items.find(item => item.lang === lang)?.image ?? set.cover} alt="" className="h-24 w-24 shrink-0 rounded object-cover" loading="lazy" />
        <span className="min-w-0"><span className="block font-semibold">{set.title}</span><span className="mt-1 block text-sm text-muted-foreground">{set.summary}</span><span className="mt-2 inline-block"><Badge variant="outline">{set.released ? "Ready to post" : "Not ready to post yet"}</Badge></span></span>
      </a>)}
    </nav>
    <div id="ticketing" className="mt-12 border-t border-border pt-8"><SjbMobileTicketBanner /></div>
    {SJB_SOCIAL_SETS.map(set => {
      const items = set.items.filter(i => i.lang === lang);
      return <section key={set.id} id={`set-${set.id}`} aria-labelledby={`set-${set.id}-title`} className="mt-12 scroll-mt-24 border-t border-border pt-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><h2 id={`set-${set.id}-title`} className="text-2xl font-bold">{set.title}</h2><p className="mt-1 text-muted-foreground">{set.summary}</p></div>
          <div className="flex flex-wrap gap-2">
            {set.zip && <Button asChild size="sm"><a href={set.zip} download><Download />Download whole set</a></Button>}
            {!share && <Button asChild size="sm" variant="outline"><a href={set.canvaFolder} target="_blank" rel="noopener noreferrer"><ExternalLink />Open in Canva</a></Button>}
          </div>
        </div>
        <p role="status" className={`mt-4 rounded-md border-l-4 p-3 text-sm font-medium ${set.released ? "border-primary bg-muted" : "border-destructive bg-destructive/10"}`}>
          {set.released ? "Approved — ready to post." : "Still being reviewed — please don't post these yet."} <span className="text-muted-foreground">({set.statusLabel})</span>
        </p>
        {SJB_SET_USES.map(use => {
          const group = items.filter(i => sjbSetUse(i) === use.id);
          if (!group.length) return null;
          return <div key={use.id} className="mt-8">
            <h3 className="text-lg font-semibold">{use.title}</h3>
            <p className="text-sm text-muted-foreground">{use.hint}{use.id === "tickets" ? ` · ${SJB_TICKET_SIZES_NOTE}` : ""}</p>
            <ul className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {group.map(i => <li key={i.id} className="flex flex-col border border-border bg-card">
                <a href={i.image} target="_blank" rel="noopener noreferrer" className="flex h-40 items-center justify-center bg-muted p-2" aria-label={`Open ${i.label} picture`}><img src={i.image} alt={`${set.title}, ${i.label}`} loading="lazy" className="max-h-full max-w-full object-contain" /></a>
                <div className="flex flex-1 flex-col gap-2 p-3"><p className="text-sm font-medium leading-snug">{i.label.split(" · ")[0]}</p><p className="text-xs text-muted-foreground">{i.w} × {i.h} pixels</p>
                  <Button asChild size="sm" variant="outline" className="mt-auto"><a href={i.image} download={i.download}><Download />Download</a></Button></div>
              </li>)}
            </ul>
          </div>;
        })}
      </section>;
    })}
    <p className="mt-12 text-sm text-muted-foreground">Looking for templates, frames or older posts? <SjbLink page="social" className="underline">Go to all social designs</SjbLink>.</p>
  </main></SjbShell>;
}
