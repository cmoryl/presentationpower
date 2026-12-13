// Feature slides for the Bowl home rotation: VS, South Alabama, Fresno State,
// pre-game and halftime as finished full-bleed key art only, no code overlays.
// South Alabama is always LEFT and Fresno State RIGHT (Chris, 2026-12-10); the
// supplied team and EGC logos are baked into the art unchanged.
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import type { CSSProperties } from "react";
import { SJB_HERO_PLATES } from "@/lib/sjb-hero-plates";
import { SJB_TEAM_PAGE_HEROES } from "@/lib/sjb-team-page-heroes";
import type { SjbTeamId } from "@/lib/sjb-team-assets";
import "@/styles/sjb-layered-hero.css";

export type SjbHeroFeatureId = "teams" | "pregame" | "halftime" | "team-south-alabama" | "team-fresno-state";
const PLATE_ID: Record<SjbHeroFeatureId, string> = { teams: "vs-keyart", pregame: "pregame", halftime: "halftime", "team-south-alabama": "team-south-alabama", "team-fresno-state": "team-fresno-state" };
const navy = SJB_COLORS.find((c) => c.id === "navy")?.hex ?? "#000";
const plateSrc = (id: string) => SJB_HERO_PLATES.find((p) => p.id === id)?.src ?? "";
// Alternate the Ken Burns drift direction so consecutive key-art slides never
// push the same way; the animation itself lives in .sjb-kenburns (styles.css).
const DRIFT_REVERSE: Record<SjbHeroFeatureId, boolean> = {
  teams: false,
  "team-south-alabama": true,
  "team-fresno-state": false,
  pregame: true,
  halftime: false,
};

const TEAM: Partial<Record<SjbHeroFeatureId, SjbTeamId>> = { "team-south-alabama": "south-alabama", "team-fresno-state": "fresno-state" };

/** One slide of the home rotation. Team slides are drawn from the same Canva layers as the team pages
 *  (background, player, name plate, supplied logo) so each settles in separately; the other key-art
 *  slides are single finished pictures and enter with the shared diagonal wipe (sjb-layered-hero.css). */
export function SjbHeroFeature({ id, active }: { id: SjbHeroFeatureId; active: boolean; reduced?: boolean }) {
  const team = TEAM[id];
  const layers = team ? SJB_TEAM_PAGE_HEROES[team].layers : null;
  return (
    <div aria-hidden data-active={active || undefined} data-hero-slide={id} className="sjb-hs pointer-events-none absolute inset-0" style={{ background: navy }}>
      <div className="absolute inset-x-0 top-0 h-[var(--sjb-art-h)] overflow-hidden min-[1200px]:h-full">
        {layers ? <div className="sjb-hs-team absolute inset-0">
          <img src={layers.background.src} alt="" loading="lazy" className="sjb-hs-l sjb-hs-bg" />
          <div className="sjb-hs-scrim" style={{ "--navy": navy } as CSSProperties} />
          <img src={layers.player.src} alt="" loading="lazy" className="sjb-hs-l sjb-hs-player" />
          <img src={layers.namePlate.src} alt="" loading="lazy" className="sjb-hs-l sjb-hs-plate" />
          <img src={layers.teamLogoSrc} alt="" loading="lazy" className="sjb-hs-l sjb-hs-logo" />
        </div> : <div className="sjb-hs-wipe absolute inset-0">
          <img src={plateSrc(PLATE_ID[id])} alt="" loading="lazy"
            className={`sjb-kenburns absolute inset-0 h-full w-full object-cover object-[right_center] ${DRIFT_REVERSE[id] ? "sjb-kenburns--rev" : ""}`} />
        </div>}
        <span className="absolute left-4 top-4 z-10 rounded-sm bg-destructive sjb-notice-red px-2 py-1 font-sans text-xs font-bold uppercase tracking-wide text-destructive-foreground">In progress · Not for release</span>
        {/* Fade the band into the navy copy area on narrow screens. */}
        <div className="absolute inset-x-0 bottom-0 h-16 min-[1200px]:hidden" style={{ background: `linear-gradient(transparent, ${navy})` }} />
      </div>
    </div>
  );
}
