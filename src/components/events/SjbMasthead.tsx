// Shared San Juan Bowl micro-site masthead: one dark game-night band (stadium
// plate, grit, Light-social lettering) plus the Bowl section nav, so every Bowl
// page reads as one site inside Element. Facts only from SJB_EVENT.
import { SjbLanguageSwitch } from "./SjbLanguage";
import { Link, useRouterState } from "@tanstack/react-router";
import { useSessionUser } from "@/hooks/use-session-user";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { sjbNavPillars } from "@/lib/sjb-nav-pillars";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/700-italic.css";
import { SJB_EVENT, SJB_COLORS, SJB_LOGOS } from "@/lib/san-juan-bowl";
import { SJB_STADIUM_RENDERS } from "@/lib/sjb-stadium-renders";
import { SjbSectionIcon } from "./SjbSectionIcon";
import { SjbHeroLettering } from "./SjbHeroLettering";
import { readSjbHeroColours, SJB_HERO_COLOUR_KEY, SJB_HERO_DEFAULT_COLOURS } from "@/lib/sjb-hero-colours";

export const SJB_BOWL_FONT = '"Barlow Condensed", sans-serif';
export const SJB_GRIT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.6 -.55'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)?.hex ?? "#000";
const PLATE = SJB_STADIUM_RENDERS.find((r) => r.ratio === "2:1") ?? SJB_STADIUM_RENDERS[0];


const SECTION: Record<string, string> = {
  "brand-kit": "Brand kit", designers: "Designer files", guide: "Brand guide", lettering: "Lettering spec",
  "single-colour": "Single-colour logos", billboards: "Digital billboards",
  social: "Social artwork", "social-sets": "Multi-size ad sets", assets: "Master assets", "logo-basics": "Logo one-sheet", app: "App backgrounds", sponsors: "Sponsors", "stadium-policies": "Stadium policies",
  stadium: "Stadium", badges: "Attendee badges", tshirts: "T-shirts", production: "Production register",
  "email-banners": "Email banners", "social-calendar": "Social calendar", "sonesta-screen": "Sonesta screen", tailgate: "Tailgate", "creator-zone": "Next year · Creator Zone",
  "south-alabama": SJB_EVENT.away.name, "fresno-state": SJB_EVENT.home.name,
};

function useBowlPath() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const share = pathname.startsWith("/share/");
  const parts = pathname.replace(/^\/(events|share)\/san-juan-bowl\/?/, "").split("/").filter(Boolean);
  return { share, parts };
}

/** Section tabs across the Bowl site (app only; share links keep their own tabs).
 *  The row lifts to the top of the screen once its own place scrolls away, so
 *  visitors can jump between Bowl sections without hunting back up the page.
 *  It pins under the Element header where one is rendered, and to the very top
 *  on the shell-less Bowl pages (badges, T-shirts, calendar, policies). */
