// San Juan Bowl event home: area map grouped by the same six pillars as the
// masthead, so every page is one click away without long stacked lists.
// Clean, light layout: pillar label column + quiet area cards with inline links.
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { sjbNavPillars } from "@/lib/sjb-nav-pillars";
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import { useSessionUser } from "@/hooks/use-session-user";
import { SjbSectionIcon } from "./SjbSectionIcon";

const gold = SJB_COLORS.find((c) => c.id === "gold")?.hex;

export function SjbEventAreas() {
  const userId = useSessionUser();
  const pillars = sjbNavPillars(Boolean(userId));
  return (
    <section aria-labelledby="bowl-areas" className="mt-12">
      <h2 id="bowl-areas" className="text-xl font-semibold text-foreground">Event areas</h2>
      <p className="mt-1 text-sm text-muted-foreground">Pick an area to find everything for it.</p>
      <div className="mt-8 divide-y divide-border border-y border-border">
        {pillars.map((p, pi) => {
          const count = p.areas.reduce((n, a) => n + a.tools.length, 0);
          return (
            <section key={p.id} aria-labelledby={`pillar-${p.id}`} className="grid gap-5 py-8 lg:grid-cols-[220px_1fr] lg:gap-10">
              <header className="flex items-start gap-3 lg:sticky lg:top-24 lg:self-start">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                  <SjbSectionIcon section={p.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tabular-nums text-muted-foreground">{String(pi + 1).padStart(2, "0")}</p>
                  <h3 id={`pillar-${p.id}`} className="text-base font-semibold leading-tight text-foreground">{p.label}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{p.areas.length} {p.areas.length === 1 ? "area" : "areas"} · {count} {count === 1 ? "page" : "pages"}</p>
                </div>
              </header>
              <div className="grid items-start gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr))]">
                {p.areas.map((a) => {
                  const prefix = `${a.title} · `;
                  return (
                    <article key={a.id} className="min-w-0 rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/25">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="min-w-0 truncate text-sm font-semibold text-foreground">{a.title}</h4>
                        {a.comingSoon && <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground">Coming soon</span>}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{a.summary}</p>
                      {a.tools.length > 0 ? (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {a.tools.map((t) => (
                            <li key={t.label}>
                              <Link {...t.link} title={t.detail} className="group inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none">
                                {t.label.startsWith(prefix) ? t.label.slice(prefix.length) : t.label}
                                <ArrowUpRight className="h-3 w-3 opacity-50 group-hover:opacity-100" aria-hidden />
                                <span className="sr-only"> — {t.detail}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : <p className="mt-3 text-xs text-muted-foreground">Pages open once this area launches</p>}
                      <span aria-hidden className="mt-4 block h-0.5 w-6 rounded-full" style={{ background: gold }} />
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
