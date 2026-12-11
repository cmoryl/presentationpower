// Shared-view plumbing for the San Juan Bowl brand guides.
// The same page bodies render inside the app (AppShell) and on the public
// share link (/share/san-juan-bowl/*), where the only navigation is between
// the guide pages themselves — no menu, no links into the rest of Element.
import { createContext, forwardRef, useContext, useState, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { SjbMasthead } from "./SjbMasthead";
import { Check, Link2 } from "lucide-react";
import { NEXT_APP_ORIGIN } from "@/lib/next-event";
import logoColor from "@/assets/san-juan-bowl/sjb-logo-color.svg.asset.json";
import { SJB_COLORS } from "@/lib/san-juan-bowl";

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
      return <Link ref={ref} {...rest} to="/events/$eventId" params={{ eventId: "san-juan-bowl" }}>{children}</Link>;
    }
    return <Link ref={ref} {...rest} to={sjbPagePath(page, share)}>{children}</Link>;
  },
);

/** Public address of the share link (works signed out). */
export const SJB_SHARE_PATH = SHARE_PATHS.kit;

/** Hidden for now by request: single-line/stacked lettering masters and the lettering specification. */
export const SJB_LETTERING_SPEC_VISIBLE = false;

/** Hidden for now by request: the Stadium 3D tab on the public share pages. */
export const SJB_SHARE_STADIUM_VISIBLE = false;

const TABS: { page: Exclude<SjbPage, "event">; label: string }[] = [
  { page: "kit", label: "Brand kit" },
  { page: "south-alabama", label: "Teams · South Alabama" },
  { page: "fresno-state", label: "Teams · Fresno State" },
  { page: "social", label: "Social templates" },
  { page: "app", label: "App" },
  { page: "sponsors", label: "Sponsors" },
  { page: "assets", label: "Master assets" },
  { page: "billboards", label: "Billboards" },
  { page: "single", label: "Single colour" },
  { page: "logo-basics", label: "Logo one-sheet" },
  ...(SJB_LETTERING_SPEC_VISIBLE ? [{ page: "lettering" as const, label: "Lettering spec" }] : []),
  ...(SJB_SHARE_STADIUM_VISIBLE ? [{ page: "stadium" as const, label: "Stadium 3D" }] : []),
];

function ShareShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-white text-[#03002C]">
      <header data-sjb-share-header className="sticky top-0 z-20 border-b border-[#03002C]/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3">
          <div className="flex items-center gap-2">
            <img src={logoColor.url} alt="" className="h-9 w-9" />
            <span className="text-[15px] font-bold">TransPerfect San Juan Bowl</span>
          </div>
          <nav aria-label="Brand guide" className="-mx-6 flex w-[calc(100%+3rem)] gap-1 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {TABS.map((t) => (
              <Link
                key={t.page}
                to={SHARE_PATHS[t.page]}
                activeOptions={{ exact: true }}
                className="shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-semibold text-[#03002C]/70 hover:bg-[#F2F2F2] hover:text-[#03002C]"
                activeProps={{ className: "bg-[#F2F2F2] !text-[#03002C]" }}
              >
                {t.label}
              </Link>
            ))}
          </nav>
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
