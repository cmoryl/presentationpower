// Event-home area explorer: pick one of six categories, see its areas and every
// link at once; search jumps straight to matching links across all categories.
// Destinations and access remain registry-owned.
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { Button, Input } from "@/design-system/element";
import { sjbNavPillars, type SjbNavPillar } from "@/lib/sjb-nav-pillars";
import { SJB_COLORS, SJB_EVENT, SJB_LOGOS } from "@/lib/san-juan-bowl";
import "@fontsource/barlow-condensed/700-italic.css";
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

type SjbNavTool = SjbNavPillar["areas"][number]["tools"][number];
const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)?.hex ?? "#000";
const DISPLAY = { fontFamily: '"Barlow Condensed", sans-serif', fontStyle: "italic", fontWeight: 700 } as const;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function SjbEventAreas() {
  const userId = useSessionUser();
  const pillars = sjbNavPillars(Boolean(userId));
  const [pillarId, setPillarId] = useState(pillars[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const navy = hex("navy"), gold = hex("gold");
  const active = pillars.find(p => p.id === pillarId) ?? pillars[0];
  const shortLabel = (areaTitle: string, label: string) => label.startsWith(`${areaTitle} · `) ? label.slice(areaTitle.length + 3) : label;
  // Search looks through every category and returns the matching links themselves.
  const results = !search ? [] : pillars.flatMap(p => p.areas.flatMap(area => {
    const areaHit = `${area.title} ${area.summary}`.toLowerCase().includes(search);
    return area.tools.filter(tool => areaHit || `${tool.label} ${tool.detail}`.toLowerCase().includes(search)).map(tool => ({ pillar: p, area, tool }));
  }));

  const linkRow = (areaTitle: string, tool: SjbNavTool, prefix?: string) => <li key={`${prefix ?? ""}${tool.label}`} className="min-w-0">
    <Link {...tool.link} preload="intent" title={tool.detail}
      className="group flex min-h-11 min-w-0 items-center gap-3 rounded-sm border-b border-border py-2 pr-1 focus-visible:outline-2 focus-visible:outline-ring">
      <span className="min-w-0 flex-1">
        {prefix && <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{prefix}</span>}
        <span className="block text-sm font-semibold text-foreground group-hover:text-primary">{shortLabel(areaTitle, tool.label)}</span>
        <span className="block truncate text-xs text-muted-foreground">{tool.detail}</span>
      </span>
      <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none" />
    </Link>
  </li>;

  return (
    <section aria-labelledby="bowl-areas" className="mt-12 border-t border-border pt-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <h2 id="bowl-areas" className="text-3xl uppercase leading-none text-foreground sm:text-4xl" style={DISPLAY}>Event areas</h2>
          <p className="mt-2 text-sm text-muted-foreground">Pick a category, then jump straight to the artwork, game-day information or files you need.</p>
        </div>
        <div className="relative w-full shrink-0 sm:w-80">
          <label htmlFor="bowl-area-search" className="sr-only">Find event artwork or information</label>
          <Search aria-hidden className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
          <Input id="bowl-area-search" type="search" placeholder="Find backdrops, teams, artwork…" value={query} onChange={e => setQuery(e.target.value)} className="h-11 pl-10 pr-10" />
          {query && <Button variant="ghost" size="icon" aria-label="Clear event area search" onClick={() => setQuery("")} className="absolute right-0 top-0 h-11 w-10"><X className="h-4 w-4" /></Button>}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-8">
        {/* Categories: a side rail on desktop, a swipeable strip on phone. */}
        <div role="group" aria-label="Event area categories" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
          {pillars.map(p => {
            const on = !search && p.id === active?.id;
            const links = p.areas.reduce((n, area) => n + area.tools.length, 0);
            return <button key={p.id} type="button" aria-pressed={on} aria-controls="bowl-area-choices" onClick={() => { setPillarId(p.id); setQuery(""); }}
              className={`flex min-h-14 shrink-0 items-center gap-3 rounded-md border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none lg:w-full ${on ? "border-transparent" : "border-border bg-background hover:bg-muted"}`}
              style={on ? { background: navy, color: "#fff", boxShadow: `inset 4px 0 0 ${gold}` } : undefined}>
              <span style={on ? { color: gold } : undefined} className={on ? "" : "text-primary"}><SjbSectionIcon section={p.icon} className="h-5 w-5 shrink-0" /></span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-sm font-semibold leading-tight lg:whitespace-normal">{p.label}</span>
                <span className={`block whitespace-nowrap text-xs ${on ? "text-white/75" : "text-muted-foreground"}`}>{links ? plural(links, "link") : "Coming soon"}</span>
              </span>
            </button>;
          })}
        </div>

        <div id="bowl-area-choices" className="min-w-0">
          {search ? <>
            <p role="status" className="text-sm text-muted-foreground">{results.length ? `${results.length} ${results.length === 1 ? "match" : "matches"} for “${query.trim()}”` : `Nothing matches “${query.trim()}”.`}</p>
            {results.length
              ? <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">{results.map(r => linkRow(r.area.title, r.tool, `${r.pillar.label} · ${r.area.title}`))}</ul>
              : <Button variant="outline" onClick={() => setQuery("")} className="mt-4">Back to all areas <ArrowRight className="h-4 w-4" /></Button>}
          </> : active && <>
            <h3 className="flex items-center gap-2 text-2xl uppercase leading-none text-foreground" style={DISPLAY}>
              <SjbSectionIcon section={active.icon} className="h-6 w-6 text-primary" />{active.label}
            </h3>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {active.areas.map(area => {
                const example = AREA_EXAMPLES[area.id];
                const images = area.tools.length ? example?.images.filter(Boolean) ?? [] : [];
                const first = area.tools[0];
                const picture = <div className={`grid aspect-[16/10] w-full gap-1.5 overflow-hidden rounded-md bg-muted p-2.5 ${images.length > 1 ? "grid-cols-2" : "grid-cols-1"} ${images.length > 2 ? "grid-rows-2" : "grid-rows-1"}`}>
                  {images.length ? images.map(image => <img key={image} src={image} alt="" loading="lazy" className="h-full min-h-0 w-full min-w-0 object-contain" />) : <span className="flex flex-col items-center justify-center gap-2 text-muted-foreground"><SjbSectionIcon section={active.icon} className="h-7 w-7" /><span className="text-xs">{first ? "Preview to follow" : "Coming soon"}</span></span>}
                </div>;
                return <article key={area.id} aria-label={area.title} className="grid min-w-0 gap-4 py-5 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-6">
                  <div className={`min-w-0 ${first ? "" : "hidden sm:block"}`}>
                    {first ? <Link {...first.link} preload="intent" aria-label={`Explore ${area.title}`} className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{picture}</Link> : picture}
                    {example && images.length > 0 && <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{example.caption}</p>}
                  </div>
                  <div className="min-w-0">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <h4 className="text-lg font-semibold leading-tight text-foreground">{area.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{area.summary}</p>
                      </div>
                      {first
                        ? <Button asChild size="sm" className="shrink-0"><Link {...first.link} preload="intent">Open<span className="sr-only"> {area.title}</span><ArrowUpRight className="h-4 w-4" /></Link></Button>
                        : <Button disabled variant="outline" size="sm" className="shrink-0"><span className="sr-only">{area.title} · </span>Coming soon</Button>}
                    </div>
                    {first && <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">{area.tools.map(tool => linkRow(area.title, tool))}</ul>}
                  </div>
                </article>;
              })}
            </div>
          </>}
        </div>
      </div>
    </section>
  );
}
