// Feature slides for the Bowl home rotation: VS face-off plate, pre-game
// (El Gran Combo) and halftime (Myke Towers). Supplied team logos only, home
// LEFT / away RIGHT; performer originals and the EGC logo shown whole with no
// crop, filter or overlay. Colours/facts from SJB_COLORS / SJB_EVENT only.
import { SJB_COLORS, SJB_EVENT, SJB_FRESNO_DOG_LOGO, SJB_SOUTH_ALABAMA_JAGUAR_LOGO } from "@/lib/san-juan-bowl";
import { SJB_EL_GRAN_COMBO, SJB_EL_GRAN_COMBO_LOGO, SJB_EL_GRAN_COMBO_PHOTOS } from "@/lib/sjb-el-gran-combo";
import { SJB_MYKE_TOWERS, SJB_MYKE_TOWERS_IMAGE } from "@/lib/sjb-myke-towers";
import { SJB_HERO_PLATES } from "@/lib/sjb-hero-plates";

export type SjbHeroFeatureId = "teams" | "pregame" | "halftime";
const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)?.hex ?? "#000";
const plateSrc = (id: string) => SJB_HERO_PLATES.find((p) => p.id === id)?.src ?? "";

function Tag() {
  return <span className="absolute right-4 top-4 z-10 rounded-sm bg-destructive px-2 py-1 font-sans text-xs font-bold uppercase tracking-wide text-destructive-foreground">In progress · Not for release</span>;
}

export function SjbHeroFeature({ id, active, reduced = false }: { id: SjbHeroFeatureId; active: boolean; reduced?: boolean }) {
  const navy = hex("navy"), gold = hex("gold");
  const home = SJB_EVENT.home, away = SJB_EVENT.away;
  const lettering = { color: gold, WebkitTextStroke: `3px ${navy}`, textShadow: `6px 6px 0 ${navy}` };
  const settle = `transition-[opacity,transform] duration-[1800ms] ease-out motion-reduce:transform-none ${active ? "scale-100" : "scale-[1.06]"}`;
  const shadow = "drop-shadow-[0_14px_24px_rgb(0_0_0/.7)]";
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-[1800ms] ${active ? "opacity-100" : "opacity-0"}`} style={{ background: navy }}>
      {id === "teams" ? (
        <>
          <div className={`absolute inset-0 ${settle}`}>
            <img src={plateSrc("vs")} alt="" loading="lazy" className={`h-full w-full object-cover object-[right_center] ${reduced ? "" : "sjb-kenburns sjb-kenburns--rev"}`} />
          </div>
          <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${navy} 15%, ${navy}cc 38%, transparent 62%)` }} />
          <div className="absolute inset-0 hidden md:block">
            <figure className="absolute left-[77%] top-[8%] flex w-[9%] -translate-x-1/2 flex-col items-center gap-2">
              <img src={SJB_FRESNO_DOG_LOGO.url} alt="" className={`max-h-[5rem] w-full object-contain ${shadow}`} />
              <figcaption className="whitespace-nowrap text-center text-[11px] font-bold uppercase leading-tight tracking-[0.14em] text-white/85">{home.name}<br />Home · {home.conference}</figcaption>
            </figure>
            <span className="absolute left-[85.5%] top-[9%] -translate-x-1/2 text-[5rem] font-bold italic leading-none" style={lettering}>VS</span>
            <figure className="absolute left-[94%] top-[8%] flex w-[9%] -translate-x-1/2 flex-col items-center gap-2">
              <img src={SJB_SOUTH_ALABAMA_JAGUAR_LOGO.url} alt="" className={`max-h-[5rem] w-full object-contain ${shadow}`} />
              <figcaption className="whitespace-nowrap text-center text-[11px] font-bold uppercase leading-tight tracking-[0.14em] text-white/85">{away.name}<br />Away · {away.conference}</figcaption>
            </figure>
          </div>
        </>
      ) : (
        <>
          <img src={plateSrc(id === "pregame" ? "tailgate" : "main-stage")} alt="" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${navy} 20%, ${navy}cc 42%, transparent 70%)` }} />
          {id === "pregame" ? (
            <div className={`absolute bottom-[13%] left-[56%] right-[3%] top-[22%] hidden flex-col items-center justify-center gap-3 md:flex ${settle}`}>
              <img src={SJB_EL_GRAN_COMBO_LOGO.image} alt="" className="h-auto max-h-[18%] w-auto max-w-[30%] object-contain" />
              <p className="text-xl font-bold italic uppercase tracking-wide" style={{ color: gold }}>Pre-game · Tailgate stage</p>
              {SJB_EL_GRAN_COMBO_PHOTOS[0] && <img src={SJB_EL_GRAN_COMBO_PHOTOS[0].image} alt="" className="block h-auto max-h-[58%] w-auto max-w-[90%] border-4 border-white shadow-[0_30px_60px_rgb(0_0_0/.7)]" />}
              <p className="text-base font-medium uppercase tracking-wide text-white/75">{SJB_EL_GRAN_COMBO.artist}</p>
            </div>
          ) : (
            <div className={`absolute bottom-[13%] left-[45%] right-[4%] top-[22%] hidden items-center justify-end gap-8 md:flex ${settle}`}>
              <div className="text-right">
                <p className="text-2xl font-bold italic uppercase tracking-wide" style={{ color: gold }}>Halftime show</p>
                <p className="text-6xl font-bold italic uppercase leading-none text-white lg:text-7xl">{SJB_MYKE_TOWERS.artist}</p>
                <p className="mt-3 text-lg font-medium uppercase tracking-wide text-white/75">{SJB_EVENT.datesLabel}</p>
              </div>
              <img src={SJB_MYKE_TOWERS_IMAGE.image} alt="" className="block h-auto max-h-[26rem] w-auto border-4 border-white shadow-[0_30px_60px_rgb(0_0_0/.7)]" />
            </div>
          )}
        </>
      )}
      <Tag />
    </div>
  );
}
