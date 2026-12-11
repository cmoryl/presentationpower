// Feature slides for the Bowl home rotation: VS, South Alabama, Fresno State,
// pre-game and halftime as finished full-bleed key art only, no code overlays.
// South Alabama is always LEFT and Fresno State RIGHT (Chris, 2026-12-10); the
// supplied team and EGC logos are baked into the art unchanged.
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import { SJB_HERO_PLATES } from "@/lib/sjb-hero-plates";

export type SjbHeroFeatureId = "teams" | "pregame" | "halftime" | "team-south-alabama" | "team-fresno-state";
const PLATE_ID: Record<SjbHeroFeatureId, string> = { teams: "vs-keyart", pregame: "pregame", halftime: "halftime", "team-south-alabama": "team-south-alabama", "team-fresno-state": "team-fresno-state" };
const navy = SJB_COLORS.find((c) => c.id === "navy")?.hex ?? "#000";
const plateSrc = (id: string) => SJB_HERO_PLATES.find((p) => p.id === id)?.src ?? "";

export function SjbHeroFeature({ id, active }: { id: SjbHeroFeatureId; active: boolean; reduced?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[1800ms] ${active ? "opacity-100" : "opacity-0"}`} style={{ background: navy }}>
      <img src={plateSrc(PLATE_ID[id])} alt="" loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover object-[right_center] transition-transform duration-[1800ms] ease-out motion-reduce:transform-none ${active ? "scale-100" : "scale-[1.06]"}`} />
      <span className="absolute right-4 top-4 z-10 rounded-sm bg-destructive px-2 py-1 font-sans text-xs font-bold uppercase tracking-wide text-destructive-foreground">In progress · Not for release</span>
    </div>
  );
}
