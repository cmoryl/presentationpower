// San Juan Bowl digital billboard banners: approved Canva designs, page 1
// Spanish and page 2 English, in two screen sizes. Pictures are metadata-
// cleaned exports of those designs.
import s840Es from "@/assets/sjb/sjb-billboard-banner-s840-es.png.asset.json";
import s840En from "@/assets/sjb/sjb-billboard-banner-s840-en.png.asset.json";
import s1472Es from "@/assets/sjb/sjb-billboard-banner-s1472-es.png.asset.json";
import s1472En from "@/assets/sjb/sjb-billboard-banner-s1472-en.png.asset.json";
import g840En from "@/assets/sjb/sjb-billboard-banner-g840-en.png.asset.json";
import g1472En from "@/assets/sjb/sjb-billboard-banner-g1472-en.png.asset.json";
import w840En from "@/assets/sjb/sjb-billboard-banner-w840x400-en.png.asset.json";
import p840Es from "@/assets/sjb/sjb-billboard-banner-p840-es.png.asset.json";
import p840En from "@/assets/sjb/sjb-billboard-banner-p840-en.png.asset.json";
import p1472Es from "@/assets/sjb/sjb-billboard-banner-p1472-es.png.asset.json";
import p1472En from "@/assets/sjb/sjb-billboard-banner-p1472-en.png.asset.json";
import nVs from "@/assets/sjb/sjb-billboard-banner-vs840-en.png.asset.json";
import nVsTix from "@/assets/sjb/sjb-billboard-banner-vstix840-en.png.asset.json";
import nGoldTix from "@/assets/sjb/sjb-billboard-banner-goldtix840-en.png.asset.json";
import nVsField from "@/assets/sjb/sjb-billboard-banner-vsfield840-en.png.asset.json";
import nFirst from "@/assets/sjb/sjb-billboard-banner-firstever840-en.png.asset.json";
import nCrouch from "@/assets/sjb/sjb-billboard-banner-crouch840-en.png.asset.json";
import nHelmetEs from "@/assets/sjb/sjb-billboard-banner-helmet1472-es.png.asset.json";

export interface SjbBillboardBanner {
  id: string;
  look: string;
  lang: "en" | "es";
  w: number;
  h: number;
  image: string;
  download: string;
  edit: string;
  alt: string;
}

const C840 = "https://www.canva.com/design/DAHb82pVM1M/J5RPsi17WOeQF-YfBZOg7A/edit";
const C1472 = "https://www.canva.com/design/DAHb84NqBGQ/xOhmR3h12PwqF6MWsODlFA/edit";
const P840 = "https://www.canva.com/design/DAHb86u6e3k/qMJpNe1r0zBKs1Bjd1xdzQ/edit";
const P1472 = "https://www.canva.com/design/DAHb7jNGq0U/77JM4as1qQ3fML1Mbz3O2A/edit";
const W840 = "https://www.canva.com/design/DAHaD3KaDEU/Xo_V2Bm1OmxnMJYFI7xznA/edit";
const altG = "Digital billboard, English: San Juan Bowl shield beside a player in a gold and blue uniform, Hiram Bithorn Stadium, San Juan, December 16, 2026, the first-ever American college football game in Puerto Rico, www.sanjuanbowl.com, CBS Sports Network and Ticketera";
const altW = "Wide digital billboard, English: San Juan Bowl shield and partner logos beside a crouching player in gold light, Hiram Bithorn Stadium, San Juan, December 16, 2026, the first-ever American college football game in Puerto Rico, www.sanjuanbowl.com";
const altP = (lang: "en" | "es") =>
  `Digital billboard, ${lang === "en" ? "English" : "Spanish"}: San Juan Bowl shield and CBS Sports Network beside a player in a blue uniform, Hiram Bithorn Stadium, San Juan, ${lang === "en" ? "December 16, 2026" : "16 de diciembre, 2026"}, www.sanjuanbowl.com, partner logos`;
const alt = (lang: "en" | "es") =>
  `Digital billboard, ${lang === "en" ? "English" : "Spanish"}: San Juan Bowl shield beside a football player catching a ball under stadium lights, ${lang === "en" ? "December 16, 2026" : "16 de diciembre, 2026"}, Hiram Bithorn Stadium, San Juan, www.sanjuanbowl.com, partner logos`;

