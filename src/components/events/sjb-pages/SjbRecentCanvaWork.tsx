// Recent Bowl Canva work: visual examples with downloads and live Canva links.
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_RECENT_CANVA, type SjbRecentArea } from "@/lib/sjb-recent-canva";
import { downloadCleanSjbSocial } from "@/lib/sjb-social-download";
import { useState } from "react";
import { SjbArtworkStatus } from "./SjbArtworkStatus";

export function SjbRecentCanvaWork({ area, title, id }: { area: SjbRecentArea; title: string; id: string }) {
  const designs = SJB_RECENT_CANVA.filter((d) => d.area === area);
  const [expanded, setExpanded] = useState(false);
  const shown = area === "social" && !expanded ? designs.slice(0, 2) : designs;
  return (
    <section id={id} className="mt-10 scroll-mt-48 space-y-5 border-t border-border pt-6" aria-labelledby={`${id}-heading`}>
      <div>
        <h2 id={`${id}-heading`} className="text-2xl font-semibold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">Exports of the live Canva files with AI tags removed. Edit the artwork in Canva; these pictures are previews, not print-ready files.</p>
      </div>
      {shown.map((d) => (
        <article key={d.id} className="space-y-3" data-canva-design={d.id}>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{d.title}</h3>
              <SjbArtworkStatus status="saved" className="mt-1" />
              <p className="text-xs text-muted-foreground">{d.kind} · {d.size} · {d.pages.length} {d.pages.length === 1 ? "page" : "pages"}</p>
            </div>
            <Button asChild variant="outline" size="sm"><a href={d.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink />Open in Canva</a></Button>
          </div>
          <ul className={`grid gap-4 ${d.pages.length > 1 && !/× (70|200|960) px/.test(d.size) ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"}`}>
            {d.pages.map((p) => (
              <li key={p.download} className="overflow-hidden rounded-lg border border-border bg-background">
                <a href={p.image} target="_blank" rel="noreferrer" className="block bg-muted p-2">
                  <img src={p.image} alt={`${d.title} — ${p.label}`} loading="lazy" className="mx-auto max-h-80 w-full object-contain" />
                </a>
                <div className="flex items-center justify-between gap-2 p-2">
                  <span className="text-xs font-medium text-foreground">{p.label}</span>
                  <Button asChild variant="link" size="sm"><a href={p.image} download={p.download} onClick={event => downloadCleanSjbSocial(event, p.image, p.download)} aria-label={`Download ${d.title} ${p.label}`}><Download className="size-3.5" aria-hidden />PNG</a></Button>
                </div>
              </li>
            ))}
          </ul>
        </article>
      ))}
      {area === "social" && designs.length > 2 && <Button variant="outline" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? "Show fewer recent sets" : `View all ${designs.length} recent sets`}</Button>}
    </section>
  );
}
