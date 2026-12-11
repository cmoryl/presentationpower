// San Juan Bowl event home: area map grouped by the same six pillars as the
// masthead, so every page is one click away without long stacked lists.
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { sjbNavPillars } from "@/lib/sjb-nav-pillars";
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import { useSessionUser } from "@/hooks/use-session-user";
import { Badge } from "@/design-system/element";
import { SjbSectionIcon } from "./SjbSectionIcon";

const navy = SJB_COLORS.find((c) => c.id === "navy")?.hex;
const gold = SJB_COLORS.find((c) => c.id === "gold")?.hex;

export function SjbEventAreas() {
  const userId = useSessionUser();
  const pillars = sjbNavPillars(Boolean(userId));
  return (
    <section aria-labelledby="bowl-areas" className="mt-10">
      <h2 id="bowl-areas" className="flex items-center gap-3 text-lg font-semibold text-foreground">
        <span aria-hidden className="h-5 w-1 rounded-full" style={{ background: gold }} />
        Event areas
      </h2>
      <p className="text-sm text-muted-foreground">Pick an area to find everything for it.</p>
      <div className="mt-8 space-y-12">
        {pillars.map((p, pi) => {
          const count = p.areas.reduce((n, a) => n + a.tools.length, 0);
          return (
            <section key={p.id} aria-labelledby={`pillar-${p.id}`}>
              <header className="relative mb-5 flex items-end gap-4 overflow-hidden rounded-md px-5 py-4 text-white [clip-path:polygon(0_0,100%_0,calc(100%-18px)_100%,0_100%)]" style={{ background: navy }}>
                <span aria-hidden className="pointer-events-none absolute -right-6 top-0 h-full w-40 -skew-x-[20deg] opacity-90" style={{ background: `repeating-linear-gradient(90deg, ${gold} 0 6px, transparent 6px 16px)` }} />
                <span aria-hidden className="font-['Barlow_Condensed'] text-5xl font-bold italic leading-[0.8] tabular-nums" style={{ color: gold, WebkitTextStroke: "1px rgb(255 255 255 / .25)" }}>{String(pi + 1).padStart(2, "0")}</span>
                <span className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/20" style={{ color: gold }}>
                  <SjbSectionIcon section={p.icon} className="h-4.5 w-4.5" />
                </span>
                <div className="relative min-w-0">
                  <h3 id={`pillar-${p.id}`} className="font-['Barlow_Condensed'] text-2xl font-bold italic uppercase leading-none tracking-wide">{p.label}</h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">{p.areas.length} {p.areas.length === 1 ? "area" : "areas"} · {count} {count === 1 ? "page" : "pages"}</p>
                </div>
              </header>
              <div className="grid items-start gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
                {p.areas.map((a) => {
                  const prefix = `${a.title} · `;
                  return (
                    <article key={a.id} className="group/card relative flex min-w-0 flex-col overflow-hidden rounded-md border-2 bg-card shadow-[6px_6px_0_0_var(--sjb-shadow)] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none" style={{ borderColor: navy, ["--sjb-shadow" as string]: gold }}>
                      <div className="relative overflow-hidden px-5 pb-5 pt-4 text-white" style={{ background: navy }}>
                        <span aria-hidden className="absolute -right-10 -top-10 h-28 w-28 rotate-45" style={{ background: gold, opacity: 0.95 }} />
                        <span aria-hidden className="absolute -right-10 -top-10 h-28 w-28 translate-x-[-14px] translate-y-[14px] rotate-45 border-2 border-white/30" />
                        <div className="relative flex items-start justify-between gap-3 pr-10">
                          <h4 className="min-w-0 font-['Barlow_Condensed'] text-[1.7rem] font-bold italic uppercase leading-none tracking-wide">{a.title}</h4>
                          {a.comingSoon && <Badge variant="secondary" className="shrink-0">Coming soon</Badge>}
                        </div>
                        <p className="relative mt-2 max-w-[34ch] text-[13px] leading-snug text-white/75">{a.summary}</p>
                      </div>
                      <span aria-hidden className="h-1.5" style={{ background: `linear-gradient(90deg, ${gold} 0 70%, #fff 70% 72%, ${gold} 72%)` }} />
                      {a.tools.length > 0 ? (
                        <ul className="grid flex-1 content-start gap-x-4 p-3 sm:grid-cols-2">
                          {a.tools.map((t) => (
                            <li key={t.label} className="min-w-0">
                              <Link {...t.link} title={t.detail} className="group flex items-center gap-2 rounded-sm border-b border-border/70 px-2 py-2.5 text-[13px] font-semibold uppercase leading-tight tracking-wide text-foreground transition-colors hover:bg-[var(--sjb-navy)] hover:text-white focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none" style={{ ["--sjb-navy" as string]: navy }}>
                                <span aria-hidden className="h-3 w-1 shrink-0 -skew-x-12" style={{ background: gold }} />
                                <span className="min-w-0 flex-1 font-['Barlow_Condensed'] text-[15px]">{t.label.startsWith(prefix) ? t.label.slice(prefix.length) : t.label}</span>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                                <span className="sr-only"> — {t.detail}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : <p className="flex-1 p-5 font-['Barlow_Condensed'] text-sm font-semibold uppercase italic tracking-wide text-muted-foreground">Pages open once this area launches</p>}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
