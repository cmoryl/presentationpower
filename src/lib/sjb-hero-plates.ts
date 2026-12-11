// Event home hero area plates: seven graded 21:9 artistic renders (Tier 3,
// provenance 'artistic-render', not event photography). Venue/city from SJB_EVENT.
import { SJB_EVENT } from "./san-juan-bowl";
import gameDay from "@/assets/sjb-hero-plates/sjb-hero-01-game-day.webp.asset.json";
import tailgate from "@/assets/sjb-hero-plates/sjb-hero-02-tailgate.webp.asset.json";
import mainStage from "@/assets/sjb-hero-plates/sjb-hero-03-main-stage.webp.asset.json";
import creatorZone from "@/assets/sjb-hero-plates/sjb-hero-04-creator-zone.webp.asset.json";
import merch from "@/assets/sjb-hero-plates/sjb-hero-05-merch-mercado.webp.asset.json";
import beach from "@/assets/sjb-hero-plates/sjb-hero-06-beach.webp.asset.json";
import vs from "@/assets/sjb-hero-plates/sjb-hero-08-vs.webp.asset.json";
import vsKeyart from "@/assets/sjb-hero-plates/sjb-hero-08-vs-keyart.webp.asset.json";
import pregame from "@/assets/sjb-hero-plates/sjb-hero-10-pregame-el-gran-combo.webp.asset.json";
import halftime from "@/assets/sjb-hero-plates/sjb-hero-09-halftime-myke-towers.webp.asset.json";
import oldSanJuan from "@/assets/sjb-hero-plates/sjb-hero-07-old-san-juan.webp.asset.json";
import southAlabama from "@/assets/sjb-hero-plates/sjb-hero-11-team-south-alabama.webp.asset.json";
import fresnoState from "@/assets/sjb-hero-plates/sjb-hero-12-team-fresno-state.webp.asset.json";

export interface SjbHeroPlate { id: string; label: string; place?: string; src: string; link?: string }

export const SJB_HERO_PLATES_PROVENANCE = "artistic-render" as const;

export const SJB_HERO_PLATES: readonly SjbHeroPlate[] = [
  { id: "game-day", label: "Game day", place: SJB_EVENT.venue, src: gameDay.url, link: "/events/san-juan-bowl/stadium" },
  { id: "tailgate", label: "Tailgate", place: "Plaza de la Independencia", src: tailgate.url, link: "/events/san-juan-bowl/tailgate" },
  { id: "main-stage", label: "Halftime · Main stage", src: mainStage.url, link: "/events/san-juan-bowl/main-stage" },
  { id: "creator-zone", label: "Creator Zone", src: creatorZone.url, link: "/events/san-juan-bowl/creator-zone" },
  { id: "merch-mercado", label: "Merch Mercado", place: "Tailgate", src: merch.url, link: "/events/san-juan-bowl/tailgate" },
  { id: "beach", label: "Beach", src: beach.url },
  { id: "old-san-juan", label: SJB_EVENT.city, src: oldSanJuan.url },
  { id: "vs", label: SJB_EVENT.matchupLabel, src: vs.url, link: "/events/san-juan-bowl/stadium" },
  { id: "vs-keyart", label: SJB_EVENT.matchupLabel, src: vsKeyart.url, link: "/events/san-juan-bowl/stadium" },
  { id: "pregame", label: "Pre-game · El Gran Combo", src: pregame.url, link: "/events/san-juan-bowl/tailgate" },
  { id: "halftime", label: "Halftime · Myke Towers", src: halftime.url, link: "/events/san-juan-bowl/main-stage" },
  { id: "team-south-alabama", label: SJB_EVENT.away.name, src: southAlabama.url, link: "/events/san-juan-bowl/teams/south-alabama" },
  { id: "team-fresno-state", label: SJB_EVENT.home.name, src: fresnoState.url, link: "/events/san-juan-bowl/teams/fresno-state" },
];
