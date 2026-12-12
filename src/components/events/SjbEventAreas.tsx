// Focused event-home browsing; destinations and access remain registry-owned.
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/design-system/element";
import { sjbNavPillars } from "@/lib/sjb-nav-pillars";
import { SJB_EVENT, SJB_LOGOS } from "@/lib/san-juan-bowl";
import { SJB_APP_BACKGROUNDS } from "@/lib/sjb-app-backgrounds";
import { SJB_TAILGATE_CONCEPT } from "@/lib/sjb-tailgate-concept";
import { SJB_STEP_REPEAT } from "@/lib/sjb-step-repeat";
import { SJB_APPROVED_SHIRT } from "@/lib/sjb-approved-shirt";
import { SJB_TEAM_ANNOUNCE_POSTS } from "@/lib/sjb-social-reveal";
import { SJB_SELECTED_BILLBOARDS, selectedBillboardScene } from "@/lib/sjb-selected-billboards";
import fieldPlacement from "@/assets/san-juan-bowl/stadium-field-placement.jpg.asset.json";
import coachBoard from "@/assets/sjb-bus-wrap-references/coach-wrap-concept-board.png.asset.json";
import { useSessionUser } from "@/hooks/use-session-user";
import { SjbSectionIcon } from "./SjbSectionIcon";

/** Existing public examples only. Unhosted/restricted area masters have no substitute. */
const AREA_EXAMPLES: Record<string, { images: readonly string[]; caption: string }> = {
  brand: { images: [SJB_LOGOS[0].svg], caption: "Supplied Bowl logo" },
  sponsors: { images: [SJB_STEP_REPEAT.preview], caption: "Step-and-repeat · In review" },
  marketing: { images: SJB_TEAM_ANNOUNCE_POSTS.slice(0, 2).map(post => post.url), caption: "Saved team announcement posts" },
  app: { images: SJB_APP_BACKGROUNDS.map(item => item.image), caption: "App cover & splash · Review artwork" },
  tailgate: { images: [SJB_TAILGATE_CONCEPT.pages.find(page => page.id === "stage")?.image ?? ""], caption: "Designer stage render · Not for print" },
  signage: { images: SJB_SELECTED_BILLBOARDS.slice(0, 1).map(board => selectedBillboardScene(board.id, "day")), caption: "Saved billboard mockup · Illustrative" },
  print: { images: ["/downloads/sjb-gift-certificate/examples/SJB-Gift-Certificate-EN-50-VOID-Example.jpg"], caption: "Gift certificate · VOID example" },
  teams: { images: [SJB_EVENT.away.logo.url, SJB_EVENT.home.logo.url], caption: "Supplied team marks · Approval pending" },
  venue: { images: [fieldPlacement.url], caption: "Supplied field placement · Conceptual" },
  "event-materials": { images: [SJB_APPROVED_SHIRT.preview], caption: "Current supplied matchup shirt" },
  "creator-references": { images: [coachBoard.url], caption: "Supplied bus-wrap study · Future reference" },
  production: { images: [SJB_TAILGATE_CONCEPT.pages.find(page => page.id === "entrance-portal")?.image ?? ""], caption: "Designer entrance render · Not for print" },
  share: { images: [SJB_LOGOS[0].svg, SJB_TEAM_ANNOUNCE_POSTS[0]?.url ?? ""], caption: "Public brand kit & saved artwork" },
};

export function SjbEventAreas() {
  const userId = useSessionUser();
  const pillars = sjbNavPillars(Boolean(userId));
  const [pillarId, setPillarId] = useState("brand");
  const [areaId, setAreaId] = useState<string | null>(null);
  const active = pillars.find(p => p.id === pillarId) ?? pillars[0];
  if (!active) return null;
  const expanded = active.areas.find(area => area.id === areaId);
  return (
    <section aria-labelledby="bowl-areas" className="mt-12">
      <h2 id="bowl-areas" className="text-xl font-semibold text-foreground">Event areas</h2>
      <div role="group" aria-label="Event area categories" className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
        {pillars.map(p => <Button key={p.id} variant="ghost" aria-pressed={active.id === p.id} aria-controls="bowl-area-choices"
          onClick={() => { setPillarId(p.id); setAreaId(null); }}
          className={`h-auto min-h-20 min-w-0 flex-col items-start justify-center gap-2 whitespace-normal border px-3 py-3 text-left ${active.id === p.id ? "border-foreground bg-foreground text-background hover:bg-foreground hover:text-background" : "border-border bg-background text-foreground"}`}>
          <SjbSectionIcon section={p.icon} className="h-5 w-5" />
          <span className="text-xs font-semibold leading-snug">{p.label}</span>
        </Button>)}
      </div>
      <div id="bowl-area-choices" className="mt-6">
        <h3 className="text-base font-semibold">{active.label}</h3>
        <div className="mt-3 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {active.areas.map(area => {
            const example = AREA_EXAMPLES[area.id];
            const images = example?.images.filter(Boolean) ?? [];
            const selected = expanded?.id === area.id;
            return <Button key={area.id} variant="ghost" disabled={area.tools.length === 0} aria-expanded={selected} aria-controls={`bowl-area-links-${area.id}`}
              onClick={() => setAreaId(selected ? null : area.id)}
              className={`group h-auto min-w-0 flex-col items-stretch gap-0 overflow-hidden whitespace-normal rounded-md border p-0 text-left ${selected ? "border-foreground bg-muted" : "border-border bg-background"}`}>
              <span className={`grid aspect-[4/3] w-full items-center justify-center gap-2 overflow-hidden bg-muted p-3 ${images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                {images.length ? images.map(image => <img key={image} src={image} alt="" loading="lazy" className="h-full max-h-full w-full min-w-0 object-contain" />) : <span className="flex flex-col items-center gap-3 text-muted-foreground"><SjbSectionIcon section={active.icon} className="h-8 w-8" /><span className="text-xs">Preview to follow</span></span>}
              </span>
              {example && <span className="block border-t border-border px-3 py-2 text-[11px] font-normal leading-snug text-muted-foreground">{example.caption}</span>}
              <span className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3">
                <span className="min-w-0"><span className="block text-sm font-semibold">{area.title}</span><span className="mt-1 block text-xs font-normal text-muted-foreground">{area.tools.length === 0 ? "Coming soon" : `${area.tools.length} destinations`}</span></span>
                <ChevronDown aria-hidden className={`shrink-0 transition-transform motion-reduce:transition-none ${selected ? "rotate-180" : ""}`} />
              </span>
            </Button>;
          })}
        </div>
        {active.areas.map(area => <div key={area.id} id={`bowl-area-links-${area.id}`} hidden={expanded?.id !== area.id}>
          {expanded?.id === area.id && <section aria-label={`${area.title} destinations`} className="mt-5 border-y border-border py-4">
            <h4 className="text-base font-semibold">{area.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{area.summary}</p>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {area.tools.map(tool => <li key={tool.label}>
                <Button asChild variant="ghost" className="h-auto min-h-12 w-full min-w-0 justify-between gap-3 whitespace-normal rounded-none border-b border-border px-0 py-3 text-left">
                  <Link {...tool.link} preload="intent" title={tool.detail}><span className="min-w-0 text-sm">{tool.label.startsWith(`${area.title} · `) ? tool.label.slice(area.title.length + 3) : tool.label}</span><ArrowRight aria-hidden className="shrink-0" /><span className="sr-only"> — {tool.detail}</span></Link>
                </Button>
              </li>)}
            </ul>
          </section>}
        </div>)}
      </div>
    </section>
  );
}
