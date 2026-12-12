// Bowl masthead pillars: six top-level groups over the existing event areas.
// Areas, tools, links and visibility still come only from sjbEventAreas.
import { sjbEventAreas, type EventAreaGroup } from "./event-registry";

export const SJB_NAV_PILLARS = [
  { id: "brand", label: "Brand & assets", icon: "brand-kit", areas: ["brand", "sponsors"] },
  { id: "digital", label: "Campaigns & digital", icon: "social", areas: ["marketing", "app"] },
  { id: "staging", label: "Staging & precinct", icon: "tailgate", areas: ["tailgate", "main-stage", "creator-zone"] },
  { id: "signage", label: "Signage & print", icon: "billboards", areas: ["signage", "print", "creator-references"] },
  { id: "gameday", label: "Game day & apparel", icon: "stadium", areas: ["teams", "venue", "event-materials"] },
  { id: "production", label: "Production & share", icon: "production", areas: ["production", "share"] },
] as const;

export interface SjbNavPillar { id: string; label: string; icon: string; areas: EventAreaGroup[]; disabled: boolean }

/** Areas appear once; backdrops remain discoverable under both brand and signage. */
export function sjbNavPillars(signedIn: boolean): SjbNavPillar[] {
  const areas = sjbEventAreas(signedIn);
  const seen = new Set<string>();
  return SJB_NAV_PILLARS.map((pillar) => {
    const grouped = pillar.areas.flatMap((id) => areas.filter((a) => a.id === id)).map((area) => ({
      ...area,
      tools: area.tools.filter((tool) => {
        const key = `${tool.link.to}#${tool.link.hash ?? ""}`;
        const backdrop = tool.link.to === '/events/san-juan-bowl/sponsors' && tool.link.hash === 'step-and-repeat';
        if (seen.has(key) && !backdrop) return false;
        seen.add(key);
        return true;
      }),
    }));
    return { id: pillar.id, label: pillar.label, icon: pillar.icon, areas: grouped, disabled: grouped.every((a) => a.tools.length === 0) };
  }).filter((p) => p.areas.length > 0);
}
