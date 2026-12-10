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
      <div className="mt-6 space-y-10">
        {pillars.map((p) => {
          const count = p.areas.reduce((n, a) => n + a.tools.length, 0);
          return (
            <section key={p.id} aria-labelledby={`pillar-${p.id}`}>
              <header className="mb-4 flex items-center gap-3 border-b border-border pb-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md" style={{ background: navy, color: gold }}>
                  <SjbSectionIcon section={p.icon} className="h-5 w-5" />
                </span>
                <h3 id={`pillar-${p.id}`} className="min-w-0 text-base font-semibold text-foreground">{p.label}</h3>
                <span className="ml-auto shrink-0 text-xs tabular-nums text-muted-foreground">{p.areas.length} {p.areas.length === 1 ? "area" : "areas"} · {count} {count === 1 ? "page" : "pages"}</span>
              </header>
              <div className="grid items-start gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]">
                {p.areas.map((a) => {
                  const prefix = `${a.title} · `;
                  return (
                    <article key={a.id} className={`flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card shadow-sm ${a.comingSoon ? "opacity-90" : ""}`}>
                      <div className="relative px-4 pb-4 pt-4 text-white" style={{ background: navy }}>
                        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: gold }} />
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="min-w-0 text-lg font-semibold leading-tight">{a.title}</h4>
                          {a.comingSoon && <Badge variant="secondary" className="shrink-0">Coming soon</Badge>}
                        </div>
                        <p className="mt-1 text-[13px] leading-snug text-white/75">{a.summary}</p>
                      </div>
                      {a.tools.length > 0 ? (
                        <ul className="flex flex-1 flex-wrap content-start gap-2 p-4">
                          {a.tools.map((t) => (
                            <li key={t.label} className="min-w-0">
                              <Link {...t.link} title={t.detail} className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-[13px] font-medium leading-tight text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none">
                                <span className="min-w-0">{t.label.startsWith(prefix) ? t.label.slice(prefix.length) : t.label}</span>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                                <span className="sr-only"> — {t.detail}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : <p className="flex-1 p-4 text-[13px] text-muted-foreground">Pages open once this area launches.</p>}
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
