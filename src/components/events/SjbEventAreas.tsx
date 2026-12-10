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
      <div className="mt-6 divide-y divide-border border-y border-border">
        {pillars.map((p) => {
          const count = p.areas.reduce((n, a) => n + a.tools.length, 0);
          return (
            <section key={p.id} aria-labelledby={`pillar-${p.id}`} className="grid gap-4 py-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
              <header className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ background: navy, color: gold }}>
                  <SjbSectionIcon section={p.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 id={`pillar-${p.id}`} className="font-semibold text-foreground">{p.label}</h3>
                  <p className="text-[13px] text-muted-foreground">{count} {count === 1 ? "item" : "items"}</p>
                </div>
              </header>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {p.areas.map((a) => (
                  <div key={a.id} className="min-w-0 rounded-md border border-border bg-card p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold text-foreground">{a.title}</h4>
                      {a.comingSoon && <Badge variant="secondary">Coming soon</Badge>}
                    </div>
                    <p className="mt-0.5 text-[13px] text-muted-foreground">{a.summary}</p>
                    {a.tools.length > 0 && (
                      <ul className="mt-3 grid gap-x-3 sm:grid-cols-2">
                        {a.tools.map((t) => (
                          <li key={t.label} className="min-w-0">
                            <Link {...t.link} title={t.detail} className="group flex items-start gap-1.5 rounded py-1 text-sm text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                              <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                              <span className="min-w-0">{t.label}</span>
                              <span className="sr-only"> — {t.detail}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