export const SJB_BILLBOARD_BANNERS: SjbBillboardBanner[] = [
  { look: "Player in gold", id: "banner-g840-en", lang: "en", w: 840, h: 720, image: g840En.url, download: "san-juan-bowl-billboard-gold-840x720-en.png", edit: P840, alt: altG },
  { look: "Player in gold", id: "banner-g1472-en", lang: "en", w: 1472, h: 1280, image: g1472En.url, download: "san-juan-bowl-billboard-gold-1472x1280-en.png", edit: P1472, alt: altG },
  { look: "Wide player in gold light", id: "banner-w840x400-en", lang: "en", w: 840, h: 400, image: w840En.url, download: "san-juan-bowl-billboard-wide-840x400-en.png", edit: W840, alt: altW },
  { look: "Team vs team", id: "banner-vs840-en", lang: "en", w: 840, h: 720, image: nVs.url, download: "san-juan-bowl-billboard-team-vs-840x720-en.png", edit: P840, alt: "Digital billboard, English: San Juan Bowl shield over a lit stadium, TEAM vs TEAM placeholders, December 16, 2026, Hiram Bithorn Stadium, San Juan, www.sanjuanbowl.com, CBS Sports Network and Ticketera" },
  { look: "Buy tickets now", id: "banner-vstix840-en", lang: "en", w: 840, h: 720, image: nVsTix.url, download: "san-juan-bowl-billboard-buy-tickets-840x720-en.png", edit: P840, alt: "Digital billboard, English: Buy tickets now with TEAM vs TEAM placeholders over a lit stadium, December 16, 2026, Hiram Bithorn Stadium, San Juan, www.sanjuanbowl.com" },
  { look: "Buy tickets now, player in gold", id: "banner-goldtix840-en", lang: "en", w: 840, h: 720, image: nGoldTix.url, download: "san-juan-bowl-billboard-buy-tickets-gold-840x720-en.png", edit: P840, alt: "Digital billboard, English: Buy tickets now beside a player in gold, TEAM vs TEAM placeholders, December 16, 2026, Hiram Bithorn Stadium, San Juan, www.sanjuanbowl.com" },
  { look: "Team vs team on the field", id: "banner-vsfield840-en", lang: "en", w: 840, h: 720, image: nVsField.url, download: "san-juan-bowl-billboard-team-vs-field-840x720-en.png", edit: P840, alt: "Digital billboard, English: San Juan Bowl shield above TEAM vs TEAM placeholders on a stadium field" },
  { look: "First-ever, player in gold", id: "banner-first840-en", lang: "en", w: 840, h: 720, image: nFirst.url, download: "san-juan-bowl-billboard-first-ever-gold-840x720-en.png", edit: P840, alt: "Digital billboard, English: The first-ever American college football game in Puerto Rico, player in gold, December 16, 2026, Hiram Bithorn Stadium, San Juan, www.sanjuanbowl.com" },
  { look: "Crouching player", id: "banner-crouch840-en", lang: "en", w: 840, h: 720, image: nCrouch.url, download: "san-juan-bowl-billboard-crouching-player-840x720-en.png", edit: P840, alt: "Digital billboard, English: San Juan Bowl shield beside a crouching player, December 16, 2026, Hiram Bithorn Stadium, San Juan, www.sanjuanbowl.com, CBS Sports Network and Ticketera" },
  { look: "Player in dark helmet", id: "banner-helmet1472-es", lang: "es", w: 1472, h: 1280, image: nHelmetEs.url, download: "san-juan-bowl-billboard-dark-helmet-1472x1280-es.png", edit: P1472, alt: "Digital billboard, Spanish: San Juan Bowl shield and CBS Sports Network beside a player in a dark helmet, Hiram Bithorn Stadium, San Juan, 16 de diciembre, 2026, www.sanjuanbowl.com, partner logos" },
  { look: "Catch under the lights", id: "banner-840-en", lang: "en", w: 840, h: 720, image: s840En.url, download: "san-juan-bowl-billboard-840x720-en.png", edit: C840, alt: alt("en") },
  { look: "Catch under the lights", id: "banner-840-es", lang: "es", w: 840, h: 720, image: s840Es.url, download: "san-juan-bowl-billboard-840x720-es.png", edit: C840, alt: alt("es") },
  { look: "Catch under the lights", id: "banner-1472-en", lang: "en", w: 1472, h: 1280, image: s1472En.url, download: "san-juan-bowl-billboard-1472x1280-en.png", edit: C1472, alt: alt("en") },
  { look: "Catch under the lights", id: "banner-1472-es", lang: "es", w: 1472, h: 1280, image: s1472Es.url, download: "san-juan-bowl-billboard-1472x1280-es.png", edit: C1472, alt: alt("es") },
  { look: "Player in blue", id: "banner-p840-en", lang: "en", w: 840, h: 720, image: p840En.url, download: "san-juan-bowl-billboard-player-840x720-en.png", edit: P840, alt: altP("en") },
  { look: "Player in blue", id: "banner-p840-es", lang: "es", w: 840, h: 720, image: p840Es.url, download: "san-juan-bowl-billboard-player-840x720-es.png", edit: P840, alt: altP("es") },
  { look: "Player in blue", id: "banner-p1472-en", lang: "en", w: 1472, h: 1280, image: p1472En.url, download: "san-juan-bowl-billboard-player-1472x1280-en.png", edit: P1472, alt: altP("en") },
  { look: "Player in blue", id: "banner-p1472-es", lang: "es", w: 1472, h: 1280, image: p1472Es.url, download: "san-juan-bowl-billboard-player-1472x1280-es.png", edit: P1472, alt: altP("es") },
];
