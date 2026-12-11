// Focused event-home browsing; destinations and access remain registry-owned.
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/design-system/element";
import { sjbNavPillars } from "@/lib/sjb-nav-pillars";
import { SJB_LOGOS } from "@/lib/san-juan-bowl";
import { SJB_HERO_PLATES } from "@/lib/sjb-hero-plates";
import { SJB_APP_BACKGROUNDS } from "@/lib/sjb-app-backgrounds";
import { useSessionUser } from "@/hooks/use-session-user";
import { SjbSectionIcon } from "./SjbSectionIcon";

const AREA_PLATE: Record<string, string> = {
  tailgate: "tailgate", "main-stage": "main-stage", "creator-zone": "creator-zone",
  venue: "game-day", teams: "vs-keyart", marketing: "vs-keyart",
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
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {active.areas.map(area => {
            const plate = SJB_HERO_PLATES.find(p => p.id === AREA_PLATE[area.id]);
            const image = area.id === "brand" ? SJB_LOGOS[0].svg : area.id === "app" ? SJB_APP_BACKGROUNDS[0]?.image : plate?.src;
            const selected = expanded?.id === area.id;
            return <Button key={area.id} variant="ghost" disabled={area.tools.length === 0} aria-expanded={selected} aria-controls={`bowl-area-links-${area.id}`}
              onClick={() => setAreaId(selected ? null : area.id)}
              className={`group h-auto min-w-0 flex-col items-stretch gap-0 overflow-hidden whitespace-normal rounded-md border p-0 text-left ${selected ? "border-foreground bg-muted" : "border-border bg-background"}`}>
              <span className="relative flex h-28 w-full items-center justify-center overflow-hidden bg-muted">
                {image ? <img src={image} alt="" loading="lazy" className={`h-full w-full ${area.id === "brand" || area.id === "app" ? "object-contain p-3" : "object-cover object-right"}`} /> : <SjbSectionIcon section={active.icon} className="h-10 w-10 text-muted-foreground" />}
                {plate && <span className="absolute bottom-1 right-2 rounded-sm bg-background/90 px-1.5 py-0.5 text-[10px] text-foreground">Concept artwork</span>}
              </span>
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
                  <Link {...tool.link} title={tool.detail}><span className="min-w-0 text-sm">{tool.label.startsWith(`${area.title} · `) ? tool.label.slice(area.title.length + 3) : tool.label}</span><ArrowRight aria-hidden className="shrink-0" /><span className="sr-only"> — {tool.detail}</span></Link>
                </Button>
              </li>)}
            </ul>
          </section>}
        </div>)}
      </div>
    </section>
  );
}
