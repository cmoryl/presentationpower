// Shared-view plumbing for the San Juan Bowl brand guides.
// The same page bodies render inside the app (AppShell) and on the public
// share link (/share/san-juan-bowl/*), where the only navigation is between
// the guide pages themselves — no menu, no links into the rest of Element.
import { createContext, forwardRef, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { SjbMasthead } from "./SjbMasthead";
import { SjbLanguageSwitch } from "./SjbLanguage";
import { Check, ChevronLeft, ChevronRight, Link2 } from "lucide-react";
import { Button } from '@/design-system/element';
import { NEXT_APP_ORIGIN } from "@/lib/next-event";
import logoColor from "@/assets/san-juan-bowl/sjb-logo-color.svg.asset.json";
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import "@/styles/sjb-site-look.css";

// Local tokens only: the outer Element navigation keeps its own theme.
const bowlTokens = Object.fromEntries(SJB_COLORS.map(colour => [`--sjb-${colour.id}`, colour.hex])) as CSSProperties;

const SjbShareCtx = createContext(false);
export const useSjbShare = () => useContext(SjbShareCtx);

export type SjbPage = "event" | "kit" | "designers" | "single" | "logo-basics" | "lettering" | "stadium" | "social" | "billboards" | "assets" | "app" | "sponsors" | "social-sets" | "south-alabama" | "fresno-state" | "tshirts";

const APP_PATHS = {
  "south-alabama": "/events/san-juan-bowl/teams/south-alabama",
  "fresno-state": "/events/san-juan-bowl/teams/fresno-state",
  app: "/events/san-juan-bowl/app",
  sponsors: "/events/san-juan-bowl/sponsors",
  assets: "/events/san-juan-bowl/assets",
  kit: "/events/san-juan-bowl/brand-kit",
  designers: "/events/san-juan-bowl/brand-kit/designers",
  single: "/events/san-juan-bowl/brand-kit/single-colour",
  "logo-basics": "/events/san-juan-bowl/brand-kit/logo-basics",
  lettering: "/events/san-juan-bowl/brand-kit/lettering",
  stadium: "/events/san-juan-bowl/stadium",
  social: "/events/san-juan-bowl/social",
  "social-sets": "/events/san-juan-bowl/social-sets",
  billboards: "/events/san-juan-bowl/billboards",
  tshirts: "/events/san-juan-bowl/tshirts",
} as const;
const SHARE_PATHS = {
  "south-alabama": "/share/san-juan-bowl/teams/south-alabama",
  "fresno-state": "/share/san-juan-bowl/teams/fresno-state",
  app: "/share/san-juan-bowl/app",
  sponsors: "/share/san-juan-bowl/sponsors",
  assets: "/share/san-juan-bowl/assets",
  kit: "/share/san-juan-bowl",
  designers: "/share/san-juan-bowl/designers",
  single: "/share/san-juan-bowl/single-colour",
  "logo-basics": "/share/san-juan-bowl/logo-basics",
  lettering: "/share/san-juan-bowl/lettering",
  stadium: "/share/san-juan-bowl/stadium",
  social: "/share/san-juan-bowl/social",
  "social-sets": "/share/san-juan-bowl/social-sets",
  billboards: "/share/san-juan-bowl/billboards",
  tshirts: "/share/san-juan-bowl/tshirts",
} as const;

export function sjbPagePath(page: Exclude<SjbPage, "event">, share: boolean) {
  return (share ? SHARE_PATHS : APP_PATHS)[page];
}

/** Link between Bowl guide pages; in the share view it stays inside the share link
 *  and links to the app's event home are dropped. */
export const SjbLink = forwardRef<HTMLAnchorElement, { page: SjbPage; hash?: string } & AnchorHTMLAttributes<HTMLAnchorElement>>(
  function SjbLink({ page, children, ...rest }, ref) {
    const share = useSjbShare();
    if (page === "event") {
      if (share) return null;
      return <Link ref={ref} preload="intent" {...rest} to="/events/$eventId" params={{ eventId: "san-juan-bowl" }}>{children}</Link>;
    }
    return <Link ref={ref} preload="intent" {...rest} to={sjbPagePath(page, share)}>{children}</Link>;
  },
);

/** Public address of the share link (works signed out). */
export const SJB_SHARE_PATH = SHARE_PATHS.kit;

/** Hidden for now by request: single-line/stacked lettering masters and the lettering specification. */
export const SJB_LETTERING_SPEC_VISIBLE = false;

/** Hidden for now by request: the Stadium 3D tab on the public share pages. */
export const SJB_SHARE_STADIUM_VISIBLE = false;

/** Public share pages, in menu order; also read by the phone quick menu. */
export const SJB_SHARE_TABS: { page: Exclude<SjbPage, "event">; label: string }[] = [
  { page: "kit", label: "Brand kit" },
  { page: "south-alabama", label: "South Alabama" },
  { page: "fresno-state", label: "Fresno State" },
  { page: "social", label: "Social artwork" },
  { page: "social-sets", label: "Multi-size ad sets" },
  { page: "app", label: "App backgrounds" },
  { page: "sponsors", label: "Sponsors & backdrops" },
  { page: "assets", label: "Master assets" },
  { page: "billboards", label: "Digital billboards" },
  { page: "single", label: "Single-colour logos" },
  { page: "logo-basics", label: "Logo one-sheet" },
  ...(SJB_LETTERING_SPEC_VISIBLE ? [{ page: "lettering" as const, label: "Lettering spec" }] : []),
  ...(SJB_SHARE_STADIUM_VISIBLE ? [{ page: "stadium" as const, label: "Stadium 3D" }] : []),
];

function ShareShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const navRef = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => setEdges({ left: nav.scrollLeft > 2, right: nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 2 });
    const revealActive = () => {
      const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (active) {
        const box = active.getBoundingClientRect(), visible = nav.getBoundingClientRect();
        if (box.left < visible.left) nav.scrollLeft += box.left - visible.left - 8;
        else if (box.right > visible.right) nav.scrollLeft += box.right - visible.right + 8;
      }
      measure();
    };
    const observer = new ResizeObserver(revealActive);
    observer.observe(nav);
    nav.addEventListener('scroll', measure, { passive: true });
    revealActive();
    return () => { observer.disconnect(); nav.removeEventListener('scroll', measure); };
  }, [pathname]);
  const browse = (direction: number) => {
    const nav = navRef.current;
    if (!nav) return;
    nav.scrollBy({ left: direction * nav.clientWidth * 0.75, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return (
    <div className="min-h-dvh bg-background text-foreground" style={bowlTokens}>
      <header data-sjb-share-header className="z-20 border-b border-border bg-background/95 backdrop-blur md:sticky md:top-0">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2 sm:px-6 sm:py-3">
          <Link to={SHARE_PATHS.kit} preload="intent" aria-label="San Juan Bowl brand kit" className="flex min-h-11 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-ring">
            <img src={logoColor.url} alt="" className="h-9 w-9" />
            <span className="text-[15px] font-bold">TransPerfect San Juan Bowl</span>
          </Link>
          <SjbLanguageSwitch className="sjb-lang--share ml-auto" />
          <div className="flex w-full min-w-0 items-center gap-1 max-md:hidden">
          {edges.left && <Button variant="ghost" size="icon" aria-label="Previous Bowl pages" title="Previous Bowl pages" className="shrink-0" onClick={() => browse(-1)}><ChevronLeft aria-hidden /></Button>}
          <nav ref={navRef} aria-label="Bowl pages" className="flex min-w-0 flex-1 gap-1 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none]">
            {SJB_SHARE_TABS.map((t) => (
              <Link
                key={t.page}
                to={SHARE_PATHS[t.page]}
                preload="intent"
                activeOptions={{ exact: true }}
                aria-current={pathname === SHARE_PATHS[t.page] ? 'page' : undefined}
                className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-md px-3 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                activeProps={{ className: "!text-white" }}
              >
                {t.label}
              </Link>
            ))}
          </nav>
          {edges.right && <Button variant="ghost" size="icon" aria-label="Next Bowl pages" title="Next Bowl pages" className="shrink-0" onClick={() => browse(1)}><ChevronRight aria-hidden /></Button>}
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}

/** AppShell inside Element; the menu-free share frame on the share link. */
export function SjbShell({ children }: { children: ReactNode }) {
  const body = <div className="sjb-content-theme" style={bowlTokens}><div data-sjb-shell-masthead><SjbMasthead /></div>{children}</div>;
  return useSjbShare() ? <ShareShell>{body}</ShareShell> : <AppShell>{body}</AppShell>;
}

export function SjbShareProvider({ children }: { children: ReactNode }) {
  return <SjbShareCtx.Provider value>{children}</SjbShareCtx.Provider>;
}

/** In-app only: copies the public share link (guides + 3D, no Element menu). */
export function SjbShareLinkButton() {
  const share = useSjbShare();
  const [copied, setCopied] = useState(false);
  if (share) return null;
  const url = `${NEXT_APP_ORIGIN}${SJB_SHARE_PATH}`;
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }
        catch { window.prompt("Copy this share link", url); }
      }}
      className="mt-3 ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#03002C]/25 px-4 py-2 text-[13px] font-semibold hover:bg-[#F2F2F2]"
      title={url}
    >
      {copied ? <Check className="h-4 w-4 text-[#003FC7]" /> : <Link2 className="h-4 w-4" />}
      {copied ? "Share link copied" : "Copy share link"}
    </button>
  );
}
