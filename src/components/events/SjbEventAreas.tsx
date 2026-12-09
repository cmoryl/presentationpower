// San Juan Bowl event home: grouped area map so every page is one click away.
import { Link } from "@tanstack/react-router";
import { ArrowRight, Palette, Megaphone, Landmark, Signpost, Share2, Printer, BadgeCheck, ClipboardList } from "lucide-react";
import { sjbEventAreas } from "@/lib/event-registry";
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import { useSessionUser } from "@/hooks/use-session-user";
import { Badge } from "@/design-system/element";

const ICONS = { brand: Palette, marketing: Megaphone, print: Printer, signage: Signpost, "event-materials": BadgeCheck, venue: Landmark, production: ClipboardList, share: Share2 } as const;
const navy = SJB_COLORS.find((c) => c.id === "navy")?.hex;
const gold = SJB_COLORS.find((c) => c.id === "gold")?.hex;

export function SjbEventAreas() {
  const userId = useSessionUser();
  return (
    <section aria-labelledby="bowl-areas" className="mt-10">
      <h2 id="bowl-areas" className="flex items-center gap-3 text-lg font-semibold text-foreground">
        <span aria-hidden className="h-5 w-1 rounded-full" style={{ background: gold }} />
        Event areas
      </h2>
      <p className="text-sm text-muted-foreground">Pick an area to find everything for it.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sjbEventAreas(Boolean(userId)).map((g) => {
          const Icon = ICONS[g.id as keyof typeof ICONS] ?? Palette;
          return (
            <div
              key={g.id}
              className="min-w-0 border-t border-border py-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ background: navy, color: gold, boxShadow: `0 4px 14px ${navy}55` }}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="flex flex-wrap items-center gap-2 font-semibold text-foreground">{g.title}{g.comingSoon && <Badge variant="secondary">Coming soon</Badge>}</h3>
                  <p className="text-[13px] text-muted-foreground">{g.summary}</p>
                </div>
              </div>
              <ul className="mt-4 divide-y divide-border">
                {g.tools.map((t) => (
                  <li key={t.label}>
                    <Link {...t.link} className="group flex items-center justify-between gap-3 rounded py-2.5 focus-visible:outline-2 focus-visible:outline-primary">
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-foreground group-hover:text-primary">{t.label}</span>
                        <span className="block text-[13px] text-muted-foreground">{t.detail}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
