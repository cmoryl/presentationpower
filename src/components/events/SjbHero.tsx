// San Juan Bowl landing hero: crossfading stadium plates, live kickoff countdown.
// Facts come only from SJB_EVENT; colours only from SJB_COLORS.
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useSessionUser } from "@/hooks/use-session-user";
import { CalendarPlus, ExternalLink, Ticket, Palette, RotateCcw, MapPin, BadgeCheck, Handshake, Mail } from "lucide-react";
import { Button } from "@/design-system/element";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/700-italic.css";
import { SJB_EVENT, SJB_COLORS, SJB_LOGOS } from "@/lib/san-juan-bowl";
import { SJB_HERO_PLATES, type SjbHeroPlate } from "@/lib/sjb-hero-plates";
import { SjbHeroFeature, type SjbHeroFeatureId } from "./SjbHeroFeature";
import { SjbSiteNav } from "./SjbMasthead";
import { SjbHeroLettering } from "./SjbHeroLettering";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { readSjbHeroColours, SJB_HERO_COLOUR_KEY, SJB_HERO_DEFAULT_COLOURS, type SjbHeroColours } from "@/lib/sjb-hero-colours";

const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)?.hex ?? "#000";
// Dec 16, 2026 7:30 p.m. ET (EST, UTC-5) per SJB_EVENT.kickoffLabel.
const KICKOFF = Date.parse(SJB_EVENT.kickoffUtc);
const BOWL_FONT = '"Barlow Condensed", sans-serif';
// Film-grain / worn-ink grit, drawn as an SVG noise tile (no image asset).
const GRIT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.6 -.55'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
type Chip = { label: string; place?: string; link?: string };
type Plate = { id: string; src?: string; feature?: SjbHeroFeatureId; label?: string; plate?: Chip; area?: string };
const SLIDE_MS = 7000;
const plate = (id: string): Plate[] => SJB_HERO_PLATES.filter((p) => p.id === id).map((p) => ({ id: p.id, src: p.src, label: p.label, plate: p }));
const vsPlate = SJB_HERO_PLATES.find((p) => p.id === "vs");
// Order: VS, South Alabama, Fresno State, Tailgate, Pre-game, Halftime, Creator Zone, Merch Mercado, Beach, San Juan.
// December 11: the AI in-game field render and the main-stage render are held out of
// the hero at Chris's request; both plates stay in SJB_HERO_PLATES for the register.
const PLATES: Plate[] = [
  { id: "teams", feature: "teams", area: "Stadium", label: SJB_EVENT.matchupLabel, plate: { label: SJB_EVENT.matchupLabel, ...(vsPlate?.link ? { link: vsPlate.link } : {}) } },
  { id: "team-south-alabama", feature: "team-south-alabama", label: SJB_EVENT.away.name, plate: { label: SJB_EVENT.away.name, link: "/events/san-juan-bowl/teams/south-alabama" } },
  { id: "team-fresno-state", feature: "team-fresno-state", label: SJB_EVENT.home.name, plate: { label: SJB_EVENT.home.name, link: "/events/san-juan-bowl/teams/fresno-state" } },
  ...plate("tailgate"),
  { id: "pregame", feature: "pregame", area: "Tailgate", label: "Pre-game · El Gran Combo", plate: { label: "Pre-game · El Gran Combo", link: "/events/san-juan-bowl/tailgate" } },
  { id: "halftime", feature: "halftime", area: "Main stage", label: "Halftime · Myke Towers", plate: { label: "Halftime · Myke Towers", link: "/events/san-juan-bowl/main-stage" } },
  ...plate("creator-zone"), ...plate("merch-mercado"), ...plate("beach"), ...plate("old-san-juan"),
];
// The rotation now opens on a feature slide, so the eager copy is the first photo plate.
const FIRST_PHOTO = PLATES.findIndex((p) => !p.feature);

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function SjbHero() {
  const now = useNow();
  const [i, setI] = useState(0);
  const [colours, setColours] = useState<SjbHeroColours>(SJB_HERO_DEFAULT_COLOURS);
  useEffect(() => {
    try { setColours(readSjbHeroColours(localStorage.getItem(SJB_HERO_COLOUR_KEY))); } catch { /* Storage may be disabled. */ }
  }, []);
  const updateColours = (next: SjbHeroColours) => {
    setColours(next);
    try { localStorage.setItem(SJB_HERO_COLOUR_KEY, JSON.stringify(next)); } catch { /* Keep the live preview editable. */ }
  };
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const userId = useSessionUser();
  const { pathname } = useLocation();
  const linkable = !!userId && !pathname.startsWith("/share");
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (PLATES.length < 2 || paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % PLATES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused]);
  // Preload the next photo plate.
  useEffect(() => {
    const next = PLATES[(i + 1) % PLATES.length];
    if (next?.src) { const img = new Image(); img.src = next.src; }
  }, [i]);
  const left = now == null ? null : Math.max(0, KICKOFF - now);
  const parts = left == null ? null : [
    ["Days", Math.floor(left / 864e5)],
    ["Hrs", Math.floor(left / 36e5) % 24],
    ["Min", Math.floor(left / 6e4) % 60],
    ["Sec", Math.floor(left / 1e3) % 60],
  ] as const;
  const logo = SJB_LOGOS.find((l) => l.id === "dark");
  const navy = hex("navy"), gold = hex("gold"), sky = hex("sky");
  const ticker = [
    SJB_EVENT.matchupLabel,
    SJB_EVENT.datesLabel,
    SJB_EVENT.venue,
    SJB_EVENT.city,
    SJB_EVENT.kickoffLabel,
    "SANJUANBOWL.COM",
  ];

  return (
    <section ref={heroRef} data-sjb-masthead aria-label={SJB_EVENT.name}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={(e) => { if (!heroRef.current?.contains(e.relatedTarget as Node)) setPaused(false); }} style={{ background: navy, fontFamily: BOWL_FONT }} className="sjb-site-band relative mt-4 overflow-hidden text-white">
      {PLATES.map((p, n) => p.feature ? null : (
        <div key={p.id} aria-hidden className={`absolute inset-0 transition-[opacity,transform] duration-[1800ms] ease-out motion-reduce:transform-none ${n === i ? "scale-100 opacity-90" : "scale-[1.06] opacity-0"}`}>
          <img src={p.src ?? ""} alt="" loading={n === FIRST_PHOTO ? "eager" : "lazy"} {...(n === FIRST_PHOTO ? { fetchPriority: "high" as const } : {})}
            className={`h-full w-full object-cover object-[right_center] ${reduced ? "" : n % 2 ? "sjb-kenburns sjb-kenburns--rev" : "sjb-kenburns"}`} />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${navy} 15%, ${navy}cc 45%, transparent 85%)` }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: GRIT }} />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 140px 30px rgb(0 0 0 / 0.55)" }} />
      {PLATES.map((p, n) => p.feature && <SjbHeroFeature key={p.id} id={p.feature} active={n === i} reduced={reduced} />)}
      <div className="relative mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:px-10 sm:py-14 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="flex items-center gap-2 text-base font-bold italic uppercase tracking-wide" style={{ color: gold }}>
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 motion-reduce:animate-none" style={{ background: gold }} /><span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: gold }} /></span>
            {SJB_EVENT.matchupLabel}
          </p>
          <div className="relative mt-4 max-w-[900px]">
            <h1 aria-label={SJB_EVENT.shortName}>
              <SjbHeroLettering face={colours.face} shadow={colours.shadow} aria-hidden className="block h-auto w-full" />
            </h1>
            <div className="mt-1 flex justify-end font-sans">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Edit hero lettering colours" title="Edit hero lettering colours" className="text-white/75 hover:bg-white/10 hover:text-white"><Palette className="size-4" /></Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-72 font-sans">
                  <p className="mb-3 text-sm font-semibold">Hero lettering colours</p>
                  <div className="flex gap-6">
                    <label className="flex flex-col gap-2 text-sm">Letter face<input aria-label="Letter face colour" type="color" value={colours.face} onChange={(e) => updateColours({ ...colours, face: e.target.value })} className="h-9 w-20 cursor-pointer rounded border border-border bg-background" /></label>
                    <label className="flex flex-col gap-2 text-sm">Letter shadow<input aria-label="Letter shadow colour" type="color" value={colours.shadow} onChange={(e) => updateColours({ ...colours, shadow: e.target.value })} className="h-9 w-20 cursor-pointer rounded border border-border bg-background" /></label>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Button size="sm" variant="secondary" onClick={() => updateColours({ ...colours, face: gold })}><span aria-hidden className="size-3 rounded-sm" style={{ background: gold }} />Yellow</Button>
                    <Button size="sm" variant="ghost" onClick={() => updateColours(SJB_HERO_DEFAULT_COLOURS)}><RotateCcw className="size-4" />Reset</Button>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">Colour preference saved in this browser.</p>
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <p className="mt-3 text-xl font-medium uppercase tracking-wide text-white/90">{SJB_EVENT.venue} · {SJB_EVENT.city}</p>
          <p className="text-xl font-medium uppercase tracking-wide text-white/90">{SJB_EVENT.datesLabel} · {SJB_EVENT.kickoffLabel}</p>
          <p className="text-lg font-medium uppercase text-white/75">{SJB_EVENT.localKickoffLabel}</p>
          <nav aria-label="Official event actions" className="mt-5 max-w-2xl font-sans tracking-normal">
            <div className="flex flex-wrap items-center gap-1.5">
              <Button asChild className="rounded-sm shadow-none"><a href={SJB_EVENT.ticketsUrl} target="_blank" rel="noopener noreferrer"><Ticket />Buy tickets<ExternalLink className="ml-1 opacity-70" /></a></Button>
              <Button asChild variant="ghost" className="rounded-sm text-icon-inverse hover:bg-icon-inverse/10 hover:text-icon-inverse"><a href={SJB_EVENT.websiteUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />Official website</a></Button>
              <Button asChild variant="ghost" className="rounded-sm text-icon-inverse hover:bg-icon-inverse/10 hover:text-icon-inverse"><a href={SJB_EVENT.calendarUrl}><CalendarPlus />Add to calendar</a></Button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1 border-t border-icon-inverse/20 pt-2">
              <Button asChild variant="ghost" size="sm" className="rounded-sm text-icon-inverse/85 hover:bg-icon-inverse/10 hover:text-icon-inverse"><a href={SJB_EVENT.directionsUrl} target="_blank" rel="noopener noreferrer"><MapPin />Directions</a></Button>
              <Button asChild variant="ghost" size="sm" className="rounded-sm text-icon-inverse/85 hover:bg-icon-inverse/10 hover:text-icon-inverse"><a href={SJB_EVENT.mediaUrl} target="_blank" rel="noopener noreferrer"><BadgeCheck />Media credentials</a></Button>
              <Button asChild variant="ghost" size="sm" className="rounded-sm text-icon-inverse/85 hover:bg-icon-inverse/10 hover:text-icon-inverse"><a href={SJB_EVENT.sponsorshipUrl} target="_blank" rel="noopener noreferrer"><Handshake />Sponsorship</a></Button>
              <Button asChild variant="ghost" size="sm" className="rounded-sm text-icon-inverse/85 hover:bg-icon-inverse/10 hover:text-icon-inverse"><a href={`mailto:${SJB_EVENT.contactEmail}`}><Mail />Contact</a></Button>
            </div>
          </nav>
          <div className="mt-6 inline-block rounded-md border-2 p-2 sm:p-3" role="timer" aria-label="Countdown to kickoff"
            style={{ borderColor: "#2a2a2a", background: "linear-gradient(#141414, #050505)", boxShadow: `0 10px 30px rgb(0 0 0 / .55), inset 0 0 0 1px ${gold}33` }}>
            <div className="mb-2 flex items-center justify-between px-1 text-sm font-bold italic uppercase tracking-[0.18em]">
              <span style={{ color: gold }}>Kickoff</span>
              <span className="text-white/60">{SJB_EVENT.datesLabel}</span>
            </div>
            <div className="flex items-end gap-1.5 sm:gap-2">
              {(parts ?? [["Days", "--"], ["Hrs", "--"], ["Min", "--"], ["Sec", "--"]]).map(([label, v], n) => (
                <div key={label} className="flex items-end gap-1.5 sm:gap-2">
                  {n > 0 && <span aria-hidden className="pb-7 text-3xl font-bold sm:text-4xl" style={{ color: `${gold}aa` }}>:</span>}
                  <div className="text-center">
                    <div className="relative overflow-hidden rounded-sm border px-2 py-1 sm:px-3"
                      style={{ borderColor: "#333", background: "repeating-linear-gradient(0deg, #0b0b0b 0 2px, #000 2px 4px)" }}>
                      <div className="font-mono text-4xl font-bold tabular-nums leading-none sm:text-5xl"
                        style={{ color: gold, textShadow: `0 0 6px ${gold}cc, 0 0 18px ${gold}66` }}>
                        {typeof v === "number" ? String(v).padStart(label === "Days" ? 3 : 2, "0") : v}
                      </div>
                      <div aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-black/80" />
                    </div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-white/75">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* The dark-ground mark: full colour with its supplied white outline,
            kept small and in one corner. Padding holds the brand's 1x clear
            space at every size — x is the ribbon height, 14.47% of the badge
            width, so 10px around a 64px mark, 12px around 80px, 20px around
            128px. It leads the stack on phone and sits top-right on desktop. */}
        {logo && (
          <div className={`order-first flex justify-end p-2.5 transition-opacity duration-700 sm:p-3 md:absolute md:right-6 md:top-6 md:z-10 md:p-5 lg:right-10 ${PLATES[i]?.feature ? "md:opacity-0" : ""}`}>
            <img src={logo.svg} alt="TransPerfect San Juan Bowl logo — white-outline mark for dark backgrounds"
              className="h-16 w-16 object-contain sm:h-20 sm:w-20 md:h-28 md:w-28" />
          </div>
        )}
      </div>
      <div className="relative flex min-h-6 justify-end px-6 sm:px-10">
        {PLATES.map((p, n) => p.plate && (
          <div key={p.id} aria-hidden={n !== i} className={`absolute bottom-0 right-6 text-sm font-bold italic uppercase tracking-wide transition-opacity duration-[1800ms] sm:right-10 ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            {(() => {
              const body = <><span style={{ color: gold }}>{p.plate.label}</span>{p.plate.place && <span className="text-white/75"> · {p.plate.place}</span>}</>;
              if (p.feature) return linkable && p.plate.link
                ? <Link to={p.feature === "team-south-alabama" ? "/events/san-juan-bowl/teams/south-alabama" : p.feature === "team-fresno-state" ? "/events/san-juan-bowl/teams/fresno-state" : p.feature === "teams" ? "/events/san-juan-bowl/stadium" : p.feature === "pregame" ? "/events/san-juan-bowl/tailgate" : "/events/san-juan-bowl/main-stage"} tabIndex={n === i ? 0 : -1} aria-label={p.feature.startsWith("team-") ? `Open ${p.label} team assets` : `Open ${p.area} area`} className="inline-flex size-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-white" style={{ background: gold }}><ArrowRight className="size-4" style={{ color: navy }} /></Link>
                : null;
              return linkable && p.plate.link
                ? <a href={p.plate.link} tabIndex={n === i ? 0 : -1} className="inline-flex items-center gap-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-white">{body}<ArrowRight className="size-4" style={{ color: gold }} /></a>
                : <span>{body}</span>;
            })()}
          </div>
        ))}
      </div>
      <div className="relative flex gap-1.5 px-6 pb-4 pt-2 sm:px-10">
        {PLATES.map((p, n) => (
          <button key={p.id} type="button" aria-label={p.plate ? `Show ${p.plate.label}` : p.label ? `Show ${p.label} background` : `Show background ${n + 1}`} aria-current={n === i}
            onClick={() => setI(n)} className="relative h-1 w-8 overflow-hidden rounded-full focus-visible:outline-2 focus-visible:outline-white"
            style={{ background: "rgba(255,255,255,.3)" }}>
            {n === i && <span key={`${i}`} aria-hidden className="sjb-progress absolute inset-y-0 left-0" style={{ background: gold, animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />}
          </button>
        ))}
      </div>
      <SjbSiteNav />
      <div className="relative border-t border-white/15 py-2" style={{ background: `${navy}cc` }}>
        <p className="sr-only">{ticker.join(" · ")}</p>
        <div aria-hidden className="overflow-hidden">
          <div className="sjb-marquee flex w-max items-center gap-6 whitespace-nowrap px-3 text-sm font-bold italic uppercase tracking-[0.15em]">
            {[...ticker, ...ticker, ...ticker, ...ticker].map((t, n) => (
              <span key={n} className="flex items-center gap-6">
                <span style={{ color: t === "SANJUANBOWL.COM" ? gold : "rgba(255,255,255,0.8)" }}>{t}</span>
                <span className="sjb-pulse-bar inline-block h-3 w-[3px] rounded-full" style={{ background: n % 2 ? sky : gold }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
