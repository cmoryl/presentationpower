// San Juan Bowl landing page "Recent updates" carousel. Newest first; add an entry
// here whenever a Bowl page or artwork is created or refreshed.
import type { LinkOptions } from "@tanstack/react-router";
import policiesEn from "@/assets/san-juan-bowl/policies/policies-en.png.asset.json";
import studioShirt from "@/assets/sjb-shirt-studio/studio-set-men-black-wordmark-front-flag-sjb-back.jpg.asset.json";
import badgeFront from "@/assets/sjb-badges/final-dec04.png.asset.json";
import calendarGround from "@/assets/sjb-calendar-style/set2-ground.jpg.asset.json";
import stadiumHome from "@/assets/sjb-stadium/stadium-night-wide-16x9.jpg";
import { KIT_RELEASES } from "./brand-kit-releases";
import { selectedBillboardArtwork } from "./sjb-selected-billboards";
import { SJB_MYKE_TOWERS_BILLBOARDS } from "./sjb-myke-towers";
import animationPreview from "@/assets/san-juan-bowl/bowl-logo-animation-preview.jpg.asset.json";
import emailBanner from "@/assets/sjb/email-dec04-page-01.png.asset.json";

export interface SjbRecentUpdate {
  title: string;
  detail: string;
  date?: string;
  image: string;
  /** A page inside the app. */
  link?: LinkOptions;
  /** A released file (PDF/ZIP) downloaded straight from this card. */
  file?: { href: string; download: string };
}

const bowlKit = KIT_RELEASES["san-juan-bowl"];
const bowlKitDate = new Date(`${bowlKit.released}T00:00:00Z`).toLocaleDateString("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export const SJB_RECENT_UPDATES: SjbRecentUpdate[] = [
  {
    title: "Myke Towers · Halftime billboards",
    detail: "Four new English and Spanish designs in two digital sizes, with the supplied performer photo, cleaned PNG downloads and live Canva files.",
    date: "Dec 8, 2026",
    image: SJB_MYKE_TOWERS_BILLBOARDS[2]?.image ?? "",
    link: { to: "/events/san-juan-bowl/billboards", hash: "myke-towers-billboards" },
  },
  {
    title: "South Alabama · 2026 team brand toolkit",
    detail: "The supplied 17-page guide is now public with its original PDF, official asset libraries, confirmed colours and football-specific usage guidance.",
    date: "Dec 6, 2026",
    image: "/downloads/sjb-team-brand/south-alabama/guide-cover.jpg",
    link: { to: "/events/san-juan-bowl/social", hash: "team-reveal" },
  },
  {
    title: "Teams announced · Fresno State vs South Alabama",
    detail: "Updated Teams Announced VS template in Cream and White, English and Spanish, with live Canva files. Chris’s supplied team logos are now available; full reveal artwork remains in production.",
    date: "Dec 6, 2026",
    image: "/downloads/sjb-social-varsity/template-VS-Teams.jpg",
    link: { to: "/events/san-juan-bowl/social", hash: "team-reveal" },
  },
  {
    title: "Gift certificate examples",
    detail: "1-item, $50 and $25 bar-giveaway certificates in English and Spanish, shown as VOID-stamped examples.",
    date: "Dec 6, 2026",
    image: "/downloads/sjb-gift-certificate/examples/SJB-Gift-Certificate-EN-50-VOID-Example.jpg",
    link: { to: "/events/san-juan-bowl/social", hash: "gift-certificate-examples" },
  },
  {
    title: "Varsity Print social frames",
    detail: "Ten frame templates now in English and Spanish, with layered PSDs and live Canva files for every size.",
    date: "Dec 6, 2026",
    image: "/downloads/sjb-social-varsity/template-Main-ES.jpg",
    link: { to: "/events/san-juan-bowl/social", hash: "varsity-print" },
  },
  {
    title: "Badges & credentials",
    detail: "Updated working final badge plus eleven credential designs and the credential terms sheet, with downloads and live Canva links.",
    date: "Dec 4, 2026",
    image: badgeFront.url,
    link: { to: "/events/san-juan-bowl/badges" },
  },
  {
    title: "Email banners",
    detail: "Twelve current Canva banners, including new gold-player artwork, with English and Spanish designs and full-size PNG downloads.",
    date: "Dec 4, 2026",
    image: emailBanner.url,
    link: { to: "/events/san-juan-bowl/email-banners" },
  },
  {
    title: "Logo animation",
    detail: "Seamless 360° rotating logo, with looping playback and original video download in the brand kit.",
    date: "Nov 15, 2026",
    image: animationPreview.url,
    link: { to: "/events/san-juan-bowl/brand-kit", hash: "animations" },
  },
  {
    title: "T-shirt studio comps",
    detail: "Man, woman and child wearing every front-and-back set, with the artwork shown enlarged.",
    date: "Nov 13, 2026",
    image: studioShirt.url,
    link: { to: "/events/san-juan-bowl/tshirts" },
  },
  {
    title: "Social calendar",
    detail: "Interactive month view with look filters, a live today marker and a day panel.",
    date: "Nov 12, 2026",
    image: calendarGround.url,
    link: { to: "/events/san-juan-bowl/social-calendar" },
  },
  {
    title: "Event home",
    detail: "Animated stadium hero with the live kickoff countdown and styled area cards.",
    date: "Nov 12, 2026",
    image: stadiumHome,
    link: { to: "/events/$eventId", params: { eventId: "san-juan-bowl" } },
  },
  { title: "Stadium policies", detail: "English and Spanish poster, refreshed from Canva.", date: "Nov 9, 2026", image: policiesEn.url, link: { to: "/events/san-juan-bowl/stadium-policies" } },
  {
    title: `Brand kit PDF v${bowlKit.version}`,
    detail: `Guide, logos, separations and vendor handoff · ${bowlKit.pages} pages.`,
    date: bowlKitDate,
    image: "/sjb-brand-kit/brand-kit-v1.1-cover.png",
    file: { href: bowlKit.file, download: `san-juan-bowl-brand-kit-v${bowlKit.version}.pdf` },
  },
  { title: "Digital billboards · gold player", detail: "Selected English and Spanish boards.", date: "Nov 8, 2026", image: selectedBillboardArtwork("DAHaD3KaDEU"), link: { to: "/events/san-juan-bowl/billboards" } },
  { title: "Digital billboards · light action", detail: "Wide 1,728 × 512 board.", date: "Nov 8, 2026", image: selectedBillboardArtwork("DAHaLhvVST4"), link: { to: "/events/san-juan-bowl/billboards" } },
  { title: "Social posts", detail: "Every campaign set with Illustrator downloads.", image: "/sjb-canva/live/DAHZ-GDY4eA.png", link: { to: "/events/san-juan-bowl/social" } },
];
