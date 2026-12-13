import { SJB_FEATHER_FLAG_SCENES } from "@/lib/sjb-feather-flag-scenes";
import { useSjbIsAdmin, isSjbPrivateUrl } from "@/components/events/SjbPrivateAssets";
import { ArrowDown, Download, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Button } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { SJB_PRODUCTION_GROUPS, sjbProductionWorkstreams } from "@/lib/sjb-workstreams";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_BUS_WRAP_REFERENCES, SJB_PRODUCTION_PRINT_MATERIALS, SJB_PRODUCTION_VISUALS } from "@/lib/sjb-production-visuals";
import { ProductionVisuals } from "./ProductionVisuals";
import { SjbWorkDetails } from "./SjbWorkDetails";
import { MykeTowersMaterials } from "./MykeTowersMaterials";
import { SJB_BUS_WINDOW_PACKAGE } from "@/lib/sjb-bus-windows";
import { TailgateAreaSummary } from "./TailgateAreaSummary";
import { OnFieldScreenBrief } from "./OnFieldScreenBrief";
import { BarTakeoverVideos, ScreenLoopAnimations } from "./ScreenLoopAnimations";
import { SjbArtworkStatus } from "./SjbArtworkStatus";
import { GiftCertificate } from "./GiftCertificate";
import { EventSigns } from "./EventSigns";
import { HotelElevators } from "./HotelElevators";
import { TailgateStageArtwork } from "./TailgateStageArtwork";
import { SjbPlayerCardTemplatesProduction } from "./SjbTeamCards";

