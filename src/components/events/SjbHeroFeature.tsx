// Slides of the Bowl home rotation. Every slide is drawn in layers and, once it has settled in,
// only its far background keeps a slow film push (zoom plus slight drift).
// South Alabama is always LEFT and Fresno State RIGHT (Chris, 2026-12-10); the
// supplied team and EGC logos are in the art unchanged.
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import { useEffect, useState, type CSSProperties } from "react";
import { SJB_HERO_KEYART_LAYERS, type SjbHeroKeyartId } from "@/lib/sjb-hero-keyart-layers";
import { SJB_TEAM_PAGE_HEROES } from "@/lib/sjb-team-page-heroes";
import type { SjbTeamId } from "@/lib/sjb-team-assets";
import "@/styles/sjb-layered-hero.css";

export type SjbHeroFeatureId = SjbHeroKeyartId | "team-south-alabama" | "team-fresno-state";
const navy = SJB_COLORS.find((c) => c.id === "navy")?.hex ?? "#000";
// Alternate the drift direction so consecutive slides never push the same way.
const DRIFT_REVERSE: Record<SjbHeroFeatureId, boolean> = {
  teams: false,
  "team-south-alabama": true,
  "team-fresno-state": false,
  pregame: true,
  halftime: false,
  performers: true,
};

const TEAM: Partial<Record<SjbHeroFeatureId, SjbTeamId>> = { "team-south-alabama": "south-alabama", "team-fresno-state": "fresno-state" };

/** True from `settleMs` after a slide becomes active until it has faded out again, so the far
 *  background starts its push only after the layers have landed and restarts fresh every time. */
function useHeroPush(active: boolean, settleMs: number) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(active), active ? settleMs : 1000);
    return () => clearTimeout(t);
  }, [active, settleMs]);
  return on;
}

/** A single-photograph slide: the photo is its own far background. */
export function SjbHeroPhoto({ id, src, active, eager, reverse }: { id: string; src: string; active: boolean; eager?: boolean; reverse?: boolean }) {
  const push = useHeroPush(active, 1900);
  return (
    <div aria-hidden data-active={active || undefined} data-kb={push || undefined} data-hero-slide={id} className="sjb-hs-photo absolute inset-0">
      <img src={src} alt="" loading={eager ? "eager" : "lazy"} {...(eager ? { fetchPriority: "high" as const } : {})}
        data-rev={reverse || undefined} className="sjb-hs-far h-full w-full object-cover object-[right_center]" />
    </div>
  );
}

/** A layered slide. Team slides use the same Canva layers as the team pages; the VS, pre-game and
 *  halftime key art is the finished slide cut into background, artwork, people and lettering. */
export function SjbHeroFeature({ id, active }: { id: SjbHeroFeatureId; active: boolean; reduced?: boolean }) {
  const team = TEAM[id];
  const layers = team ? SJB_TEAM_PAGE_HEROES[team].layers : null;
  const art = team ? null : SJB_HERO_KEYART_LAYERS[id as SjbHeroKeyartId];
  const push = useHeroPush(active, 1300);
  const rev = DRIFT_REVERSE[id] || undefined;
  return (
    <div aria-hidden data-active={active || undefined} data-kb={push || undefined} data-hero-slide={id} className="sjb-hs pointer-events-none absolute inset-0" style={{ background: navy }}>
      <div className="absolute inset-x-0 top-0 h-[var(--sjb-art-h)] overflow-hidden min-[1200px]:h-full">
        {layers && <div className="sjb-hs-team absolute inset-0">
          <img src={layers.background.src} alt="" loading="lazy" data-rev={rev} className="sjb-hs-l sjb-hs-bg sjb-hs-far" />
          <div className="sjb-hs-scrim" style={{ "--navy": navy } as CSSProperties} />
          <img src={layers.player.src} alt="" loading="lazy" className="sjb-hs-l sjb-hs-player" />
          <img src={layers.namePlate.src} alt="" loading="lazy" className="sjb-hs-l sjb-hs-plate" />
          <img src={layers.teamLogoSrc} alt="" loading="lazy" className="sjb-hs-l sjb-hs-logo" />
        </div>}
        {art && <div data-hero-keyart className="absolute inset-0">
          <img src={art.background} alt="" loading="lazy" data-rev={rev} className="sjb-hs-k sjb-hs-l sjb-hs-k-bg sjb-hs-far" />
          <div className="sjb-hs-wipe absolute inset-0"><img src={art.artwork} alt="" loading="lazy" className="sjb-hs-k" /></div>
          <img src={art.people} alt="" loading="lazy" className="sjb-hs-k sjb-hs-l sjb-hs-k-people" />
          <img src={art.lettering} alt="" loading="lazy" className="sjb-hs-k sjb-hs-l sjb-hs-k-lettering" style={{ transformOrigin: art.letteringOrigin }} />
        </div>}
        <span className="absolute left-4 top-4 z-10 rounded-sm bg-destructive sjb-notice-red px-2 py-1 font-sans text-xs font-bold uppercase tracking-wide text-destructive-foreground">In progress · Not for release</span>
        {/* Fade the band into the navy copy area on narrow screens. */}
        <div className="absolute inset-x-0 bottom-0 h-16 min-[1200px]:hidden" style={{ background: `linear-gradient(transparent, ${navy})` }} />
      </div>
    </div>
  );
}