export function SjbSiteNav({ className = "" }: { className?: string }) {
  const userId = useSessionUser();
  const { share, parts } = useBowlPath();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash.replace(/^#/, '') });
  const sentinelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const stuckRef = useRef(false);
  const [line, setLine] = useState(0);
  const [stuck, setStuck] = useState(false);
  const [flowH, setFlowH] = useState(0);
  const [edges, setEdges] = useState({ left: false, right: false });
  const rowRef = useRef<HTMLDivElement>(null);
  const browse = (direction: number) => {
    const nav = navRef.current;
    if (nav) nav.scrollBy({ left: direction * nav.clientWidth * 0.75, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => setEdges({ left: nav.scrollLeft > 2, right: nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 2 });
    const revealActive = () => {
      // Opening a menu can resize the page when its scrollbar is locked.
      // Keep its trigger in place rather than scrolling back to the current page.
      if (nav.querySelector('[data-state="open"]')) { measure(); return; }
      const active = nav.querySelector<HTMLElement>('[data-bowl-active="true"]');
      if (active) {
        const box = active.getBoundingClientRect(), viewport = nav.getBoundingClientRect();
        if (box.left < viewport.left) nav.scrollLeft += box.left - viewport.left - 8;
        else if (box.right > viewport.right) nav.scrollLeft += box.right - viewport.right + 8;
      }
      measure();
    };
    const observer = new ResizeObserver(revealActive);
    observer.observe(nav);
    if (nav.firstElementChild) observer.observe(nav.firstElementChild);
    nav.addEventListener("scroll", measure, { passive: true });
    revealActive();
    return () => { observer.disconnect(); nav.removeEventListener("scroll", measure); };
  }, [share, userId, pathname, hash, stuck]);
  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[data-bowl-active="true"]');
    if (!nav || !active) return;
    const box = active.getBoundingClientRect(), viewport = nav.getBoundingClientRect();
    if (box.left < viewport.left) nav.scrollLeft += box.left - viewport.left - 8;
    else if (box.right > viewport.right) nav.scrollLeft += box.right - viewport.right + 8;
  }, [pathname, hash, userId]);

  // Sticky line = the Element header's height, or 0 when the page has none.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-app-shell] > header");
    const measure = () => setLine(header ? Math.round(header.getBoundingClientRect().height) : 0);
    measure();
    if (!header) return;
    const ro = new ResizeObserver(measure);
    ro.observe(header);
    return () => ro.disconnect();
  }, [pathname]);

  // Stick once the row's own slot has scrolled up past the line. A scroll
  // listener (not IntersectionObserver) so it also re-checks after route
  // changes and HMR, where an observer can miss the transition.
  useEffect(() => {
    const update = () => {
      const sentinel = sentinelRef.current;
      if (!sentinel) return;
      // Phones use the bottom quick menu instead, so the row stays in the page there.
      const next = window.innerWidth >= 768 && sentinel.getBoundingClientRect().top < line;
      stuckRef.current = next;
      setStuck((prev) => (prev === next ? prev : next));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [line]);

  // Height of the row while it still sits in the page: that is the space the
  // placeholder holds open, so lifting the row out never shifts the content below.
  useEffect(() => {
    const nav = rowRef.current;
    if (!nav) return;
    const set = () => { if (!stuckRef.current) setFlowH(nav.getBoundingClientRect().height); };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(nav);
    return () => ro.disconnect();
  }, []);

  if (share) return null;
  const pillars = sjbNavPillars(Boolean(userId));
  const exactPillars = hash ? pillars.filter(p => p.areas.some(a => a.tools.some(t => t.link.to === pathname && t.link.hash === hash))) : [];
  const activePillar = (hash === 'step-and-repeat' ? exactPillars.find(p => p.id === 'signage') : exactPillars[0])
    ?? pillars.find(p => p.areas.some(a => a.tools.some(t => t.link.to === pathname)));
  const top = parts[0] ?? "";
  const navy = hex("navy"), gold = hex("gold");
  const style: CSSProperties = {
    fontFamily: SJB_BOWL_FONT,
    background: stuck ? navy : `${navy}e6`,
    ...(stuck
      ? { position: "fixed", top: line, left: 0, right: 0, zIndex: 20, boxShadow: "0 14px 30px rgb(0 0 0 / .5)" }
      : null),
  };
  return (
    <>
      <div ref={sentinelRef} aria-hidden className="h-px" />
      {stuck && <div aria-hidden style={{ height: flowH }} />}
      <div ref={rowRef}
        className={`sjb-site-nav relative flex items-center border-t border-white/15 ${stuck ? "sjb-site-nav--stuck" : ""} ${className}`}
        style={style}>
        {edges.left && <Button variant="ghost" size="icon" aria-label="Previous Bowl sections" title="Previous Bowl sections" onClick={() => browse(-1)} className="shrink-0 rounded-none text-white hover:bg-white/10 hover:text-white"><ChevronLeft aria-hidden /></Button>}
        <nav ref={navRef} aria-label="San Juan Bowl sections" className="min-w-0 flex-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
        <ul className="mx-auto flex w-max min-w-full justify-center gap-1 px-4 sm:px-8">
          <li>
            <Button asChild variant="ghost" className="sjb-site-nav-link h-auto min-w-20 flex-col gap-2 rounded-none border-b-[3px] px-3 py-4 text-[15px] font-bold italic uppercase text-white/75 hover:bg-white/5 hover:text-white" style={{ borderColor: top === "" ? gold : "transparent", color: top === "" ? gold : undefined }}>
              <Link to="/events/$eventId" params={{ eventId: "san-juan-bowl" }} preload="intent" data-bowl-active={top === ""} aria-current={top === "" ? "page" : undefined}><SjbSectionIcon section="" className="size-6 shrink-0" />Overview</Link>
            </Button>
          </li>
          {pillars.map((pillar) => {
            const active = activePillar?.id === pillar.id;
            return (
              <li key={pillar.id}>
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <Button variant="ghost" disabled={pillar.disabled}
                      data-bowl-active={active}
                      className="sjb-site-nav-link group h-auto min-w-20 flex-col gap-2 rounded-none border-b-[3px] px-3 py-4 text-[15px] font-bold italic uppercase text-white/75 hover:bg-white/5 hover:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white focus-visible:outline-white"
                      style={{ borderColor: active ? gold : "transparent", color: active ? gold : undefined }}>
                      <SjbSectionIcon section={pillar.icon} className="size-6 shrink-0" />
                      <span className="flex items-center gap-1 whitespace-nowrap">{pillar.label}<ChevronDown className="size-3 motion-safe:transition-transform group-data-[state=open]:rotate-180" aria-hidden /></span>
                    </Button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.Content aria-label={pillar.label} align="start" sticky="always" sideOffset={8} collisionPadding={12} style={Object.fromEntries(SJB_COLORS.map(c => [`--sjb-${c.id}`, c.hex])) as CSSProperties} className="sjb-submenu z-50 flex max-h-[min(80dvh,var(--radix-dropdown-menu-content-available-height))] max-w-[calc(100vw-24px)] flex-col overflow-hidden motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-2">
                      <div className="sjb-submenu-head grid shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                        <SjbSectionIcon section={pillar.icon} className="size-7 shrink-0" />
                        <span className="sjb-submenu-title min-w-0">{pillar.label}</span>
                        <DropdownMenu.Item asChild>
                          <Button variant="ghost" size="icon" aria-label="Close Bowl menu" title="Close Bowl menu" className="sjb-submenu-close size-11 shrink-0 rounded-none"><X className="size-5" aria-hidden /></Button>
                        </DropdownMenu.Item>
                      </div>
                      <div className="sjb-submenu-body min-h-0 overflow-y-auto overscroll-contain">
                      {pillar.areas.map((area, i) => (
                        <DropdownMenu.Group key={area.id}>
                          {i > 0 && <DropdownMenu.Separator className="sjb-submenu-separator" />}
                          <DropdownMenu.Label className="sjb-submenu-label grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2"><span className="min-w-0">{area.title}</span>{area.comingSoon && <Badge variant="secondary" className="normal-case">Coming soon</Badge>}</DropdownMenu.Label>
                          {area.tools.map((tool, index) => {
                            const current = tool.link.to === pathname && (tool.link.hash ?? "") === hash;
                            return <DropdownMenu.Item key={tool.label} asChild>
                            <Link {...tool.link} preload="intent" aria-current={current ? "location" : undefined} className="sjb-submenu-link group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 outline-none motion-safe:transition-colors">
                              <span className="sjb-submenu-number" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
                              <span className="min-w-0">
                                <span className="sjb-submenu-link-title block">{tool.label}</span>
                                <span className="sjb-submenu-detail mt-1 block">{tool.detail}</span>
                              </span>
                              {current ? <Check className="sjb-submenu-arrow size-4 shrink-0" aria-hidden /> : <ArrowRight className="sjb-submenu-arrow size-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5" aria-hidden />}
                            </Link>
                          </DropdownMenu.Item>;
                          })}
                        </DropdownMenu.Group>
                      ))}
                      </div>
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
              </li>
            );
          })}
        </ul>
        </nav>
        {edges.right && <Button variant="ghost" size="icon" aria-label="Next Bowl sections" title="Next Bowl sections" onClick={() => browse(1)} className="shrink-0 rounded-none text-white hover:bg-white/10 hover:text-white"><ChevronRight aria-hidden /></Button>}
        <SjbLanguageSwitch className="sjb-lang--nav" />
      </div>
    </>
  );
}

export function SjbMasthead() {
  const { parts } = useBowlPath();
  const [colours, setColours] = useState(SJB_HERO_DEFAULT_COLOURS);
  useEffect(() => {
    const refresh = () => {
      try { setColours(readSjbHeroColours(localStorage.getItem(SJB_HERO_COLOUR_KEY))); } catch { /* Storage may be disabled. */ }
    };
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  const seg = parts[parts.length - 1] ?? "brand-kit";
  const title = SECTION[seg] ?? "Brand kit";
  const TitleTag = ["tailgate", "production", "creator-zone", "stadium"].includes(seg) ? "h1" : "p";
  const navy = hex("navy"), gold = hex("gold"), sky = hex("sky");
  const logo = SJB_LOGOS.find((l) => l.id === "dark");
  // Team pages open straight on their own full-width banner: menu only, no title band.
  if (parts[0] === "teams") return <header data-sjb-masthead="nav-only" className="text-white" style={{ background: navy, fontFamily: SJB_BOWL_FONT }}><SjbSiteNav className="sjb-site-nav--top" /></header>;
  return (
    <header data-sjb-masthead className="sjb-site-band relative overflow-hidden text-white" style={{ background: navy, fontFamily: SJB_BOWL_FONT }}>
      <SjbSiteNav className="sjb-site-nav--top" />
      {/* One banner per page: stadium plate, slanted navy panel, lettering, page title and logo settle in as separate layers. */}
      <div key={seg} className="sjb-mh relative overflow-hidden">
        {PLATE && <img src={PLATE.src} alt="" aria-hidden className="sjb-mh-bg absolute inset-0 h-full w-full object-cover object-[center_60%]" />}
        <div aria-hidden className="sjb-mh-scrim absolute inset-0" style={{ "--mh-navy": navy } as CSSProperties} />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: SJB_GRIT }} />
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 120px 20px rgb(0 0 0 / 0.45)" }} />
        <div className="sjb-mh-inner relative mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-7 sm:px-8 sm:py-10">
          <div className="min-w-0 flex-1">
            <SjbHeroLettering face={colours.face} shadow={colours.shadow}
              role="img" aria-label={SJB_EVENT.shortName} className="sjb-mh-letter block h-auto w-full max-w-[220px] sm:max-w-[280px]" />
            <TitleTag className="sjb-mh-title mt-3 text-5xl font-bold italic uppercase leading-[0.92] sm:text-6xl lg:text-7xl">
              {title}
            </TitleTag>
            <p className="sjb-mh-date mt-3 text-sm font-medium uppercase tracking-wide text-white/85">
              <span style={{ color: gold }}>{SJB_EVENT.datesLabel}</span> · {SJB_EVENT.venue} · {SJB_EVENT.city}
            </p>
          </div>
          {logo && <img src={logo.svg} alt="San Juan Bowl logo" className="sjb-mh-logo h-20 w-20 shrink-0 object-contain sm:h-36 sm:w-36" />}
        </div>
      </div>
    </header>
  );
}
