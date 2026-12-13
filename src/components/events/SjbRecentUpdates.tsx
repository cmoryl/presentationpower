// Auto-advancing slider of the latest Bowl creations and refreshes.
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Download, Pause, Play } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_RECENT_UPDATES } from "@/lib/sjb-recent-updates";
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import { useSessionUser } from "@/hooks/use-session-user";
import { SjbNotForRelease } from "@/components/events/sjb-pages/SjbNotForRelease";
import { canShowBowlAreaLink } from "@/lib/sjb-area-links";
import endzoneSanJuan from "@/assets/sjb-recent-field/sjb-endzone-san-juan-turf.webp.asset.json";
import endzoneBowl from "@/assets/sjb-recent-field/sjb-endzone-bowl-turf.webp.asset.json";
import sidelineTurf from "@/assets/sjb-recent-field/sjb-sideline-turf.webp.asset.json";

const gold = SJB_COLORS.find((c) => c.id === "gold")?.hex;
const navy = SJB_COLORS.find((c) => c.id === "navy")?.hex;
const sky = SJB_COLORS.find((c) => c.id === "sky")?.hex;
const CARD =
  "group relative block w-72 shrink-0 snap-start overflow-hidden rounded-lg border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const STEP_MS = 4500;
const YARDS = [10, 20, 30, 40, 50, 40, 30, 20];

