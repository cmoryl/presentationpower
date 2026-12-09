import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_MYKE_TOWERS, SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_RELEASE, SJB_MYKE_TOWERS_SOURCE_PHOTOS } from "@/lib/sjb-myke-towers";
import { ProductionVisuals } from "./ProductionVisuals";
import { SjbNotForRelease } from "./SjbNotForRelease";

export function MykeTowersMaterials() {
  const sizes = [...new Set(SJB_MYKE_TOWERS_BILLBOARDS.map((b) => b.label))];
  return (
    <section id="myke-towers" aria-labelledby="myke-towers-heading" className="scroll-mt-48 border-t border-border pt-6 text-foreground" data-export-ignore="true">
      <SjbNotForRelease label={SJB_MYKE_TOWERS_RELEASE.label} className="mb-3" /><p className="text-sm font-medium text-muted-foreground">Halftime performance</p>
      <h2 id="myke-towers-heading" className="mt-2 text-2xl font-semibold">{SJB_MYKE_TOWERS.artist}</h2>
      <p className="mt-2 text-sm text-muted-foreground">Performer and photographs supplied by TransPerfect. The newest photograph arrived December 9, 2026; the December 8 original is retained. Start time, duration, set list and stage plan have not been supplied. No artist approval is recorded here.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm"><a href="/events/san-juan-bowl/billboards#myke-towers-billboards"><ExternalLink aria-hidden />Halftime set on the billboards page</a></Button>
        {SJB_MYKE_TOWERS_SOURCE_PHOTOS.map((photo) => <Button key={photo.supplied} asChild variant="outline" size="sm"><a href={photo.image} download={photo.download}><Download aria-hidden />Source photograph · {photo.width} × {photo.height} · JPEG</a></Button>)}
      </div>

      <h3 className="mt-8 text-lg font-semibold">Design assets</h3>
      <p className="mt-2 text-sm text-muted-foreground">The unchanged supplied performer photographs, newest first. Use them as supplied; no stock or generated performer substitute.</p>
      <div className="max-w-2xl"><ProductionVisuals visuals={SJB_MYKE_TOWERS_SOURCE_PHOTOS} layout="portrait" notForRelease={SJB_MYKE_TOWERS_RELEASE.label} /></div>

      <h3 className="mt-8 text-lg font-semibold">Live Canva designs &amp; examples</h3>
      <p className="mt-2 text-sm text-muted-foreground">Twelve Canva files from TransPerfect's "MT 1080x1080" template look: six sizes in English and Spanish. Pictures are saved exports with hidden metadata removed; open Canva for the live file.</p>
      <div className="mt-3 divide-y divide-border">{sizes.map((size) => {
        const boards = SJB_MYKE_TOWERS_BILLBOARDS.filter((b) => b.label === size);
        const wide = (boards[0]?.w ?? 1) / (boards[0]?.h ?? 1) > 2;
        return <section key={size} aria-label={size} className="py-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-base font-semibold">{size}</h4>
            <div className="flex flex-wrap gap-2">{boards.map((b) => <Button key={b.id} asChild variant="outline" size="sm"><a href={b.edit} target="_blank" rel="noreferrer" aria-label={`Open in Canva · ${size} · ${b.lang === "en" ? "English" : "Spanish"}`}><ExternalLink aria-hidden />Canva · {b.lang === "en" ? "English" : "Spanish"}</a></Button>)}</div>
          </div>
          <div className="[&>div.grid]:lg:grid-cols-2"><ProductionVisuals layout={wide ? "wide" : "standard"} visuals={boards.map((b) => ({ label: `${size} · ${b.lang === "en" ? "English" : "Spanish"}`, image: b.image, download: b.download, source: `${SJB_MYKE_TOWERS_RELEASE.label} · Saved Canva export · ${b.w} × ${b.h} px · December 8, 2026`, sourceUrl: b.edit }))} notForRelease={SJB_MYKE_TOWERS_RELEASE.label} /></div>
        </section>;
      })}</div>
    </section>
  );
}
