import { ADMIN_NAV_GROUPS } from "@/lib/admin-nav";
import { audienceFor, BRAND_REVIEW_LINKS, showElementItem, showTopLink } from "@/lib/role-nav";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AdminSidebar } from "@/components/AdminShell";
import { NotificationBell } from "@/components/NotificationBell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { NextMasthead } from "@/components/next/NextMasthead";
import { isNextWorkspacePath } from "@/lib/next-workspace";
import { isBowlWorkspacePath } from "@/lib/sjb-workspace";
import { SocialSubnav } from "@/components/SocialSubnav";
import { ElementLockup } from "@/components/brand/ElementLogo";

// Pages that live outside /admin/* but are linked from the admin console.
// When the user reaches them from an admin context, keep the admin sidebar visible.
const ADMIN_LINKED_PATTERNS = [
  /^\/analytics(\/|$)/,
  /^\/looks(\/|$)/,
  /^\/templates(\/|$)/,
  /^\/knowledge(\/|$)/,
];

function matchesAdminLinked(pathname: string): boolean {
  // Brand guides are a public, user-facing surface — never carry the admin
  // sidebar/chrome into them, even when the visitor arrived from the admin
  // console.
  if (pathname.startsWith("/knowledge/brand-guides")) return false;
  return ADMIN_LINKED_PATTERNS.some((re) => re.test(pathname));
}

import { useWorkspaceCapabilities } from "@/hooks/use-workspace-capabilities";
import { useWorkspacePersona } from "@/hooks/use-workspace-persona";
import { personaById } from "@/lib/workspace-persona";

