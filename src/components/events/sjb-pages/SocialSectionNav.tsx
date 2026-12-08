import { useEffect, useState, type ReactNode } from "react";

export const SJB_SOCIAL_SECTIONS = [
  { id: "team-reveals", label: "Team reveals" },
  { id: "varsity-print", label: "Jersey templates" },
  { id: "frame-overlays", label: "Frame overlays" },
  { id: "new-ads", label: "New social ads" },
  { id: "calendar", label: "Calendar campaigns" },
  { id: "gift-certificates", label: "Gift certificates" },
  { id: "development-imagery", label: "Development imagery" },
] as const;

/** Numbered section wrapper. Varsity keeps its own section id, so its wrapper takes none. */
export function SocialSection({ id, n, label, children }: { id?: string; n: number; label: string; children: ReactNode }) {
  return <div id={id} data-social-section={id ?? "varsity-print"} className="mt-12 scroll-mt-32 [&_section]:scroll-mt-32">
    <p className="text-xs font-semibold uppercase tracking-wide text-primary">{String(n).padStart(2, "0")} · {label}</p>
    {children}
  </div>;
}

export function SocialJumpNav() {
  const [current, setCurrent] = useState<string>(SJB_SOCIAL_SECTIONS[0].id);
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-social-section]")];
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setCurrent((hit.target as HTMLElement).dataset["socialSection"] ?? "");
    }, { rootMargin: "-30% 0px -60% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return <nav aria-label="Page sections" className="sticky top-[calc(var(--app-header-h,0px)+3.5rem)] z-20 -mx-5 mt-4 border-b border-border bg-background/95 px-5 py-2 backdrop-blur sm:-mx-8 sm:px-8">
    <ul className="flex flex-wrap gap-2">
      {SJB_SOCIAL_SECTIONS.map((s, i) => <li key={s.id}><a href={`#${s.id}`} aria-current={current === s.id ? "true" : undefined}
        className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${current === s.id ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-foreground/40"}`}>{i + 1}. {s.label}</a></li>)}
    </ul>
  </nav>;
}
