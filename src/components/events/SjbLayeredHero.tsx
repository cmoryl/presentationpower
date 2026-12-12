// Layered Bowl hero: the designer's Canva layers placed one by one instead of a flat picture, so
// each can settle in gently and be re-placed per screen shape (wide banner, square, tall phone).
// Placement on wide screens is the artboard's own; narrower shapes are set in sjb-layered-hero.css.
// Nothing is redrawn or recoloured here: every picture is the exported layer or a supplied logo.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import "@fontsource/barlow-condensed/700-italic.css";
import "@/styles/sjb-layered-hero.css";
import { SJB_TEAM_HERO_ARTBOARD as ART, type SjbHeroBox, type SjbTeamPageHeroLayers } from "@/lib/sjb-team-page-heroes";

export interface SjbLayeredHeroProps {
  layers: SjbTeamPageHeroLayers;
  teamLogo: string;
  bowlLogo: string;
  date: string;
  venue: string;
  /** Read out in place of the layers, which are decorative on their own. */
  label: string;
  className?: string;
}

const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(3)}%`;
const place = ([x, y, w, h]: SjbHeroBox) => ({ "--x": pct(x, ART.width), "--y": pct(y, ART.height), "--w": pct(w, ART.width), "--h": pct(h, ART.height) }) as CSSProperties;

export function SjbLayeredHero({ layers, teamLogo, bowlLogo, date, venue, label, className }: SjbLayeredHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  // Hold the entrance until the pictures have arrived (or 1.5 s at most), so layers never animate in empty.
  useEffect(() => {
    const imgs = Array.from(ref.current?.querySelectorAll("img") ?? []);
    let live = true;
    const done = () => { if (live) setReady(true); };
    const cap = window.setTimeout(done, 1500);
    void Promise.all(imgs.map((img) => img.complete ? null : new Promise<void>((r) => { img.addEventListener("load", () => r(), { once: true }); img.addEventListener("error", () => r(), { once: true }); }))).then(done);
    return () => { live = false; window.clearTimeout(cap); };
  }, []);
  return (
    <div className={`sjb-lh-wrap ${className ?? ""}`}><div ref={ref} role="img" aria-label={label} data-ready={ready || undefined} className="sjb-lh">
      <img aria-hidden alt="" src={layers.background.src} width={layers.background.width} height={layers.background.height} fetchPriority="high" className="sjb-lh-bg" />
      <div aria-hidden className="sjb-lh-scrim" />
      <img aria-hidden alt="" src={layers.player.src} width={layers.player.width} height={layers.player.height} style={place(layers.player.box)} className="sjb-lh-player" />
      <div aria-hidden className="sjb-lh-fade" />
      <img aria-hidden alt="" src={layers.namePlate.src} width={layers.namePlate.width} height={layers.namePlate.height} style={place(layers.namePlate.box)} className="sjb-lh-plate" />
      <img aria-hidden alt="" src={teamLogo} style={place(layers.teamLogo)} className="sjb-lh-logo" />
      <p aria-hidden style={place(layers.date)} className="sjb-lh-date">{date}</p>
      <p aria-hidden style={place(layers.venue)} className="sjb-lh-venue">{venue}</p>
      <img aria-hidden alt="" src={bowlLogo} style={place(layers.bowlLogo)} className="sjb-lh-crest" />
    </div></div>
  );
}