export function AppShell({ children, bare = false }: { children: ReactNode; bare?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locSearch = useRouterState({ select: (s) => s.location.searchStr });

  const [adminOpen, setAdminOpen] = useState(false);
  // Publish the sticky header's height so pinned editor previews sit just below it.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (isBowlWorkspacePath(pathname)) {
      document.documentElement.style.setProperty("--app-header-h", "0px");
      return;
    }
    const el = headerRef.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--app-header-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pathname]);
  const [presOpen, setPresOpen] = useState(false);
  // Hover intent: a short close delay so crossing the gap to a menu, or brushing
  // past a neighbouring item, doesn't flicker menus open and shut on every pixel.
  const hoverTimer = useRef<number | null>(null);
  const hoverMenu = (set: (v: boolean) => void, open: boolean) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
    if (open) { setPresOpen(false); setAdminOpen(false); set(true); return; }
    hoverTimer.current = window.setTimeout(() => set(false), 120);
  };
  // Phone/tablet nav: the desktop link bar wrapped into 2–3 rows below `lg`,
  // so it collapses into a single sheet toggled from the header.
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const inAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const isAdminLinked = matchesAdminLinked(pathname);
  const [adminCtx, setAdminCtx] = useState(false);

  // One-time cleanup: the legacy "Readable" (contrast-boost) toggle was
  // removed from the nav. Purge any stored preference and strip the lingering
  // `.contrast-boost` class from <html> so existing sessions fall back to
  // the default styles without requiring a hard refresh.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem("tp:contrast-boost");
    } catch {
      /* ignore */
    }
    document.documentElement.classList.remove("contrast-boost");
  }, []);

  // Dark mode is retired from the main navigation: the app ships light-only for
  // now, so pin any stored preference (including old "dark" sessions) to light.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("tp:theme-mode", "light");
    } catch {
      /* ignore */
    }
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.classList.remove("dark");
  }, []);

  // Navigating always dismisses the mobile sheet.
  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname, locSearch]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (inAdmin) {
      sessionStorage.setItem("tpm.adminCtx", "1");
      setAdminCtx(true);
    } else if (isAdminLinked) {
      setAdminCtx(sessionStorage.getItem("tpm.adminCtx") === "1");
    } else {
      sessionStorage.removeItem("tpm.adminCtx");
      setAdminCtx(false);
    }
  }, [pathname, inAdmin, isAdminLinked]);

  const showAdminChrome = !inAdmin && isAdminLinked && adminCtx;
  const caps = useWorkspaceCapabilities();
  const { persona, roles: personaRoles, isLoading: personaLoading } = useWorkspacePersona();
  // The sidebar/top-nav Dashboard entry names the active persona dashboard so
  // it matches the dashboard tabs and the page breadcrumb. Until the user's
  // roles have resolved, stay on the neutral word — naming a workspace early
  // makes the label visibly change under the user ("Sales" → "Admin").
  const dashboardLabel = personaLoading ? "Dashboard" : personaById(persona).label;

  const nav = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: dashboardLabel },
    { to: "/build", label: "Build" },
    { to: "/elements", label: "Materials" },
    { to: "/demos", label: "Demos" },

    { to: "/files", label: "My work" },
    ...BRAND_REVIEW_LINKS,
    { to: "/admin", label: "Admin" },
  ] as const;

  // Hide the Home link when the user is already on the homepage. The Admin
  // entry (and every admin-only sub-item) is only offered to confirmed admins:
  // signed-out visitors, sales/viewer and editor accounts never see admin
  // affordances, and nothing admin shows while roles are still resolving.
  const audience = audienceFor(personaRoles, caps.isLoading);
  const visibleNav = nav.filter((n) => !(n.to === "/" && pathname === "/") && showTopLink(n.to, audience));

  // Elements mega-menu: the four output channels and their sub-options.
  const elementGroups: ReadonlyArray<{
    label: string;
    to: string;
    items: ReadonlyArray<{ to: string; label: string; search?: Record<string, string> }>;
  }> = [
    {
      label: "Modules & slides",
      to: "/library",
      items: [
        { to: "/agent", label: "Deck agent" },

        { to: "/library", label: "Element modules" },
        { to: "/library/my", label: "My decks" },
        { to: "/decks", label: "Slide materials" },
        { to: "/admin/canvas", label: "Canvas creator" },
      ],
    },
    {
      label: "Print",
      to: "/library/print",
      items: [
        { to: "/print-agent", label: "Print agent" },
        { to: "/library/print", label: "Print templates" },
        { to: "/library/print/modules", label: "Issued print modules" },
      ],
    },
    {
      label: "Events",
      to: "/events",
      items: [
        { to: "/events-agent", label: "Events agent" },
        { to: "/events", label: "Event assets" },
        { to: "/events/new", label: "New event asset" },
        { to: "/events/production", label: "Venue print production" },
        { to: "/events/presets", label: "Presets" },
      ],
    },
    {
      label: "Social",
      to: "/social",
      items: [
        { to: "/social-agent", label: "Social agent" },
        { to: "/social", label: "Social assets" },
        { to: "/social/modules", label: "Compose a social material" },
        { to: "/social/new", label: "New social asset" },
        { to: "/social/presets", label: "Presets" },
        { to: "/signatures", label: "Email signatures" },
        { to: "/convert", label: "Cross-format adapter" },
      ],
    },
  ];

  // Authoring surfaces are removed from the Elements menu for create-only
  // accounts — they build from approved templates, not the system itself — and
  // admin studios are removed for everyone who is not a confirmed admin.
  const visibleElementGroups = elementGroups.map((g) => ({
    ...g,
    items: g.items.filter((i) => showElementItem(i.to, audience)),
  }));

  const adminGroups = ADMIN_NAV_GROUPS;
  const footerNav = [
    { to: "/for/admin", label: "For admins & design" },
    { to: "/for/marketing", label: "For marketing" },
    { to: "/for/sales", label: "For sales" },
    { to: "/about", label: "About" },
    { to: "/faq", label: "FAQ" },
  ] as const;

  // Flat nav links — underline on active, no pill background.
  const navIdle =
    "relative text-black/65 hover:text-black transition-colors " +
    "dark:text-white/70 dark:hover:text-white";
  const navActive =
    "relative text-[#03002C] font-medium " +
    "dark:!text-white " +
    "after:pointer-events-none after:absolute after:inset-x-1 after:-bottom-0.5 after:h-0.5 " +
    "after:bg-[#003FC7] after:dark:bg-[#A1FBF9]";

  // Public-facing pages (e.g. shared asset kits): render content only — no
  // app logo, navigation, breadcrumbs, or account chrome.
  if (isBowlWorkspacePath(pathname)) {
    return <div data-bowl-workspace className="min-h-dvh bg-background text-foreground">{children}</div>;
  }
  if (bare) {
    return (
      <div className="min-h-dvh bg-[#F5F1EA] text-[#03002C] dark:bg-[#05041A] dark:text-[#E0E8F5]">
        <NextMasthead />
        {children}
      </div>
    );
  }

  return (
    <div data-app-shell className="min-h-dvh bg-[#F5F1EA] text-[#03002C] dark:bg-[#05041A] dark:text-[#E0E8F5]">
      <header
        ref={headerRef}
        className={
          "sticky top-0 z-30 border-b border-white/30 " +
          "bg-[#F5F1EA]/60 [backdrop-filter:blur(28px)_saturate(180%)] " +
          "dark:!bg-[#07061F]/60 dark:!border-white/[0.08]"
        }
      >
        {/* Aurora sheen — sits over the glass, adds depth/refraction */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-70"
          style={{
            background:
              "radial-gradient(120% 100% at 15% 0%, rgba(161,251,249,0.18) 0%, transparent 55%), radial-gradient(100% 100% at 85% 0%, rgba(122,92,255,0.18) 0%, transparent 55%)",
          }}
        />
        {/* Top edge highlight — the meniscus */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.7) 20%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.7) 80%, transparent 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-px dark:block"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(161,251,249,0.4) 20%, rgba(122,92,255,0.5) 50%, rgba(0,63,199,0.4) 80%, transparent 100%)",
          }}
        />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 lg:flex lg:justify-between lg:px-8 lg:py-3.5">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3"
            aria-label="TransPerfect Element — home"
          >
            <ElementLockup
              layout="horizontal"
              tone="auto"
              markSize={40}
              image
              className="min-w-0 text-[#03002C] dark:text-white"
            />
          </Link>

          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <NotificationBell />
            <button
              type="button"
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileNavOpen((v) => !v)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/[0.06] bg-white/60 text-[#03002C] transition hover:bg-white lg:hidden"
            >
              <span aria-hidden className="text-base leading-none">
                {mobileNavOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>

          {/* Always mounted; only its opacity changes, so opening a menu never re-lays out the page. */}
          <div
            aria-hidden
            className={`pointer-events-none fixed inset-0 -z-10 hidden bg-[#03002C]/45 transition-opacity duration-150 motion-reduce:transition-none lg:block dark:bg-card ${presOpen || adminOpen ? "opacity-100" : "opacity-0"}`}
          />

          <nav className="hidden max-w-full flex-wrap items-center justify-center gap-1 rounded-lg border border-black/[0.04] bg-white/[0.42] px-2 py-1.5 lg:flex dark:!border-white/10 dark:!bg-white/[0.03]">
            {visibleNav.map((n) => {
              if (n.to === "/elements") {
                const elementsActive =
                  pathname === "/elements" ||
                  visibleElementGroups.some((g) =>
                    g.items.some((s) => pathname === s.to || pathname.startsWith(s.to + "/")),
                  );
                return (
                  <div
                    key={n.to}
                    className="group/menu relative"
                    onMouseEnter={() => hoverMenu(setPresOpen, true)}
                    onMouseLeave={() => hoverMenu(setPresOpen, false)}
                  >
                    <Link
                      to={n.to}
                      className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm transition sm:px-4 ${
                        elementsActive ? navActive : navIdle
                      }`}
                      onClick={() => setPresOpen(false)}
                    >
                      {n.label}
                      <span aria-hidden className="text-[10px]">
                        ▾
                      </span>
                    </Link>
                    {(
                      <div aria-hidden={!presOpen} className={`absolute left-1/2 top-full z-50 w-[760px] max-w-[94vw] -translate-x-1/2 pt-2 transition-opacity duration-100 motion-reduce:transition-none ${presOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0 group-hover/menu:visible group-hover/menu:pointer-events-auto group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:pointer-events-auto group-focus-within/menu:opacity-100"}`}>
                        <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl border border-black/10 bg-white p-4 shadow-[0_24px_70px_-18px_rgba(3,0,44,0.45)] sm:grid-cols-4 dark:!border-white/15 dark:!bg-[#0B0A2A] dark:shadow-[0_24px_70px_-18px_rgba(0,0,0,0.9)]">
                          {visibleElementGroups.map((g) => (
                            <div
                              key={g.label}
                              className="min-w-0 sm:border-l sm:border-black/[0.06] sm:pl-3 sm:first:border-l-0 sm:first:pl-0 dark:sm:border-white/10"
                            >
                              <Link
                                to={g.to}
                                onClick={() => setPresOpen(false)}
                                className="mb-1 block border-b border-black/[0.08] px-2 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003FC7] transition hover:text-[#03002C] dark:border-white/10 dark:text-[#A1FBF9] dark:hover:!text-white"
                              >
                                {g.label}
                              </Link>
                              <div className="flex flex-col gap-0.5">
                                {g.items.map((s) => {
                                  const params = new URLSearchParams(locSearch || "");
                                  const searchMatches = s.search
                                    ? Object.entries(s.search).every(
                                        ([k, v]) => params.get(k) === v,
                                      )
                                    : ["type", "sub", "collection"].every((k) => !params.get(k));
                                  const exact =
                                    s.to === "/library" ||
                                    s.to === "/library/print" ||
                                    s.to === "/events" ||
                                    s.to === "/social" ||
                                    s.to === "/decks";
                                  const pathMatches = exact
                                    ? pathname === s.to
                                    : pathname === s.to || pathname.startsWith(s.to + "/");
                                  const active = pathMatches && searchMatches;
                                  return (
                                    <Link
                                      key={`${s.to}:${s.label}`}
                                      to={s.to}
                                      search={s.search ?? {}}
                                      className={`block rounded-lg px-2.5 py-2 text-sm font-medium leading-tight transition ${
                                        active
                                          ? "bg-primary text-primary-foreground dark:!bg-white/15 dark:!text-foreground"
                                          : "text-[#03002C]/85 hover:bg-[#E0E8F5] hover:text-[#03002C] dark:text-foreground/80 dark:hover:!bg-white/10 dark:hover:!text-foreground"
                                      }`}
                                      onClick={() => setPresOpen(false)}
                                    >
                                      {s.label}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (n.to === "/admin") {
                const adminActive = pathname === "/admin" || pathname.startsWith("/admin/");
                return (
                  <div
                    key={n.to}
                    className="group/menu relative"
                    onMouseEnter={() => hoverMenu(setAdminOpen, true)}
                    onMouseLeave={() => hoverMenu(setAdminOpen, false)}
                  >
                    <Link
                      to={n.to}
                      className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm transition sm:px-4 ${
                        adminActive ? navActive : navIdle
                      }`}
                      onClick={() => setAdminOpen(false)}
                    >
                      {n.label}
                      <span aria-hidden className="text-[10px]">
                        ▾
                      </span>
                    </Link>
                    {(
                      <div aria-hidden={!adminOpen} className={`absolute left-1/2 top-full z-50 w-[720px] max-w-[92vw] -translate-x-1/2 pt-2 transition-opacity duration-100 motion-reduce:transition-none ${adminOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0 group-hover/menu:visible group-hover/menu:pointer-events-auto group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:pointer-events-auto group-focus-within/menu:opacity-100"}`}>
                        <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-2xl border border-black/10 bg-white p-4 shadow-[0_24px_70px_-18px_rgba(3,0,44,0.45)] dark:!border-white/15 dark:!bg-[#0B0A2A] dark:shadow-[0_24px_70px_-18px_rgba(0,0,0,0.9)]">
                          {adminGroups.map((g) => (
                            <div
                              key={g.label}
                              className="min-w-0 sm:border-l sm:border-black/[0.06] sm:pl-3 sm:first:border-l-0 sm:first:pl-0 dark:sm:border-white/10"
                            >
                              <div className="mb-1 border-b border-black/[0.08] px-2 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003FC7] dark:border-white/10 dark:text-[#A1FBF9]">
                                {g.label}
                              </div>
                              <div className="flex flex-col gap-0.5">
                                {g.items.map((s) => {
                                  const active =
                                    pathname === s.to || pathname.startsWith(s.to + "/");
                                  return (
                                    <Link
                                      key={s.to}
                                      to={s.to}
                                      className={`block rounded-lg px-2.5 py-2 text-sm font-medium leading-tight transition ${
                                        active
                                          ? "bg-primary text-primary-foreground dark:!bg-white/15 dark:!text-foreground"
                                          : "text-[#03002C]/85 hover:bg-[#E0E8F5] hover:text-[#03002C] dark:text-foreground/80 dark:hover:!bg-white/10 dark:hover:!text-foreground"
                                      }`}
                                      onClick={() => setAdminOpen(false)}
                                    >
                                      {s.label}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              const active = pathname === n.to || (n.to !== "/" && pathname.startsWith(n.to));
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`rounded-md px-3 py-2 text-sm transition sm:px-4 ${active ? navActive : navIdle}`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex lg:items-center lg:gap-2">
            <NotificationBell />
          </div>

          {mobileNavOpen && (
            <nav
              id="mobile-nav-sheet"
              className="col-span-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-black/[0.06] bg-white/85 p-3 [backdrop-filter:blur(24px)_saturate(160%)] lg:hidden"
              aria-label="Main"
            >
              <div className="flex flex-col gap-1">
                {visibleNav.map((n) => {
                  const active = pathname === n.to || (n.to !== "/" && pathname.startsWith(n.to));
                  return (
                    <Link
                      key={`m:${n.to}`}
                      to={n.to}
                      className={`flex min-h-11 items-center rounded-xl px-3 text-sm transition ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-black/75 hover:bg-black/[0.04] hover:text-black"
                      }`}
                    >
                      {n.label}
                    </Link>
                  );
                })}
              </div>

              {[
                ...(visibleNav.some((n) => n.to === "/elements")
                  ? [{ title: "Elements", groups: visibleElementGroups }]
                  : []),
                ...(visibleNav.some((n) => n.to === "/admin")
                  ? [{ title: "Admin", groups: adminGroups }]
                  : []),
              ].map((block) => (
                <div key={block.title} className="mt-3 border-t border-black/[0.06] pt-3">
                  <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-black/45">
                    {block.title}
                  </div>
                  {block.groups.map((g) => (
                    <div key={`${block.title}:${g.label}`} className="mt-1 min-w-0">
                      <div className="px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-black/35">
                        {g.label}
                      </div>
                      <div className="flex flex-col">
                        {g.items.map((s) => (
                          <Link
                            key={`m:${block.title}:${s.to}:${s.label}`}
                            to={s.to}
                            search={"search" in s && s.search ? s.search : {}}
                            className="flex min-h-11 min-w-0 items-center rounded-xl px-3 text-[13px] text-black/70 transition hover:bg-black/[0.04] hover:text-black"
                          >
                            <span className="truncate">{s.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </nav>
          )}
        </div>
      </header>
      <NextMasthead />
      {/* --shell-pad-top is the contract full-bleed heroes cancel with `hero-flush`. */}
      <main
        className="relative z-10 mx-auto max-w-[1400px] px-3 pb-10 pt-3 sm:px-8 sm:pb-14"
        style={{ "--shell-pad-top": "0.75rem" } as Record<string, string>}
      >
        {showAdminChrome ? (
          <div className="flex flex-col gap-6 md:flex-row">
            <AdminSidebar />
            <div className="min-w-0 flex-1">
              <Breadcrumbs />
              <SocialSubnav />
              {children ?? <Outlet />}
            </div>
          </div>
        ) : (
          <>
            {!isNextWorkspacePath(pathname) && <Breadcrumbs />}
            <SocialSubnav />
            {children ?? <Outlet />}
          </>
        )}
      </main>
      <footer className="border-t border-black/10 bg-[#E8E4DC]/60 dark:!border-white/[0.06] dark:!bg-[#07061F]/70">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row md:px-8">
          <div className="text-center text-xs text-black/50 md:text-left dark:text-white/50">
            TransPerfect Element · Built for sales enablement
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-1">
            {footerNav.map((n) => {
              const active = pathname === n.to;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`rounded-md px-4 py-2 text-sm transition ${active ? navActive : navIdle}`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </footer>
    </div>
  );
}
