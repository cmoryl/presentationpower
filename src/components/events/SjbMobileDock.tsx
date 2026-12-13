// Phone-only Bowl navigation: a thumb-reach bar fixed to the bottom of every Bowl page
// (app and share) with a slide-up menu of every section plus jump links for the page on
// show. Destinations come from the existing registries (sjbNavPillars, SJB_SHARE_TABS);
// nothing here grants access or adds a destination of its own.
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ChevronDown, MapPin, Menu, Search, X } from "lucide-react";
import { isBowlWorkspacePath } from "@/lib/sjb-workspace";
import { sjbNavPillars } from "@/lib/sjb-nav-pillars";
import { SJB_COLORS, SJB_EVENT } from "@/lib/san-juan-bowl";
import { useSessionUser } from "@/hooks/use-session-user";
import { SjbSectionIcon } from "./SjbSectionIcon";
import { SJB_SHARE_TABS, sjbPagePath } from "./SjbShare";
import { BackToTop } from "@/components/BackToTop";
import "@/styles/sjb-mobile.css";

const tokens = Object.fromEntries(SJB_COLORS.map((c) => [`--sjb-${c.id}`, c.hex])) as CSSProperties;

interface Jump { id: string; label: string }

/** Headed sections of the page on show, read when the menu opens. */
function readPageSections(): Jump[] {
  const seen = new Set<string>();
  const out: Jump[] = [];
  document.querySelectorAll<HTMLElement>("[id]").forEach((el) => {
    if (el.closest('nav, [role="dialog"], [data-sjb-dock]') || el.getClientRects().length === 0) return;
    const heading = el.matches("h2") ? el : el.querySelector<HTMLElement>(":scope > h2, :scope > header h2, :scope > div > h2");
    const label = heading?.textContent?.replace(/\s+/g, " ").trim();
    if (!label || label.length > 48 || seen.has(label)) return;
    seen.add(label);
    out.push({ id: el.id, label });
  });
  return out.slice(0, 24);
}