export function SjbRecentUpdates() {
  const userId = useSessionUser();
  const share = useRouterState({ select: state => state.location.pathname.startsWith("/share/") });
  const updates = SJB_RECENT_UPDATES.filter(update => canShowBowlAreaLink(update.link?.to, Boolean(userId), share));
  const track = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Card under the pointer or keyboard focus: its yard numbers and field lines light up.
  const [hover, setHover] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const n = updates.length;

  // Glide to a card with an eased, timed scroll. Snapping is switched off while it runs (snap plus
  // browser smooth scrolling stutters), and a touch, wheel or press hands control straight back.
  const glide = useRef<number | null>(null);
  const stopGlide = useCallback(() => {
    if (glide.current !== null) cancelAnimationFrame(glide.current);
    glide.current = null;
    if (track.current) track.current.style.scrollSnapType = "";
  }, []);
  useEffect(() => stopGlide, [stopGlide]);
  const go = useCallback((idx: number) => {
    const el = track.current;
    const next = (idx + n) % n;
    const card = el?.children[next] as HTMLElement | undefined;
    setActive(next);
    if (!el || !card) return;
    const to = Math.max(0, Math.min(card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || "0"), el.scrollWidth - el.clientWidth));
    const from = el.scrollLeft;
    stopGlide();
    if (Math.abs(to - from) < 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.scrollLeft = to; return; }
    // One card takes about a second; the long run back to the start is slower but capped.
    const ms = Math.min(2200, 950 + Math.max(0, Math.abs(to - from) - 320) * 0.35);
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    el.style.scrollSnapType = "none";
    let start = 0;
    const frame = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / ms);
      el.scrollLeft = from + (to - from) * ease(t);
      if (t < 1) glide.current = requestAnimationFrame(frame);
      else { glide.current = null; el.style.scrollSnapType = ""; }
    };
    glide.current = requestAnimationFrame(frame);
  }, [n, stopGlide]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);
  useEffect(() => {
    if (!playing || paused) return;
    const t = setTimeout(() => go(active + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [active, playing, paused, go]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    field.current?.style.setProperty("--sx", `${el.scrollLeft}px`);
    const w = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
    const idx = Math.round(el.scrollLeft / (w + 16));
    if (idx !== active && Math.abs(idx - active) > 0 && !playing) setActive(Math.min(n - 1, idx));
  };

  const touch = (idx: number) => ({ onMouseEnter: () => setHover(idx), onMouseLeave: () => setHover(null), onFocus: () => setHover(idx), onBlur: () => setHover(null) });

  // Field rails: hash marks and yard numbers travel with the cards (each card sits on a yard line),
  // and a gold marker runs to the card on show.
  const rail = (side: "top" | "bottom") => (
    <div aria-hidden className={`sjb-field-rail sjb-field-rail--${side}`}>
      <div className="sjb-field-run">
        {updates.map((u, idx) => <span key={u.title} className="sjb-field-yard" data-on={idx === hover ? "" : undefined} style={{ "--i": idx } as CSSProperties}>{YARDS[idx % YARDS.length]}</span>)}
        <span className="sjb-field-marker" />
        <span className="sjb-field-hover" />
      </div>
    </div>
  );

  return (
    <section aria-label="Recent updates" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(active + 1); if (e.key === "ArrowLeft") go(active - 1); }}>
      <div ref={field} data-recent-field className="sjb-site-band sjb-field" data-hovering={hover === null ? undefined : ""} style={{ "--field": navy, "--field-mark": gold, "--field-hover": sky, "--at": active, "--hv": hover ?? active, "--n": n } as CSSProperties}>
      {rail("top")}
      <div ref={track} onScroll={onScroll} onWheel={stopGlide} onTouchStart={stopGlide} onPointerDown={stopGlide} data-recent-track className="sjb-field-track flex snap-x snap-mandatory gap-4 overflow-x-auto py-4 motion-reduce:scroll-auto [scrollbar-width:none]">
        {updates.map((u, idx) => {
          const on = idx === active;
          const body = (
            <>
              <div className="relative flex h-44 items-center justify-center overflow-hidden bg-muted">
                <img src={u.image} alt="" loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                {/not for release/i.test(u.detail) && <SjbNotForRelease variant="overlay" />}{idx === 0 && !/not for release/i.test(u.detail) && <span className="absolute left-2 top-2 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase" style={{ background: gold, color: navy }}>New</span>}
              </div>
              <div className="p-4">
                {u.date && <p className="text-xs font-semibold text-primary">{u.date}</p>}
                <p className="mt-1 flex items-center gap-1.5 font-semibold text-foreground group-hover:text-primary">
                  {u.file && <Download aria-hidden className="h-3.5 w-3.5 shrink-0 text-primary" />}
                  {u.title}
                </p>
                <p className="text-[13px] text-muted-foreground">{u.detail}</p>
              </div>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-border">
                {on && <div key={`${active}-${playing && !paused}`} className={playing && !paused ? "sjb-progress h-full" : "h-full w-full"}
                  style={{ background: gold, animationDuration: `${STEP_MS}ms` }} />}
              </div>
            </>
          );
          const cls = `${CARD} ${on ? "border-primary shadow-md" : "border-border"}`;
          return u.file ? (
            <a key={u.title} href={u.file.href} download={u.file.download} className={cls} {...touch(idx)}>{body}</a>
          ) : (
            <Link key={u.title} {...u.link} className={cls} {...touch(idx)}>{body}</Link>
          );
        })}
        {/* End zones past the first and last card (kept after the cards so card positions stay 0…n-1). Decorative; pointing at one calls the touchdown. */}
        {/* End zones: AI-rendered turf pictures (decoration only, not event photography). */}
        <div aria-hidden data-endzone="left" className="sjb-endzone sjb-endzone--left"><div className="sjb-endzone-art" style={{ backgroundImage: `url(${endzoneSanJuan.url})`, "--ar": 0.4627 } as CSSProperties} /><span className="sjb-endzone-word--egg">Touchdown!</span></div>
        <div aria-hidden data-endzone="right" className="sjb-endzone sjb-endzone--right"><div className="sjb-endzone-art" style={{ backgroundImage: `url(${endzoneBowl.url})`, "--ar": 0.5073 } as CSSProperties} /><span className="sjb-endzone-word--egg">Touchdown!</span></div>
      </div>
      {rail("bottom")}
      </div>
      {/* Sideline apron: AI-rendered navy turf (decoration only) carrying the controls, fading into the Event areas band below. */}
      <div data-recent-sideline className="sjb-site-band sjb-sideline flex items-center justify-center gap-3" style={{ "--field": navy, "--field-mark": gold, backgroundImage: `url(${sidelineTurf.url})` } as CSSProperties}>
        <Button variant="ghost" size="icon" aria-label="Previous update" onClick={() => go(active - 1)}><ChevronLeft aria-hidden /></Button>
        <Button variant="ghost" size="icon" aria-label={playing ? "Pause slider" : "Play slider"} onClick={() => setPlaying((p) => !p)}>{playing ? <Pause aria-hidden /> : <Play aria-hidden />}</Button>
        <p aria-live="off" className="min-w-16 text-center text-sm font-semibold tabular-nums text-white/80 sm:hidden">{active + 1} / {n}</p>
        <div className="hidden max-w-[70vw] flex-wrap justify-center gap-1.5 sm:flex">
        {updates.map((u, idx) => (
          <button key={u.title} type="button" aria-label={`Go to ${u.title}`} aria-current={idx === active}
            onClick={() => go(idx)} data-on={idx === active ? "" : undefined} className={`sjb-sideline-dot h-1.5 rounded-full transition-all ${idx === active ? "w-6" : "w-1.5"}`} />
        ))}
      </div>
        <Button variant="ghost" size="icon" aria-label="Next update" onClick={() => go(active + 1)}><ChevronRight aria-hidden /></Button>
      </div>
    </section>
  );
}
