import { useSjbIsAdmin, isSjbPrivateUrl } from "@/components/events/SjbPrivateAssets";
import { ArrowDown, Download, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Button } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { SJB_EXPRESSION_TIERS } from "@/lib/san-juan-bowl";
import { sjbProductionWorkstreams } from "@/lib/sjb-workstreams";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_BUS_WRAP_REFERENCES, SJB_PRODUCTION_PRINT_MATERIALS, SJB_PRODUCTION_VISUALS } from "@/lib/sjb-production-visuals";
import { ProductionVisuals } from "./ProductionVisuals";
import { SJB_CREATOR_ZONE_DEMOS } from "@/lib/sjb-creator-zone-demos";
import { MarketingImages } from "./MarketingImages";
import { CreatorZoneKits } from "./CreatorZoneKits";
import { ElGranComboMaterials } from "./ElGranComboMaterials";
import { MykeTowersMaterials } from "./MykeTowersMaterials";
import { SJB_BUS_WINDOW_PACKAGE } from "@/lib/sjb-bus-windows";
import { BarTakeoverVideos, ScreenLoopAnimations } from "./ScreenLoopAnimations";
import { SJB_CREATOR_ZONE_KIT_OVERVIEWS } from "@/lib/sjb-creator-zone-kits";
import { SjbArtworkStatus } from "./SjbArtworkStatus";
import { GiftCertificate } from "./GiftCertificate";
import { EventSigns } from "./EventSigns";
import { HotelElevators } from "./HotelElevators";

