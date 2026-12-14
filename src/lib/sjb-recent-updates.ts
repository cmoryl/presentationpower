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
import { SJB_TAILGATE_ENTRY_FINAL, SJB_VIP_EXIT_HEADER } from "./sjb-tailgate-entry-final";
import { SJB_TEAM_MATCHUP_STACKED } from "./sjb-team-matchup";
import { SJB_HERO_PLATES } from "./sjb-hero-plates";
import { SJB_MOBILE_TICKET_BANNER } from "./sjb-ticketera-sizes";
import { SJB_PLAYER_CARD_TEMPLATES } from "./sjb-team-cards";
import { SJB_TAILGATE_STAGE_SCENES } from "./sjb-tailgate-stage-final";
import { SJB_TEAM_TRIFOLD } from "./sjb-team-trifold";
import { SJB_MERCH_PRICING } from "./sjb-merch-prices";
import { SJB_SIX_WAYS, SJB_SIX_WAYS_FILES } from "./sjb-six-ways";
import { SJB_REGISTRATION_CUBE_REVIEWS } from "./sjb-event-signs";
import { SJB_TEAM_PAGE_HEROES } from "./sjb-team-page-heroes";
import { SJB_STEP_REPEAT_SCENES } from './sjb-step-repeat-scenes';
import { SJB_FEATHER_FLAG_SCENES } from './sjb-feather-flag-scenes';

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
  { title: 'Socials · Six Ways to Have a Great Time', detail: 'New campaign in four live formats — master graphic, 4:5 and square carousels, and email header bars — each Dark and Light, in English and Spanish. Live Canva files, ready for review.', date: 'Dec 14, 2026', image: SJB_SIX_WAYS_FILES[0]?.url ?? socialPosts.url, link: { to: '/events/san-juan-bowl/social', hash: SJB_SIX_WAYS.id } },
  {
    title: "Merch Mercado · Price lists & price tags",
    detail: "Expanded live Canva master: six price-list variants and 29 item tags, including the souvenir coin. Current pictures and prices updated; list-variant discrepancies remain flagged before print.",
    date: "Dec 14, 2026",
    image: SJB_MERCH_PRICING.lists[0]?.image ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/tailgate", hash: "merch-mercado" },
  },
  { title: 'VIP exit header · SALIDA', detail: 'Supplied 16 × 3 ft exit sign added beside the VIP entrance header. Original PDF preserved; separate from the December 12 package.', date: 'Dec 13, 2026', image: SJB_VIP_EXIT_HEADER.image, link: { to: '/events/san-juan-bowl/tailgate', hash: 'vip-entrance' } },
  { title: 'Feather flags · Realistic scenes', detail: 'All three designs as tapered feather flags, side by side at golden hour, midday and blue hour. Supplied artwork at its real proportions, illustrative surroundings, with enlarged viewing and scene downloads.', date: 'Dec 12, 2026', image: SJB_FEATHER_FLAG_SCENES.scenes[0].image, link: { to: '/events/san-juan-bowl/production', hash: 'feather-flag-scenes' } },
  { title: 'Step and repeat · Realistic scenes', detail: 'White and light blue outdoors; yellow and navy in a reception setting. Current square artwork, illustrative surroundings, with enlarged viewing and scene downloads.', date: 'Dec 12, 2026', image: SJB_STEP_REPEAT_SCENES.scenes[0].image, link: { to: '/events/san-juan-bowl/sponsors', hash: 'step-and-repeat-scenes' } },
  {
    title: "Tailgate stage · Final print files",
    detail: "The final stage set: four strips, two team pennants, the lower front and the top badge, with the proof sheet, print notes and three realistic plaza scenes showing the files to scale and a realistic scene of each piece in place. Earlier versions are no longer listed.",
    date: "Dec 12, 2026",
    image: SJB_TAILGATE_STAGE_SCENES.scenes[0].image,
    link: { to: "/events/san-juan-bowl/tailgate", hash: "stage" },
  },
  {
    title: "Team pages · New look and full-width banners",
    detail: "Layered team banners, player cards for the listed players, and a tidier downloads area for South Alabama and Fresno State.",
    date: "Dec 12, 2026",
    image: SJB_TEAM_PAGE_HEROES["south-alabama"].src,
    link: { to: "/events/san-juan-bowl/teams/south-alabama" },
  },
  {
    title: "Team tri-fold · Rosters & stats released",
    detail: "Both teams' tri-fold with the live Canva file, PDF, editable PowerPoint and page pictures.",
    date: "Dec 12, 2026",
    image: SJB_TEAM_TRIFOLD.sheets[0].image,
    link: { to: "/events/san-juan-bowl/teams/south-alabama", hash: "team-trifold" },
  },
  {
    title: "Registration cubes · Blue and yellow diagonal styles released",
    detail: "Two 30 × 30 in registration cube faces with editable files, released Dec 12, 2026.",
    date: "Dec 12, 2026",
    image: SJB_REGISTRATION_CUBE_REVIEWS[0]?.png ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/tailgate", hash: "signs" },
  },
  {
    title: "Tailgate entry areas · Final print files",
    detail: "The final VIP entrance header, barricade cover, ENTRADA entrance portal and photo-op wall, with the proof sheet and print notes. Realistic scenes show the VIP entrance, both portal versions and the photo wall in place (visualisation only). Earlier versions are no longer listed.",
    date: "Dec 12, 2026",
    image: SJB_TAILGATE_ENTRY_FINAL.proof,
    link: { to: "/events/san-juan-bowl/tailgate", hash: "vip-entrance" },
  },
  {
    title: "Player card templates + player social banners",
    detail: "Player card templates + player social banners (square & story) added to team pages and Print.",
    date: "Dec 12, 2026",
    image: SJB_PLAYER_CARD_TEMPLATES[0]?.image ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/teams/south-alabama", hash: "player-card-templates" },
  },
  {
    title: "Team announcement posts · every size",
    detail: "English and Spanish square, feed, story and link sizes. Approved for release Dec 12, 2026.",
    date: "Dec 12, 2026",
    image: SJB_TEAM_MATCHUP_STACKED.find(s => s.kind === "social" && s.lang === "en")?.image ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/social" },
  },
  {
    title: "Bowl pages · One banner, new Event areas and a phone menu",
    detail: "Every Bowl page opens with one menu and one animated banner, Event areas is a category explorer, and phones get a bottom bar with a slide-up menu and search.",
    date: "Dec 12, 2026",
    image: stadiumHome,
    link: { to: "/events/$eventId", params: { eventId: "san-juan-bowl" } },
  },
  {
    title: "Approved: mobile ticket banner for Ticketera digital tickets",
    detail: "Apple Wallet 640 × 172 and Google Wallet 1,032 × 336, English and Spanish. Approved Dec 11, 2026.",
    date: "Dec 11, 2026",
    image: SJB_MOBILE_TICKET_BANNER[0]?.image ?? socialPosts.url,
    link: { to: "/events/san-juan-bowl/social", hash: "mobile-ticket-banner" },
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