export function ProductionPage() {
  const isAdmin = useSjbIsAdmin();
  const userId = useSessionUser();
  const hash = useRouterState({ select: (state) => state.location.hash });
  // Cross-page menu links can arrive before the confirmed session renders the target.
  useEffect(() => {
    if (!hash) return;
    // Artwork above the target keeps loading after the first jump and pushes it away, so
    // re-align while the page settles; stop as soon as the reader scrolls or presses a key.
    const align = () => document.getElementById(hash)?.scrollIntoView({ block: "start", behavior: "instant" });
    let frame = requestAnimationFrame(align);
    const observer = new ResizeObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(align); });
    observer.observe(document.body);
    const stop = () => { observer.disconnect(); clearTimeout(timer); for (const type of events) window.removeEventListener(type, stop); };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    for (const type of events) window.addEventListener(type, stop, { passive: true });
    const timer = setTimeout(stop, 8000);
    return () => { cancelAnimationFrame(frame); stop(); };
  }, [userId, hash]);
  if (!userId) return <SjbShell><main className="mx-auto max-w-6xl px-6 py-10 text-foreground">
    <header className="sjb-page-intro"><p className="text-sm text-muted-foreground">Designer source files and restricted artwork remain available to authorised staff only.</p></header>
    <nav aria-label="Production sections" className="mt-6 flex flex-wrap gap-2">{SJB_PRODUCTION_GROUPS.map(group => <Button asChild variant="outline" size="sm" key={group.id}><a href={`#${group.id}`}>{group.title}</a></Button>)}</nav>
    {SJB_PRODUCTION_GROUPS.map(group => <section key={group.id} id={group.id} className="mt-10 scroll-mt-48"><h2 className="border-b border-border pb-3 text-2xl font-semibold">{group.title}</h2>{group.workstreams.flatMap(id => sjbProductionWorkstreams(false).filter(work => work.id === id)).map(work => <article key={work.id} id={work.id} className="scroll-mt-48 border-b border-border py-6"><h3 className="text-lg font-semibold">{work.name}</h3><SjbArtworkStatus status={work.status} />{work.id === "tailgate-dimensions" ? <TailgateAreaSummary /> : <SjbWorkDetails className="mt-4" groups={[{ title: "Specifications", items: work.specs }, { title: "Designer direction", items: work.direction }, { title: "Open items", items: work.open }]} />}</article>)}</section>)}
    {['event-signs', 'hotel-elevators', 'bar-takeovers', 'myke-towers', 'gift-certificate-files', 'team-trifold', 'player-card-templates', 'creator-zone-references', 'el-gran-combo'].map(id => <section key={id} id={id} className="mt-8 scroll-mt-48"><h2 className="text-lg font-semibold">{id.replaceAll('-', ' ')}</h2><p className="mt-2 text-sm text-muted-foreground">Restricted files remain available to authorised staff.</p></section>)}
  </main></SjbShell>;
  return (
    <SjbShell>
      <main className="mx-auto max-w-6xl px-6 py-10 text-foreground">
        <header className="sjb-page-intro"><p className="text-sm text-muted-foreground">Internal · Designer live files, standing direction and open production items.</p></header>
        <div className="mt-4 flex flex-wrap items-center gap-3"><SjbArtworkStatus status="live" /><SjbArtworkStatus status="in progress" /><SjbArtworkStatus status="concept" /><span className="text-xs text-muted-foreground">File status is not designer or vendor approval.</span></div>
        <nav aria-label="Production sections" className="mt-6 flex flex-wrap gap-2">
          {SJB_PRODUCTION_GROUPS.map((group) => <Button key={group.id} asChild variant="outline" size="sm"><a href={`#${group.id}`}>{group.title}</a></Button>)}
          <Button asChild variant="outline" size="sm"><a href="#event-signs">Wayfinding &amp; registration tables</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#hotel-elevators">Sonesta elevators</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#player-card-templates">Player card templates</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#screen-loops">Screen-loop animations</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#bar-takeovers">Bar takeover videos</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#creator-zone-references">Next-year references</a></Button>
          <Button asChild variant="outline" size="sm"><a href="/events/san-juan-bowl/creator-zone">Creator Zone · Influencer concepts</a></Button>
          <Button asChild variant="outline" size="sm"><Link to="/events/san-juan-bowl/tailgate" hash="el-gran-combo">El Gran Combo · Pre-game</Link></Button>
          <Button asChild variant="outline" size="sm"><a href="#myke-towers">Myke Towers · Halftime</a></Button>
        </nav>
        {SJB_PRODUCTION_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`${group.id}-heading`} id={group.id} className="mt-10 scroll-mt-48">
            <h2 id={`${group.id}-heading`} className="border-b border-border pb-3 text-2xl font-semibold">{group.title}</h2>
            <div className="divide-y divide-border">
              {group.workstreams.flatMap((id) => sjbProductionWorkstreams(isAdmin).filter((work) => work.id === id)).map((work) => (
                <article key={work.id} id={work.id} className="scroll-mt-48 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div><p className="text-xs font-medium text-muted-foreground">Tier {work.tier}</p><h3 className="mt-1 text-lg font-semibold">{work.name}</h3></div>
                    <div className="flex flex-wrap items-center gap-2"><SjbArtworkStatus status={work.status} /><time className="text-sm text-muted-foreground" dateTime={work.updated}>{work.updated}</time></div>
                  </div>
                  <p className="mt-2 break-words text-sm text-muted-foreground">{work.liveFile.label}</p>
                  {work.id !== "tailgate-dimensions" && work.liveFile.url && <Button asChild variant="outline" size="sm" className="mt-2"><a href={work.liveFile.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live file</a></Button>}
                  {work.id !== "tailgate-dimensions" && work.links?.length ? <div className="mt-3 flex flex-wrap gap-2">{work.links.map((link) => <Button key={link.url} asChild variant="outline" size="sm"><a href={link.url} {...(link.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}><ExternalLink aria-hidden />{link.label}</a></Button>)}</div> : null}
                  {work.id === "bus-wraps" && <div className="mt-4"><Button asChild variant="outline" size="sm"><a href={SJB_BUS_WINDOW_PACKAGE.url} download={SJB_BUS_WINDOW_PACKAGE.filename}><Download aria-hidden />Download current bus-window package · ZIP</a></Button><p className="mt-2 text-sm text-muted-foreground">This year’s supplied package: three bus-pair layouts, 49 full-size panel PDFs and printer instructions. Originals unchanged; review the open release checks below before printing.</p></div>}
                  {work.id === "tailgate-dimensions" ? <TailgateStageArtwork /> : work.id === "hotel-elevators" ? <HotelElevators /> : <ProductionVisuals layout={work.id === "feather-flags" ? "portrait" : work.id === "bus-wraps" ? "wide" : "standard"} visuals={(SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === work.id)?.visuals ?? []).filter((v) => isAdmin || (work.id !== "creator-zone" && !isSjbPrivateUrl(v.image)))} missing={SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === work.id)?.missing ?? null} />}
                  {work.id === "feather-flags" && <section id="feather-flag-scenes" data-feather-flag-scenes className="mt-6 scroll-mt-48"><h4 className="text-base font-semibold">{SJB_FEATHER_FLAG_SCENES.title}</h4><p className="mt-2 max-w-4xl text-sm text-muted-foreground">{SJB_FEATHER_FLAG_SCENES.note}</p><ProductionVisuals layout="wide" visuals={SJB_FEATHER_FLAG_SCENES.scenes.map((scene) => ({ label: scene.label, image: scene.image, source: `${SJB_FEATHER_FLAG_SCENES.sizeLabel} · Supplied flag designs · Visualisation only`, download: scene.file, downloadLabel: "Scene JPG" }))} /></section>}
                  {work.id === "halftime-on-field-screens" && <div className="mt-5"><OnFieldScreenBrief /></div>}
                  {work.id === "screen-loops" && <div id="bar-takeovers" className="mt-6 scroll-mt-48 space-y-6"><ScreenLoopAnimations /><BarTakeoverVideos /></div>}
                  {work.id === "bus-wraps" && <section id="bus-wrap-references" aria-labelledby="bus-wrap-references-heading" className="mt-8 scroll-mt-48 border-t border-border pt-6">
                    <p className="mb-3 border-l-4 border-primary pl-3 text-sm font-semibold">FUTURE REFERENCE ONLY · NOT THIS YEAR’S PRINT PACKAGE</p>
                    <h4 id="bus-wrap-references-heading" className="text-2xl font-semibold">Next-year references · Bus-wrap studies</h4>
                    <p className="mt-2 text-sm text-muted-foreground">Four supplied examples for possible use next year, not selected or approved production designs. The existing windows-only brief and designer’s live file remain unchanged.</p>
                    <p className="mt-2 text-sm text-muted-foreground">Dates, colours, measurements and claims such as “official” or “production-ready” inside these images belong to the supplied studies; they do not confirm next year’s event details, brand approval or print readiness. Designer sign-off and vehicle-specific vendor templates are still required.</p>
                    <p className="mt-2 text-sm font-medium">Download the unchanged reference images individually below or from each enlarged preview.</p>
                    <ProductionVisuals visuals={SJB_BUS_WRAP_REFERENCES} layout="wide" />
                  </section>}
                  {work.id !== "tailgate-dimensions" && <SjbWorkDetails className="mt-4" groups={[{ title: "Specifications", items: work.specs }, { title: "Designer direction", items: work.direction }, { title: "Open items", items: work.open }]} />}
                </article>
              ))}
            </div>
            {group.id === "production-signage" && <EventSigns />}
            {group.id === "print-materials" && <>
              <p className="mt-6 text-sm text-muted-foreground">Saved artwork previews are not press-ready masters; confirm the printer’s specifications in the live source file.</p>
          {SJB_PRODUCTION_PRINT_MATERIALS.map((material) => (
            <article key={material.id} id={`print-${material.id}`} className="mt-6 scroll-mt-48 border-b border-border pb-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><h3 className="text-lg font-semibold">{material.title}</h3><p className="mt-1 text-sm text-muted-foreground">{material.size}</p></div>
                <Button asChild variant="outline" size="sm"><a href={material.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open in Canva</a></Button>
              </div>
              <ProductionVisuals visuals={material.visuals} />
            </article>
          ))}
          <div className="mt-8"><GiftCertificate /></div>
            </>}
          </section>
        ))}
        <section id="performance-materials" aria-labelledby="performance-materials-heading" className="mt-12 scroll-mt-48">
          <h2 id="performance-materials-heading" className="text-2xl font-semibold">Pre-game &amp; halftime performances</h2>
          <div id="el-gran-combo" className="mt-6 scroll-mt-48"><Button asChild variant="outline"><Link to="/events/san-juan-bowl/tailgate" hash="el-gran-combo">El Gran Combo materials · Open Tailgate area<ExternalLink aria-hidden /></Link></Button></div>
          <div className="mt-10"><MykeTowersMaterials /></div>
        </section>
        <SjbPlayerCardTemplatesProduction />
        <section id="creator-zone-references" aria-labelledby="creator-zone-references-heading" className="mt-8 scroll-mt-48 border-y border-border py-6">
          <h2 id="creator-zone-references-heading" className="text-2xl font-semibold">Next-year references</h2>
          <p className="mt-2 text-sm text-muted-foreground">Bus-wrap studies for next year only. Social media influencer (Creator Zone) concepts now have their own page.</p>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {[
              { hash: "bus-wrap-references", title: "Next year · Bus-wrap studies", status: "FUTURE REFERENCE ONLY", detail: "Four supplied examples. Not this year’s bus-window print package or approved future artwork.", image: SJB_BUS_WRAP_REFERENCES[0]?.image },
            ].map((reference) => <article key={reference.hash} className="min-w-0">
              <p className="mb-2 border-l-4 border-primary pl-3 text-xs font-semibold text-foreground">{reference.status}</p>
              <Button asChild variant="ghost" className="aspect-[5/3] h-auto w-full overflow-hidden rounded-md border border-border bg-muted p-2"><a href={`#${reference.hash}`} aria-label={`View ${reference.title}`}>{reference.image && <img src={reference.image} alt={reference.title} className="h-full w-full object-contain" />}</a></Button>
              <h3 className="mt-3 text-lg font-semibold">{reference.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{reference.detail}</p>
              <Button asChild variant="outline" size="sm" className="mt-3"><a href={`#${reference.hash}`}><ArrowDown aria-hidden />View examples &amp; files</a></Button>
            </article>)}
          </div>
          <Button asChild variant="outline" size="sm" className="mt-5"><a href="/events/san-juan-bowl/creator-zone">Creator Zone · Influencer concepts page<ExternalLink aria-hidden /></a></Button>
        </section>

      </main>
    </SjbShell>
  );
}
