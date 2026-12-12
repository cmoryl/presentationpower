// Event-home area explorer: pick one of six categories, see its areas and every
// link at once; search jumps straight to matching links across all categories.
// Destinations and access remain registry-owned.
import { useState, type CSSProperties } from "react";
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
    <Link {...tool.link} preload="intent" title={tool.detail} className="sjb-areas-link group">
      <span className="min-w-0 flex-1">
        {prefix && <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{prefix}</span>}
        <span className="block text-sm font-semibold text-foreground">{shortLabel(areaTitle, tool.label)}</span>
        <span className="block truncate text-xs text-muted-foreground">{tool.detail}</span>
      </span>
      <span aria-hidden className="sjb-areas-link-arrow"><ArrowRight className="h-4 w-4" /></span>
    </Link>
  </li>;
  const totalLinks = pillars.reduce((n, p) => n + p.areas.reduce((m, area) => m + area.tools.length, 0), 0);

  return (
    <section aria-labelledby="bowl-areas" data-bowl-areas className="sjb-areas" style={{ "--sjb-navy": navy, "--sjb-gold": gold, "--sjb-sky": hex("sky"), "--sjb-white": "#fff" } as CSSProperties}>
      {/* Navy opening band: title, search and the six categories as pennant tabs. */}
      <div className="sjb-site-band sjb-team-dark sjb-areas-band px-[max(1.25rem,calc(50vw-550px+2rem))] pt-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="sjb-team-eyebrow">Explore the Bowl · {plural(totalLinks, "link")}</p>
            <h2 id="bowl-areas" className="sjb-areas-title sjb-team-display mt-2 text-5xl sm:text-6xl">Event areas</h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">Pick a category, then jump straight to the artwork, game-day information or files you need.</p>
          </div>
          <div className="relative w-full shrink-0 sm:w-80">
            <label htmlFor="bowl-area-search" className="sr-only">Find event artwork or information</label>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
            <Input id="bowl-area-search" type="search" placeholder="Find backdrops, teams, artwork…" value={query} onChange={e => setQuery(e.target.value)} className="h-11 border-input bg-muted pl-10 pr-10 text-foreground placeholder:text-muted-foreground" />
            {query && <Button variant="ghost" size="icon" aria-label="Clear event area search" onClick={() => setQuery("")} className="absolute right-0 top-0 h-11 w-10"><X className="h-4 w-4" /></Button>}
          </div>
        </div>
        <div role="group" aria-label="Event area categories" className="sjb-areas-tabs mt-8">
          {pillars.map(p => {
            const on = !search && p.id === active?.id;
            const links = p.areas.reduce((n, area) => n + area.tools.length, 0);
            return <button key={p.id} type="button" aria-pressed={on} aria-controls="bowl-area-choices" onClick={() => { setPillarId(p.id); setQuery(""); }} className="sjb-areas-tab">
              <SjbSectionIcon section={p.icon} className="h-5 w-5 shrink-0" />
              <span className="min-w-0">
                <span className="sjb-areas-tab-label">{p.label}</span>
                <span className="sjb-areas-tab-count">{links ? plural(links, "link") : "Coming soon"}</span>
              </span>
            </button>;
          })}
        </div>
      </div>
      <div aria-hidden className="sjb-site-band sjb-areas-stripe" />

      <div id="bowl-area-choices" className="min-w-0 pt-8">
        {search ? <>
          <p role="status" className="text-sm text-muted-foreground">{results.length ? `${results.length} ${results.length === 1 ? "match" : "matches"} for “${query.trim()}”` : `Nothing matches “${query.trim()}”.`}</p>
          {results.length
            ? <ul className="mt-3 grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">{results.map(r => linkRow(r.area.title, r.tool, `${r.pillar.label} · ${r.area.title}`))}</ul>
            : <Button variant="outline" onClick={() => setQuery("")} className="mt-4">Back to all areas <ArrowRight className="h-4 w-4" /></Button>}
        </> : active && <>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="sjb-areas-heading sjb-team-display text-3xl text-foreground sm:text-4xl">{active.label}</h3>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{plural(active.areas.length, "area")} · {plural(active.areas.reduce((n, area) => n + area.tools.length, 0), "link")}</p>
          </div>
          <div className="mt-5 grid gap-5">
            {active.areas.map((area, index) => {
              const example = AREA_EXAMPLES[area.id];
              const images = area.tools.length ? example?.images.filter(Boolean) ?? [] : [];
              const first = area.tools[0];
              const picture = <div className={`sjb-areas-picture grid aspect-[16/10] w-full gap-1.5 overflow-hidden p-2.5 ${images.length > 1 ? "grid-cols-2" : "grid-cols-1"} ${images.length > 2 ? "grid-rows-2" : "grid-rows-1"}`}>
                {images.length ? images.map(image => <img key={image} src={image} alt="" loading="lazy" className="h-full min-h-0 w-full min-w-0 object-contain" />) : <span className="flex flex-col items-center justify-center gap-2 text-muted-foreground"><SjbSectionIcon section={active.icon} className="h-7 w-7" /><span className="text-xs">{first ? "Preview to follow" : "Coming soon"}</span></span>}
              </div>;
              return <article key={area.id} aria-label={area.title} className="sjb-areas-row grid min-w-0 gap-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-6">
                <div className={`min-w-0 ${first ? "" : "hidden sm:block"}`}>
                  {first ? <Link {...first.link} preload="intent" aria-label={`Explore ${area.title}`} className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{picture}</Link> : picture}
                  {example && images.length > 0 && <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{example.caption}</p>}
                </div>
                <div className="min-w-0">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span aria-hidden className="sjb-areas-num">{String(index + 1).padStart(2, "0")}</span>
                      <div className="min-w-0">
                        <h4 className="sjb-team-display text-2xl text-foreground">{area.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{area.summary}</p>
                      </div>
                    </div>
                    {first
                      ? <Button asChild size="sm" className="sjb-areas-open shrink-0"><Link {...first.link} preload="intent">Open<span className="sr-only"> {area.title}</span><ArrowUpRight className="h-4 w-4" /></Link></Button>
                      : <Button disabled variant="outline" size="sm" className="shrink-0"><span className="sr-only">{area.title} · </span>Coming soon</Button>}
                  </div>
                  {first && <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">{area.tools.map(tool => linkRow(area.title, tool))}</ul>}
                </div>
              </article>;
            })}
          </div>
        </>}
      </div>
    </section>
  );
}
