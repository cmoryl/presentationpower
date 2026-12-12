// San Juan Bowl landing page "Recent updates" carousel. Newest first; add an entry
// here whenever a Bowl page or artwork is created or refreshed.
import type { LinkOptions } from "@tanstack/react-router";
import policiesEn from "@/assets/san-juan-bowl/policies/policies-en.png.asset.json";
import socialPosts from "@/assets/sjb-canva/light-tickets-ig.png.asset.json";
import stadiumHome from "@/assets/sjb-stadium/stadium-night-wide-16x9.jpg";
import { KIT_RELEASES } from "./brand-kit-releases";
import { selectedBillboardArtwork } from "./sjb-selected-billboards";
import { SJB_MYKE_TOWERS_BILLBOARDS } from "./sjb-myke-towers";
import animationPreview from "@/assets/san-juan-bowl/bowl-logo-animation-preview.jpg.asset.json";
import emailBanner from "@/assets/sjb/email-dec04-page-01.png.asset.json";
import { SJB_TAILGATE_STAGE_LOOKS } from "./sjb-tailgate-stage-looks";
import { SJB_TAILGATE_STAGE_PACKAGE } from "./sjb-tailgate-stage";
import { SJB_TEAM_MATCHUP_STACKED } from "./sjb-team-matchup";
import { SJB_HERO_PLATES } from "./sjb-hero-plates";
import { SJB_MOBILE_TICKET_BANNER } from "./sjb-ticketera-sizes";
import { SJB_PLAYER_CARD_TEMPLATES } from "./sjb-team-cards";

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
    title: "Player card templates + player social banners",
    detail: "Player card templates + player social banners (square & story) added to team pages and Print.",
    date: "Dec 12, 2026",
    image: SJB_PLAYER_CARD_TEMPLATES[0]?.image ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/teams/south-alabama", hash: "player-card-templates" },
  },
  {
    title: "Approved: mobile ticket banner for Ticketera digital tickets",
    detail: "Apple Wallet 640 × 172 and Google Wallet 1,032 × 336, English and Spanish. Approved Dec 11, 2026.",
    date: "Dec 11, 2026",
    image: SJB_MOBILE_TICKET_BANNER[0]?.image ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/social", hash: "mobile-ticket-banner" },
  },
  {
    title: "Team announcement posts · every size",
    detail: "English and Spanish square, feed, story and link sizes. In progress · Not for release.",
    date: "Dec 11, 2026",
    image: SJB_TEAM_MATCHUP_STACKED.find(s => s.kind === "social" && s.lang === "en")?.image ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/social" },
  },
  {
    title: "Team pages · South Alabama and Fresno State",
    detail: "Logos, colours and downloads for each team.",
    date: "Dec 10, 2026",
    image: SJB_HERO_PLATES.find(p => p.id === "team-south-alabama")?.src ?? stadiumHome,
    link: { to: "/events/san-juan-bowl/teams/south-alabama" },
  },
  {
    title: "Tailgate stage: two test looks to compare",
    detail: "Compare B and C beside TransPerfect's kept stage layout. Both are test looks under review, not approved; A stays current.",
    date: "Dec 9, 2026",
    image: SJB_TAILGATE_STAGE_LOOKS.find(look => look.id === "b")?.elevation ?? SJB_TAILGATE_STAGE_PACKAGE.elevation,
    link: { to: "/events/san-juan-bowl/tailgate", search: { stageLook: "b" }, hash: "stage" },
  },
  {
    title: "Tailgate stage · TransPerfect's live layouts",
    detail: "See the complete stage elevation and eight native vector pieces at the supplied sizes, with the combined PDF and full source package.",
    date: "Dec 9, 2026",
    image: SJB_TAILGATE_STAGE_PACKAGE.elevation,
    link: { to: "/events/san-juan-bowl/tailgate", hash: "stage" },
  },
  {
    title: "South Alabama · 2026 team brand toolkit",
    detail: "The supplied 17-page guide is now public with its original PDF, official asset libraries, confirmed colours and football-specific usage guidance.",
    date: "Dec 6, 2026",
    image: "/downloads/sjb-team-brand/south-alabama/guide-cover.jpg",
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
  { title: "Social posts", detail: "Current campaign artwork with editable source links.", image: socialPosts.url, link: { to: "/events/san-juan-bowl/social" } },
];
