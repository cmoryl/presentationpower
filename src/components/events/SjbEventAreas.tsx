// Focused event-home browsing; destinations and access remain registry-owned.
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Search, X } from "lucide-react";
import { Button, Input } from "@/design-system/element";
import { sjbNavPillars } from "@/lib/sjb-nav-pillars";
import { SJB_EVENT, SJB_LOGOS } from "@/lib/san-juan-bowl";
import { SJB_APP_BACKGROUNDS } from "@/lib/sjb-app-backgrounds";
import { SJB_TAILGATE_CONCEPT } from "@/lib/sjb-tailgate-concept";
import { SJB_STEP_REPEAT, SJB_STEP_REPEAT_COLOURS } from "@/lib/sjb-step-repeat";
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
  sponsors: { images: [SJB_STEP_REPEAT.preview, ...SJB_STEP_REPEAT_COLOURS.map(item => item.preview)], caption: "Step-and-repeat colour options · In review" },
  marketing: { images: SJB_TEAM_ANNOUNCE_POSTS.slice(0, 4).map(post => post.url), caption: "Saved team announcement posts" },
  app: { images: SJB_APP_BACKGROUNDS.map(item => item.image), caption: "App cover & splash · Review artwork" },
  tailgate: { images: [SJB_TAILGATE_CONCEPT.pages.find(page => page.id === "stage")?.image ?? ""], caption: "Designer stage render · Not for print" },
  signage: { images: SJB_SELECTED_BILLBOARDS.slice(0, 2).map(board => selectedBillboardScene(board.id, "day")), caption: "Saved billboard mockups · Illustrative" },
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
  const [pillarId, setPillarId] = useState("all");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const groups = pillars.filter(p => pillarId === "all" || pillarId === p.id).map(p => ({
    ...p,
    areas: p.areas.filter(area => !search || [area.title, area.summary, ...area.tools.map(tool => `${tool.label} ${tool.detail}`)].join(" ").toLowerCase().includes(search)),
  })).filter(p => p.areas.length > 0);
  return (
    <section aria-labelledby="bowl-areas" className="mt-12 border-t border-border pt-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div><h2 id="bowl-areas" className="text-2xl font-semibold text-foreground">Event areas</h2><p className="mt-2 text-sm text-muted-foreground">Artwork, game-day information & designer files</p></div>
        <div className="relative w-full sm:w-80">
          <label htmlFor="bowl-area-search" className="sr-only">Find event artwork or information</label>
          <Search aria-hidden className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
          <Input id="bowl-area-search" type="search" placeholder="Find backdrops, teams, artwork…" value={query} onChange={e => setQuery(e.target.value)} className="h-11 pl-10 pr-10" />
          {query && <Button variant="ghost" size="icon" aria-label="Clear event area search" onClick={() => setQuery("")} className="absolute right-0 top-0 h-11 w-10"><X className="h-4 w-4" /></Button>}
        </div>
      </div>
      <div role="group" aria-label="Event area categories" className="mt-6 flex flex-wrap gap-2 border-b border-border pb-5">
        <Button variant={pillarId === "all" ? "default" : "outline"} aria-pressed={pillarId === "all"} aria-controls="bowl-area-choices" onClick={() => setPillarId("all")} className="min-h-11">All areas</Button>
        {pillars.map(p => <Button key={p.id} variant={pillarId === p.id ? "default" : "outline"} aria-pressed={pillarId === p.id} aria-controls="bowl-area-choices"
          onClick={() => setPillarId(p.id)} className="h-auto min-h-11 gap-2 whitespace-normal px-3 py-2 text-left">
          <SjbSectionIcon section={p.icon} className="h-4 w-4 shrink-0" />
          <span className="text-xs font-semibold leading-snug">{p.label}</span>
        </Button>)}
      </div>
      <div id="bowl-area-choices" className="space-y-10 pt-7">
        {!groups.length && <div role="status" className="py-8 text-center"><p className="font-medium">No matching areas</p><Button variant="ghost" onClick={() => { setQuery(""); setPillarId("all"); }} className="mt-3">Show all areas <ArrowRight className="h-4 w-4" /></Button></div>}
        {groups.map(p => <section key={p.id} aria-labelledby={`bowl-pillar-${p.id}`}>
          <h3 id={`bowl-pillar-${p.id}`} className="mb-4 flex items-center gap-2 text-lg font-semibold"><SjbSectionIcon section={p.icon} className="h-5 w-5 text-primary" />{p.label}</h3>
          <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
          {p.areas.map(area => {
            const example = AREA_EXAMPLES[area.id];
            const images = area.tools.length ? example?.images.filter(Boolean) ?? [] : [];
            const first = area.tools[0];
            const picture = <div className={`grid aspect-[16/10] w-full gap-2 overflow-hidden bg-muted p-3 ${images.length > 1 ? "grid-cols-2" : "grid-cols-1"} ${images.length > 2 ? "grid-rows-2" : "grid-rows-1"}`}>
              {images.length ? images.map(image => <img key={image} src={image} alt="" loading="lazy" className="h-full min-h-0 w-full min-w-0 object-contain" />) : <span className="flex flex-col items-center justify-center gap-3 text-muted-foreground"><SjbSectionIcon section={p.icon} className="h-8 w-8" /><span className="text-xs">{first ? "Preview to follow" : "Coming soon"}</span></span>}
            </div>;
            const renderLink = (tool: typeof area.tools[number]) => <li key={tool.label}>
              <Button asChild variant="ghost" className="h-auto min-h-11 w-full min-w-0 justify-between gap-2 whitespace-normal rounded-none border-b border-border px-0 py-2 text-left">
                <Link {...tool.link} preload="intent" title={tool.detail}><span className="min-w-0 text-sm">{tool.label.startsWith(`${area.title} · `) ? tool.label.slice(area.title.length + 3) : tool.label}</span><ArrowRight aria-hidden className="h-4 w-4 shrink-0" /><span className="sr-only"> — {tool.detail}</span></Link>
              </Button>
            </li>;
            return <article key={area.id} aria-label={area.title} className="min-w-0 overflow-hidden rounded-md border border-border bg-background">
              {first ? <Link {...first.link} preload="intent" aria-label={`Explore ${area.title}`} className="block focus-visible:outline-2 focus-visible:outline-ring">{picture}</Link> : picture}
              {example && images.length > 0 && <p className="border-t border-border px-4 py-2 text-[11px] leading-snug text-muted-foreground">{example.caption}</p>}
              <div className="p-4">
                <h4 className="text-base font-semibold">{area.title}</h4>
                <p className="mb-3 mt-1 text-xs leading-relaxed text-muted-foreground">{area.summary}</p>
                {!first ? <Button disabled variant="outline" className="w-full">{area.title} · Coming soon</Button> : <>
                  <ul>{area.tools.slice(0, 4).map(renderLink)}</ul>
                  {area.tools.length > 4 && <details className="mt-3"><summary className="min-h-11 cursor-pointer py-3 text-xs font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-ring">More in {area.title}</summary><ul>{area.tools.slice(4).map(renderLink)}</ul></details>}
                </>}
              </div>
            </article>;
          })}
          </div>
        </section>)}
      </div>
    </section>
  );
}
