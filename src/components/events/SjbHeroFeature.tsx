// Custom hero grounds for the Bowl home rotation. Built in code from the
// supplied team logos and performer originals: home team LEFT, away RIGHT;
// performer photos shown whole with no crop, filter or overlay (artist rules).
// Colours read from SJB_COLORS / SJB_EVENT only. Not for release until signed off.
import { SJB_COLORS, SJB_EVENT, SJB_FRESNO_DOG_LOGO, SJB_SOUTH_ALABAMA_JAGUAR_LOGO } from "@/lib/san-juan-bowl";
import { SJB_EL_GRAN_COMBO_PHOTOS } from "@/lib/sjb-el-gran-combo";
import { SJB_MYKE_TOWERS_IMAGE } from "@/lib/sjb-myke-towers";

export type SjbHeroFeatureId = "teams" | "talent";
const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)?.hex ?? "#000";

function Tag() {
  return <span className="absolute right-4 top-4 z-10 rounded-sm bg-destructive px-2 py-1 font-sans text-xs font-bold uppercase tracking-wide text-destructive-foreground">In progress · Not for release</span>;
}

export function SjbHeroFeature({ id, active }: { id: SjbHeroFeatureId; active: boolean }) {
  const navy = hex("navy"), gold = hex("gold"), sky = hex("sky");
  const home = SJB_EVENT.home, away = SJB_EVENT.away;
  const homeHex = home.colors.find((c) => c.hex)?.hex ?? navy;
  const awayHex = away.colors.find((c) => c.hex)?.hex ?? navy;
  const rays = `repeating-conic-gradient(from 0deg at 70% 110%, ${gold}22 0deg 4deg, transparent 4deg 12deg)`;
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[1500ms] ${active ? "opacity-100" : "opacity-0"}`} style={{ background: navy }}>
      {id === "teams" ? (
        <>
          {/* Split ground on the right two-thirds: home colour left, away right, gold diagonal seam. */}
          <div className="absolute inset-y-0 left-[44%] right-[30%]" style={{ background: `linear-gradient(180deg, ${homeHex}, ${homeHex}aa)`, clipPath: "polygon(12% 0, 100% 0, 88% 100%, 0 100%)" }} />
          <div className="absolute inset-y-0 left-[66%] right-0" style={{ background: `linear-gradient(180deg, ${awayHex}, ${navy})`, clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0 100%)" }} />
          <div className="absolute inset-y-0 left-[68.5%] w-3" style={{ background: gold, transform: "skewX(-7deg)", boxShadow: `0 0 40px ${gold}` }} />
          <div className="absolute inset-0" style={{ background: rays, opacity: 0.6 }} />
          <div className="absolute bottom-0 inset-x-0 h-2" style={{ background: sky }} />
          <div className="absolute bottom-[14%] left-[50%] right-[2%] top-[34%] hidden items-center justify-around md:flex">
            <figure className="flex w-[34%] flex-col items-center gap-3">
              <img src={SJB_FRESNO_DOG_LOGO.url} alt="" className="w-full object-contain drop-shadow-[0_12px_30px_rgb(0_0_0/.55)]" />
              <figcaption className="text-center text-sm font-bold italic uppercase tracking-[0.2em] text-white">Home · {home.conference}</figcaption>
            </figure>
            <span className="text-[5.5rem] font-bold italic leading-none" style={{ color: gold, WebkitTextStroke: `3px ${navy}`, textShadow: `6px 6px 0 ${navy}` }}>VS</span>
            <figure className="flex w-[34%] flex-col items-center gap-3">
              <img src={SJB_SOUTH_ALABAMA_JAGUAR_LOGO.url} alt="" className="w-full object-contain drop-shadow-[0_12px_30px_rgb(0_0_0/.55)]" />
              <figcaption className="text-center text-sm font-bold italic uppercase tracking-[0.2em] text-white">Away · {away.conference}</figcaption>
            </figure>
          </div>
        </>
      ) : (
        <>
          <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 72% 45%, ${sky}55, transparent 60%)` }} />
          <div className="absolute inset-0" style={{ background: rays }} />
          <div className="absolute inset-x-0 bottom-[22%] h-3" style={{ background: gold, transform: "skewY(-3deg)" }} />
          <div className="absolute inset-x-0 bottom-[20%] h-1.5" style={{ background: sky, transform: "skewY(-3deg)" }} />
          <div className="absolute bottom-[12%] left-[50%] right-[3%] top-[30%] hidden items-center gap-5 md:flex">
            {SJB_EL_GRAN_COMBO_PHOTOS[0] && (
              <figure className="flex-[1.6]">
                <p className="mb-2 text-lg font-bold italic uppercase tracking-wide" style={{ color: gold }}>Pre-game · El Gran Combo</p>
                <img src={SJB_EL_GRAN_COMBO_PHOTOS[0].image} alt="" className="block w-full rounded-sm border-4 border-white shadow-[0_20px_50px_rgb(0_0_0/.6)]" />
              </figure>
            )}
            <figure className="flex-1">
              <p className="mb-2 text-lg font-bold italic uppercase tracking-wide" style={{ color: gold }}>Halftime · Myke Towers</p>
              <img src={SJB_MYKE_TOWERS_IMAGE.image} alt="" className="block max-h-[340px] w-auto rounded-sm border-4 border-white shadow-[0_20px_50px_rgb(0_0_0/.6)]" />
            </figure>
          </div>
        </>
      )}
      <div className="absolute inset-y-0 left-0 w-[52%]" style={{ background: `linear-gradient(90deg, ${navy} 55%, transparent)` }} />
      <Tag />
    </div>
  );
}