export function SjbMobileDock() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash.replace(/^#/, "") });
  const userId = useSessionUser();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [jumps, setJumps] = useState<Jump[]>([]);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const bowl = isBowlWorkspacePath(pathname);
  const share = pathname.startsWith("/share/");

  useEffect(() => { setOpen(false); }, [pathname, hash]);
  // Bowl colours for the page's own phone section strips (sjb-mobile.css), which sit outside this component.
  useEffect(() => {
    if (!bowl) return;
    const body = document.body;
    Object.entries(tokens).forEach(([k, v]) => body.style.setProperty(k, String(v)));
    return () => Object.keys(tokens).forEach((k) => body.style.removeProperty(k));
  }, [bowl]);

  const groups = useMemo(() => {
    if (!bowl) return [];
    if (share) return [{ id: "pages", label: "Bowl pages", icon: "brand-kit", links: SJB_SHARE_TABS.map((t) => ({ key: t.page, label: t.label, detail: "", area: "", link: { to: sjbPagePath(t.page, true) } })) }];
    return sjbNavPillars(Boolean(userId)).filter((p) => !p.disabled).map((p) => ({
      id: p.id, label: p.label, icon: p.icon,
      links: p.areas.flatMap((a) => a.tools.map((t) => ({ key: `${a.id}-${t.label}`, label: t.label, detail: t.detail, area: a.title, link: t.link }))),
    }));
  }, [bowl, share, userId]);

  // Where the visitor is: the link matching this page (and its #section when one does), else the page alone.
  const here = useMemo(() => {
    const all = groups.flatMap((g) => g.links.map((l) => ({ g, l })));
    const samePage = all.filter(({ l }) => l.link.to === pathname.replace(/\/$/, ""));
    return samePage.find(({ l }) => ("hash" in l.link ? (l.link.hash ?? "") : "") === hash) ?? samePage[0] ?? null;
  }, [groups, pathname, hash]);
  const hereGroup = here?.g.id ?? null;
  useEffect(() => { if (open) { setQuery(""); setJumps(readPageSections()); setOpenGroup(hereGroup ?? (groups.length === 1 ? (groups[0]?.id ?? null) : null)); } }, [open, hereGroup, groups]);

  if (!bowl) return null;

  const q = query.trim().toLowerCase();
  const shown = groups.map((g) => ({ ...g, links: q ? g.links.filter((l) => `${l.label} ${l.detail} ${l.area} ${g.label}`.toLowerCase().includes(q)) : g.links })).filter((g) => g.links.length > 0);
  const teamPath = (team: "south-alabama" | "fresno-state") => sjbPagePath(team, share);
  const homePath = share ? sjbPagePath("kit", true) : "/events/san-juan-bowl";
  const tabs = [
    { key: "home", to: homePath, label: share ? "Brand kit" : "Overview", icon: <SjbSectionIcon section={share ? "brand-kit" : ""} className="size-6" /> },
    // South Alabama always sits left of Fresno State.
    { key: "away", to: teamPath("south-alabama"), label: SJB_EVENT.away.name, icon: <span className="sjb-dock-logo"><img src={SJB_EVENT.away.logo.url} alt="" /></span> },
    { key: "home-team", to: teamPath("fresno-state"), label: SJB_EVENT.home.name, icon: <span className="sjb-dock-logo"><img src={SJB_EVENT.home.logo.url} alt="" /></span> },
  ];
  // Reading order across the Bowl: Overview, then each page once in menu order. The band at the
  // foot of every page offers the page before and the page after, so nobody has to open the menu.
  const flow: { to: string; label: string; group: string; exact: boolean }[] = [{ to: homePath, label: share ? "Brand kit" : "Overview", group: SJB_EVENT.shortName, exact: true }];
  const whole = (link: object) => !("hash" in link && link.hash);
  // A page is named by its own link where the menu has one, not by a link to one part of it.
  groups.forEach((g) => g.links.forEach((l) => {
    const to = String(l.link.to);
    const seen = flow.find((f) => f.to === to);
    if (!seen) flow.push({ to, label: l.label, group: g.label, exact: whole(l.link) });
    else if (!seen.exact && whole(l.link)) { seen.label = l.label; seen.exact = true; }
  }));
  const at = flow.findIndex((f) => f.to === pathname.replace(/\/$/, ""));
  const prev = at > 0 ? flow[at - 1] : undefined;
  const next = at >= 0 ? flow[(at + 1) % flow.length] : undefined;
  const onTab = tabs.some((t) => pathname.replace(/\/$/, "") === t.to);
  const jump = (id: string) => {
    setOpen(false);
    window.setTimeout(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(history.state, "", `#${id}`);
    }, 80);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {/* Bowl-styled back-to-top; the generic round one is hidden on Bowl pages (sjb-mobile.css). */}
      <BackToTop className="sjb-top" style={tokens} label="Top" />
      {next && (
        <nav data-sjb-flow aria-label="Continue through the Bowl" className="sjb-flow" style={tokens}>
          {prev ? (
            <Link to={prev.to} preload="intent" className="sjb-flow-link sjb-flow-prev">
              <ArrowLeft className="size-5 shrink-0" aria-hidden />
              <span className="min-w-0"><span className="sjb-flow-eyebrow">Previous</span><span className="sjb-flow-title">{prev.label}</span></span>
            </Link>
          ) : <span />}
          <Link to={next.to} preload="intent" className="sjb-flow-link sjb-flow-next">
            <span className="min-w-0"><span className="sjb-flow-eyebrow">Next up · {next.group}</span><span className="sjb-flow-title">{next.label}</span></span>
            <ArrowRight className="size-6 shrink-0" aria-hidden />
          </Link>
        </nav>
      )}
      <nav data-sjb-dock aria-label="San Juan Bowl quick menu" className="sjb-dock" style={tokens}>
        {tabs.map((t) => {
          const current = pathname.replace(/\/$/, "") === t.to;
          return (
            <Link key={t.key} to={t.to} preload="intent" activeOptions={{ exact: true, includeHash: false, includeSearch: false }} aria-current={current ? "page" : undefined} className="sjb-dock-tab">
              {t.icon}<span className="sjb-dock-label">{t.label}</span>
            </Link>
          );
        })}
        <Dialog.Trigger asChild>
          <button type="button" className="sjb-dock-tab" data-here={!onTab || undefined} aria-label="Open the full Bowl menu">
            <Menu className="size-6" aria-hidden /><span className="sjb-dock-label">Menu</span>
          </button>
        </Dialog.Trigger>
      </nav>
      <Dialog.Portal>
        <Dialog.Overlay className="sjb-sheet-overlay" />
        <Dialog.Content className="sjb-sheet" style={tokens} aria-describedby={undefined}>
          <div className="sjb-sheet-head">
            <span aria-hidden className="sjb-sheet-grip" />
            <div className="flex items-center gap-3">
              <Dialog.Title className="sjb-sheet-title min-w-0 flex-1 truncate">{SJB_EVENT.shortName}</Dialog.Title>
              <Dialog.Close className="sjb-sheet-close" aria-label="Close menu"><X className="size-5" aria-hidden /></Dialog.Close>
            </div>
            <label className="sjb-sheet-search">
              <Search className="size-4 shrink-0" aria-hidden />
              <span className="sr-only">Search Bowl sections</span>
              <input type="search" inputMode="search" enterKeyHint="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a section, file or page" />
            </label>
          </div>
          <div className="sjb-sheet-body">
            {!q && here && (
              <p className="sjb-sheet-here"><MapPin className="size-4 shrink-0" aria-hidden /><span className="min-w-0 truncate">You are in <strong>{here.g.label}</strong>{here.l.label !== here.g.label && <> · {here.l.label}</>}</span></p>
            )}
            {!q && jumps.length > 1 && (
              <section aria-label="On this page">
                <h3 className="sjb-sheet-eyebrow">Jump to on this page</h3>
                <ul className="sjb-sheet-jumps">
                  {jumps.map((j) => <li key={j.id}><button type="button" onClick={() => jump(j.id)}>{j.label}</button></li>)}
                </ul>
              </section>
            )}
            {!q && shown.length > 1 && <h3 className="sjb-sheet-eyebrow">All Bowl sections</h3>}
            {shown.map((g) => {
              const expanded = Boolean(q) || openGroup === g.id;
              return (
                <section key={g.id} aria-label={g.label} className="sjb-sheet-group" data-open={expanded || undefined} data-here={hereGroup === g.id || undefined}>
                  <button type="button" className="sjb-sheet-group-head" aria-expanded={expanded} aria-controls={`sjb-sheet-${g.id}`} onClick={() => setOpenGroup(expanded ? null : g.id)}>
                    <span className="sjb-sheet-group-icon"><SjbSectionIcon section={g.icon} className="size-5" /></span>
                    <span className="min-w-0 flex-1 truncate text-left">{g.label}</span>
                    <span className="sjb-sheet-group-count">{g.links.length}</span>
                    <ChevronDown className="sjb-sheet-group-chevron size-5 shrink-0" aria-hidden />
                  </button>
                  {expanded && (
                    <ul id={`sjb-sheet-${g.id}`}>
                      {g.links.map((l) => {
                        const linkHash = "hash" in l.link ? (l.link.hash ?? "") : "";
                        const current = l.link.to === pathname && linkHash === hash;
                        return (
                          <li key={l.key}>
                            <Link {...l.link} preload="intent" aria-current={current ? "location" : undefined} onClick={() => setOpen(false)} className="sjb-sheet-link">
                              <span className="min-w-0 flex-1">
                                <span className="block font-semibold leading-5">{l.label}</span>
                                {l.detail && <span className="mt-0.5 line-clamp-1 block text-[13px] leading-[18px] opacity-70">{l.detail}</span>}
                              </span>
                              <ArrowRight className="size-4 shrink-0 opacity-60" aria-hidden />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              );
            })}
            {shown.length === 0 && <p className="px-1 py-6 text-sm opacity-70">Nothing matches “{query}”.</p>}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
