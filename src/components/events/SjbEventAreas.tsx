// Event-home area explorer: pick one of six categories, see its areas and every
// link at once; search jumps straight to matching links across all categories.
// Destinations and access remain registry-owned.
import { useState, type CSSProperties } from "react";
import sidelineTurf from "@/assets/sjb-recent-field/sjb-sideline-turf.webp.asset.json";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { Button, Input } from "@/design-system/element";
import { sjbNavPillars, type SjbNavPillar } from "@/lib/sjb-nav-pillars";
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import "@fontsource/barlow-condensed/700-italic.css";
import { SJB_AREA_LINK_SCENES, SJB_AREA_SCENES, SJB_AREA_SCENE_NOTE, sjbAreaLinkKey } from "@/lib/sjb-area-scenes";
import { useSessionUser } from "@/hooks/use-session-user";
import { SjbSectionIcon } from "./SjbSectionIcon";

type SjbNavTool = SjbNavPillar["areas"][number]["tools"][number];
const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)?.hex ?? "#000";
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export function SjbEventAreas() {
  const userId = useSessionUser();
  const pillars = sjbNavPillars(Boolean(userId));
  const [pillarId, setPillarId] = useState(pillars[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  // Link under the pointer or keyboard focus: its own example replaces the card picture while it is pointed at.
  const [pointed, setPointed] = useState<{ area: string; key: string } | null>(null);
  const linkScene = (tool: SjbNavTool) => SJB_AREA_LINK_SCENES[sjbAreaLinkKey(tool.link as { to: string; hash?: string })];
  // Fetch a card's link pictures the first time the card is pointed at, so the swap is instant.
  const warm = (tools: readonly SjbNavTool[]) => { for (const tool of tools) { const scene = linkScene(tool); if (scene) new Image().src = scene.image; } };
  const navy = hex("navy"), gold = hex("gold");
  const active = pillars.find(p => p.id === pillarId) ?? pillars[0];
  const shortLabel = (areaTitle: string, label: string) => label.startsWith(`${areaTitle} · `) ? label.slice(areaTitle.length + 3) : label;
  // Search looks through every category and returns the matching links themselves.
  const results = !search ? [] : pillars.flatMap(p => p.areas.flatMap(area => {
    const areaHit = `${area.title} ${area.summary}`.toLowerCase().includes(search);
    return area.tools.filter(tool => areaHit || `${tool.label} ${tool.detail}`.toLowerCase().includes(search)).map(tool => ({ pillar: p, area, tool }));
  }));

  const linkRow = (areaTitle: string, tool: SjbNavTool, prefix?: string, areaId?: string) => {
    const key = sjbAreaLinkKey(tool.link as { to: string; hash?: string });
    const point = areaId && linkScene(tool) ? { onMouseEnter: () => setPointed({ area: areaId, key }), onMouseLeave: () => setPointed(null), onFocus: () => setPointed({ area: areaId, key }), onBlur: () => setPointed(null) } : {};
    return <li key={`${prefix ?? ""}${tool.label}`} className="min-w-0">
    <Link {...tool.link} preload="intent" title={tool.detail} className="sjb-areas-link group" {...point}>
      <span className="min-w-0 flex-1">
        {prefix && <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{prefix}</span>}
        <span className="block text-sm font-semibold text-foreground">{shortLabel(areaTitle, tool.label)}</span>
        <span className="block truncate text-xs text-muted-foreground">{tool.detail}</span>
      </span>
      <span aria-hidden className="sjb-areas-link-arrow"><ArrowRight className="h-4 w-4" /></span>
    </Link>
  </li>;
  };
  const totalLinks = pillars.reduce((n, p) => n + p.areas.reduce((m, area) => m + area.tools.length, 0), 0);

  return (
    <section aria-labelledby="bowl-areas" data-bowl-areas className="sjb-areas" style={{ "--sjb-navy": navy, "--sjb-gold": gold, "--sjb-sky": hex("sky"), "--sjb-white": "#fff" } as CSSProperties}>
      {/* AI-rendered navy turf (decoration only) runs from under the slider controls through this band. Opening band: title, search and the six categories as pennant tabs. */}
      <div className="sjb-site-band sjb-team-dark sjb-areas-band px-[max(1.25rem,calc(50vw-550px+2rem))] pt-10" style={{ "--areas-turf": `url(${sidelineTurf.url})` } as CSSProperties}>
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
              const scene = area.tools.length ? SJB_AREA_SCENES[area.id] : undefined;
              const first = area.tools[0];
              const swap = pointed?.area === area.id ? SJB_AREA_LINK_SCENES[pointed.key] : undefined;
              const picture = <div className="sjb-areas-picture relative aspect-[16/10] w-full overflow-hidden">
                {scene && swap && <img key={swap.image} src={swap.image} alt="" className="sjb-areas-swap absolute inset-0 h-full w-full object-cover" />}
                {scene ? <img src={scene.image} alt={`${area.title}: ${scene.caption}`} loading="lazy" className="h-full w-full object-cover" /> : <span className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground"><SjbSectionIcon section={active.icon} className="h-7 w-7" /><span className="text-xs">{first ? "Preview to follow" : "Coming soon"}</span></span>}
              </div>;
              return <article key={area.id} aria-label={area.title} onMouseEnter={() => warm(area.tools)} onFocus={() => warm(area.tools)} className="sjb-areas-row grid min-w-0 gap-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-6">
                <div className={`min-w-0 ${first ? "" : "hidden sm:block"}`}>
                  {first ? <Link {...first.link} preload="intent" aria-label={`Explore ${area.title}`} className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{picture}</Link> : picture}
                  {scene && <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground" title={SJB_AREA_SCENE_NOTE} aria-live="off">{(swap ?? scene).caption} · <span className="whitespace-nowrap">Realistic example</span></p>}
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
                  {first && <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2 xl:grid-cols-3">{area.tools.map(tool => linkRow(area.title, tool, undefined, area.id))}</ul>}
                </div>
              </article>;
            })}
          </div>
        </>}
      </div>
    </section>
  );
}
