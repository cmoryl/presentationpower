import { Download, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Button } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { SJB_EXPRESSION_TIERS } from "@/lib/san-juan-bowl";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_BUS_WRAP_REFERENCES, SJB_PRODUCTION_PRINT_MATERIALS, SJB_PRODUCTION_VISUALS } from "@/lib/sjb-production-visuals";
import { ProductionVisuals } from "./ProductionVisuals";
import { SJB_CREATOR_ZONE_DEMOS } from "@/lib/sjb-creator-zone-demos";
import { MarketingImages } from "./MarketingImages";
import { CreatorZoneKits } from "./CreatorZoneKits";
import { ElGranComboMaterials } from "./ElGranComboMaterials";
import { SJB_BUS_WINDOW_PACKAGE } from "@/lib/sjb-bus-windows";
import { ScreenLoopAnimations } from "./ScreenLoopAnimations";

export function ProductionPage() {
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
        <nav aria-label="Production sections" className="mt-6 flex flex-wrap gap-2">
          {SJB_EXPRESSION_TIERS.map((tier) => <Button key={tier.tier} asChild variant="outline" size="sm"><a href={`#production-tier-${tier.tier}`}>Tier {tier.tier} · {tier.name}</a></Button>)}
          <Button asChild variant="outline" size="sm"><a href="#print-materials">Print Materials</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#screen-loops">Screen-loop animations</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#creator-zone-demos">Creator Zone demos</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#creator-zone-kits">Creator Zone editable kits</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#bus-wrap-references">Bus wrap references</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#bowl-marketing-images">Marketing images</a></Button>
          <Button asChild variant="outline" size="sm"><a href="#el-gran-combo">El Gran Combo · Pre-game</a></Button>
        </nav>
        <div className="mt-10"><MarketingImages /></div>
        <div className="mt-10"><ElGranComboMaterials /></div>
        {SJB_EXPRESSION_TIERS.map((tier) => (
          <section key={tier.tier} aria-labelledby={`production-tier-${tier.tier}`} className="mt-10">
            <h2 id={`production-tier-${tier.tier}`} className="scroll-mt-48 border-b border-border pb-3 text-xl font-semibold">Tier {tier.tier} · {tier.name}</h2>
            <div className="divide-y divide-border">
              {SJB_WORKSTREAMS.filter((work) => work.tier === tier.tier).map((work) => (
                <article key={work.id} id={work.id} className="scroll-mt-48 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{work.name}</h3>
                    <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">{work.status}</span> · <time dateTime={work.updated}>{work.updated}</time></p>
                  </div>
                  <p className="mt-2 break-words text-sm text-muted-foreground">{work.liveFile.label}</p>
                  {work.liveFile.url && <Button asChild variant="outline" size="sm" className="mt-2"><a href={work.liveFile.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live file</a></Button>}
                  {work.links?.length ? <div className="mt-3 flex flex-wrap gap-2">{work.links.map((link) => <Button key={link.url} asChild variant="outline" size="sm"><a href={link.url} {...(link.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}><ExternalLink aria-hidden />{link.label}</a></Button>)}</div> : null}
                  {work.id === "bus-wraps" && <div className="mt-4"><Button asChild variant="outline" size="sm"><a href={SJB_BUS_WINDOW_PACKAGE.url} download={SJB_BUS_WINDOW_PACKAGE.filename}><Download aria-hidden />Download current bus-window package · ZIP</a></Button><p className="mt-2 text-sm text-muted-foreground">This year’s supplied package: three bus-pair layouts, 49 full-size panel PDFs and printer instructions. Originals unchanged; review the open release checks below before printing.</p></div>}
                  {work.id === "screen-loops" ? <ScreenLoopAnimations /> : <ProductionVisuals layout={work.id === "feather-flags" ? "portrait" : work.id === "bus-wraps" ? "wide" : "standard"} visuals={SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === work.id)?.visuals ?? []} missing={SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === work.id)?.missing ?? null} />}
                  {work.id === "creator-zone" && <CreatorZoneKits />}
                  {work.id === "bus-wraps" && <section id="bus-wrap-references" aria-labelledby="bus-wrap-references-heading" className="mt-8 scroll-mt-48 border-t border-border pt-6">
                    <h4 id="bus-wrap-references-heading" className="text-xl font-semibold">Bus wraps · Next-year references</h4>
                    <p className="mt-2 text-sm text-muted-foreground">Four supplied examples for possible use next year, not selected or approved production designs. The existing windows-only brief and designer’s live file remain unchanged.</p>
                    <p className="mt-2 text-sm text-muted-foreground">Dates, colours, measurements and claims such as “official” or “production-ready” inside these images belong to the supplied studies; they do not confirm next year’s event details, brand approval or print readiness. Designer sign-off and vehicle-specific vendor templates are still required.</p>
                    <ProductionVisuals visuals={SJB_BUS_WRAP_REFERENCES} layout="wide" />
                  </section>}
                  {work.id === "creator-zone" && <section id="creator-zone-demos" aria-labelledby="creator-zone-demos-heading" className="mt-8 scroll-mt-48 border-t border-border pt-6">
                    <h4 id="creator-zone-demos-heading" className="text-xl font-semibold">Creator Zone · Demo references</h4>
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
        <section aria-labelledby="print-materials" className="mt-12 border-t border-border pt-6">
          <h2 id="print-materials" className="scroll-mt-48 text-2xl font-semibold">Print Materials</h2>
          <p className="mt-2 text-sm text-muted-foreground">Saved posters, flyers, tabletop pieces and napkins. These PNGs are artwork previews, not press-ready masters; confirm the printer’s specifications in the live source file.</p>
          {SJB_PRODUCTION_PRINT_MATERIALS.map((material) => (
            <article key={material.id} id={`print-${material.id}`} className="mt-6 scroll-mt-48 border-b border-border pb-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><h3 className="text-lg font-semibold">{material.title}</h3><p className="mt-1 text-sm text-muted-foreground">{material.size}</p></div>
                <Button asChild variant="outline" size="sm"><a href={material.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open in Canva</a></Button>
              </div>
              <ProductionVisuals visuals={material.visuals} />
            </article>
          ))}
        </section>
      </main>
    </SjbShell>
  );
}

function WorkItems({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return <div><h4 className="text-sm font-semibold">{title}</h4><ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">{items.map((item) => <li key={item} className="break-words">{item}</li>)}</ul></div>;
}