export function ProductionPage() {
  const isAdmin = useSjbIsAdmin();
  const userId = useSessionUser();
  const hash = useRouterState({ select: (state) => state.location.hash });
  // Cross-page menu links can arrive before the confirmed session renders the target.
  useEffect(() => {
    if (!userId || !hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [userId, hash]);
  if (!userId) return null;
  return (
    <SjbShell>
      <main className="mx-auto max-w-6xl px-6 py-10 text-foreground">
        <h1 className="text-3xl font-semibold">Production register</h1>
        <p className="mt-2 text-sm text-muted-foreground">Internal · Designer live files, standing direction and open production items.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3"><SjbArtworkStatus status="live" /><SjbArtworkStatus status="in progress" /><SjbArtworkStatus status="concept" /><span className="text-xs text-muted-foreground">File status is not designer or vendor approval.</span></div>
        <nav aria-label="Production sections" className="mt-6 flex flex-wrap gap-2">
          {SJB_EXPRESSION_TIERS.map((tier) => <Button key={tier.tier} asChild variant="outline" size="sm"><a href={`#production-tier-${tier.tier}`}>Tier {tier.tier} · {tier.name}</a></Button>)}
          <Button asChild variant="outline" size="sm"><a href="#print-materials">Print Materials</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#hotel-elevators">Sonesta elevators</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#screen-loops">Screen-loop animations</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#bar-takeovers">Bar takeover videos</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#creator-zone-references">Creator Zone &amp; next-year references</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#bowl-marketing-images">Marketing images</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#el-gran-combo">El Gran Combo · Pre-game</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#myke-towers">Myke Towers · Halftime</a></Button>
        </nav>
        <section id="creator-zone-references" aria-labelledby="creator-zone-references-heading" className="mt-8 scroll-mt-48 border-y border-border py-6">
          <h2 id="creator-zone-references-heading" className="text-2xl font-semibold">Creator Zone &amp; next-year references</h2>
          <p className="mt-2 text-sm text-muted-foreground">Concepts and reusable source files — separate from this year’s production artwork. Creator Zone concepts are not assigned to a future year; bus-wrap studies are next-year references only.</p>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {[
              { hash: "creator-zone-demos", title: "Creator Zone · Walls & backdrops", status: "DEMO REFERENCES", detail: "Six interactive wall demos and five backdrop / scene references, with Canva links.", image: SJB_CREATOR_ZONE_DEMOS[0]?.visuals[0]?.image },
              { hash: "creator-zone-kits", title: "Creator Zone · Editable booth kits", status: "TEST COMPS · NOT APPROVED", detail: "Twelve Football and Fun kits, sixty piece previews and original AI / SVG source packs.", image: SJB_CREATOR_ZONE_KIT_OVERVIEWS[0]?.image },
              { hash: "bus-wrap-references", title: "Next year · Bus-wrap studies", status: "FUTURE REFERENCE ONLY", detail: "Four supplied examples. Not this year’s bus-window print package or approved future artwork.", image: SJB_BUS_WRAP_REFERENCES[0]?.image },
            ].filter((reference) => isAdmin || !reference.hash.startsWith("creator-zone")).map((reference) => <article key={reference.hash} className="min-w-0">
              <p className="mb-2 border-l-4 border-primary pl-3 text-xs font-semibold text-foreground">{reference.status}</p>
              <Button asChild variant="ghost" className="aspect-[5/3] h-auto w-full overflow-hidden rounded-md border border-border bg-muted p-2"><a href={`#${reference.hash}`} aria-label={`View ${reference.title}`}>{reference.image && <img src={reference.image} alt={reference.title} className="h-full w-full object-contain" />}</a></Button>
              <h3 className="mt-3 text-lg font-semibold">{reference.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{reference.detail}</p>
              <Button asChild variant="outline" size="sm" className="mt-3"><a href={`#${reference.hash}`}><ArrowDown aria-hidden />View examples &amp; files</a></Button>
            </article>)}
          </div>
          <Button asChild variant="outline" size="sm" className="mt-5"><a href="#creator-zone">Creator Zone · Designer direction &amp; live sources<ArrowDown aria-hidden /></a></Button>
        </section>
        <div className="mt-10"><MarketingImages /></div>
        <div className="mt-10"><ElGranComboMaterials /></div>
        <div className="mt-10"><MykeTowersMaterials /></div>
        {SJB_EXPRESSION_TIERS.map((tier) => (
          <section key={tier.tier} aria-labelledby={`production-tier-${tier.tier}`} className="mt-10">
            <h2 id={`production-tier-${tier.tier}`} className="scroll-mt-48 border-b border-border pb-3 text-xl font-semibold">Tier {tier.tier} · {tier.name}</h2>
            <div className="divide-y divide-border">
              {sjbProductionWorkstreams(isAdmin).filter((work) => work.tier === tier.tier).map((work) => (
                <article key={work.id} id={work.id} className="scroll-mt-48 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{work.name}</h3>
                    <div className="flex flex-wrap items-center gap-2"><SjbArtworkStatus status={work.status} /><time className="text-sm text-muted-foreground" dateTime={work.updated}>{work.updated}</time></div>
                  </div>
                  <p className="mt-2 break-words text-sm text-muted-foreground">{work.liveFile.label}</p>
                  {work.liveFile.url && <Button asChild variant="outline" size="sm" className="mt-2"><a href={work.liveFile.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live file</a></Button>}
                  {work.links?.length ? <div className="mt-3 flex flex-wrap gap-2">{work.links.map((link) => <Button key={link.url} asChild variant="outline" size="sm"><a href={link.url} {...(link.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}><ExternalLink aria-hidden />{link.label}</a></Button>)}</div> : null}
                  {work.id === "bus-wraps" && <div className="mt-4"><Button asChild variant="outline" size="sm"><a href={SJB_BUS_WINDOW_PACKAGE.url} download={SJB_BUS_WINDOW_PACKAGE.filename}><Download aria-hidden />Download current bus-window package · ZIP</a></Button><p className="mt-2 text-sm text-muted-foreground">This year’s supplied package: three bus-pair layouts, 49 full-size panel PDFs and printer instructions. Originals unchanged; review the open release checks below before printing.</p></div>}
                  {work.id === "hotel-elevators" ? <HotelElevators /> : work.id === "screen-loops" ? <><ScreenLoopAnimations /><BarTakeoverVideos /></> : <ProductionVisuals layout={work.id === "feather-flags" ? "portrait" : work.id === "bus-wraps" ? "wide" : "standard"} visuals={(SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === work.id)?.visuals ?? []).filter((v) => isAdmin || (work.id !== "creator-zone" && !isSjbPrivateUrl(v.image)))} missing={SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === work.id)?.missing ?? null} />}
                  {work.id === "creator-zone" && isAdmin && <CreatorZoneKits />}
                  {work.id === "bus-wraps" && <section id="bus-wrap-references" aria-labelledby="bus-wrap-references-heading" className="mt-8 scroll-mt-48 border-t border-border pt-6">
                    <p className="mb-3 border-l-4 border-primary pl-3 text-sm font-semibold">FUTURE REFERENCE ONLY · NOT THIS YEAR’S PRINT PACKAGE</p>
                    <h4 id="bus-wrap-references-heading" className="text-2xl font-semibold">Next-year references · Bus-wrap studies</h4>
                    <p className="mt-2 text-sm text-muted-foreground">Four supplied examples for possible use next year, not selected or approved production designs. The existing windows-only brief and designer’s live file remain unchanged.</p>
                    <p className="mt-2 text-sm text-muted-foreground">Dates, colours, measurements and claims such as “official” or “production-ready” inside these images belong to the supplied studies; they do not confirm next year’s event details, brand approval or print readiness. Designer sign-off and vehicle-specific vendor templates are still required.</p>
                    <p className="mt-2 text-sm font-medium">Download the unchanged reference images individually below or from each enlarged preview.</p>
                    <ProductionVisuals visuals={SJB_BUS_WRAP_REFERENCES} layout="wide" />
                  </section>}
                  {work.id === "creator-zone" && isAdmin && <section id="creator-zone-demos" aria-labelledby="creator-zone-demos-heading" className="mt-8 scroll-mt-48 border-t border-border pt-6">
                    <p className="mb-3 border-l-4 border-primary pl-3 text-sm font-semibold">DEMO REFERENCES · NOT INSTALLATION PHOTOS OR APPROVED MASTERS</p>
                    <h4 id="creator-zone-demos-heading" className="text-2xl font-semibold">Creator Zone · Wall, backdrop &amp; scene demos</h4>
                    <p className="mt-2 text-sm text-muted-foreground">Existing Canva concepts for future reference, captured December 4, 2026. These are artwork demos, not photographs of a built area; vendor sizes and designer sign-off remain pending.</p>
                    {SJB_CREATOR_ZONE_DEMOS.map((group) => <div key={group.id} className="mt-6"><h5 className="text-lg font-semibold">{group.title}</h5><ProductionVisuals visuals={group.visuals} layout="wide" /></div>)}
                  </section>}
                  <div className="mt-4 grid gap-5 md:grid-cols-3">
                    <WorkItems title="Specifications" items={work.specs} />
                    <WorkItems title="Designer direction" items={work.direction} />
                    <WorkItems title="Open items" items={work.open} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        <EventSigns />
        <section aria-labelledby="print-materials" className="mt-12 border-t border-border pt-6">
          <h2 id="print-materials" className="scroll-mt-48 text-2xl font-semibold">Print Materials</h2>
          <p className="mt-2 text-sm text-muted-foreground">Saved posters, flyers, tabletop pieces, napkins and gift certificates. These PNGs are artwork previews, not press-ready masters; confirm the printer’s specifications in the live source file.</p>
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
        </section>
      </main>
    </SjbShell>
  );
}

function WorkItems({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return <div><h4 className="text-sm font-semibold">{title}</h4><ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">{items.map((item) => <li key={item} className="break-words">{item}</li>)}</ul></div>;
}