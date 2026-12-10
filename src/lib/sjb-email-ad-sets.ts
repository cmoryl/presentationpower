// 800 × 350 email banners for the current ad sets (Dec 10, 2026). Each is its own Canva design, adapted
// from that set's 840 × 400 billboard (uniform scale, grounds extended to the full width, never stretched);
// pictures are metadata-clean exports. Release status follows the set it belongs to.
import tsEn from "@/assets/sjb-email-ad-sets/sjb-email-team-stacked-en-800x350.png.asset.json";
import tsEs from "@/assets/sjb-email-ad-sets/sjb-email-team-stacked-es-800x350.png.asset.json";
import sdEn from "@/assets/sjb-email-ad-sets/sjb-email-team-side-en-800x350.png.asset.json";
import sdEs from "@/assets/sjb-email-ad-sets/sjb-email-team-side-es-800x350.png.asset.json";
import muEn from "@/assets/sjb-email-ad-sets/sjb-email-matchup-en-800x350.png.asset.json";
import muEs from "@/assets/sjb-email-ad-sets/sjb-email-matchup-es-800x350.png.asset.json";
import tbEn from "@/assets/sjb-email-ad-sets/sjb-email-talent-en-800x350.png.asset.json";
import tbEs from "@/assets/sjb-email-ad-sets/sjb-email-talent-es-800x350.png.asset.json";
import { SJB_TEAM_MATCHUP_RELEASE } from "./sjb-team-matchup";
import { SJB_ENTERTAINMENT_BANNER_RELEASE } from "./sjb-entertainment-banner";
import { SJB_TALENT_BANNER_RELEASE } from "./sjb-talent-banner";

export interface SjbEmailAdBanner { id: string; lang: "en" | "es"; image: string; download: string; edit: string }
export interface SjbEmailAdSet { key: string; title: string; release: { forRelease: boolean; label: string }; banners: readonly SjbEmailAdBanner[] }

const b = (id: string, lang: "en" | "es", image: string, file: string, edit: string): SjbEmailAdBanner =>
  ({ id, lang, image, download: `${file}-${lang}-800x350.png`, edit });

export const SJB_EMAIL_AD_SETS: readonly SjbEmailAdSet[] = [
  { key: "team-stacked", title: "Team matchup · Stacked", release: SJB_TEAM_MATCHUP_RELEASE, banners: [
    b("DAHdXeS4Q0o", "en", tsEn.url, "sjb-email-team-stacked", "https://www.canva.com/d/QRzB4J3yX2oz0xO"),
    b("DAHdXQG6gFY", "es", tsEs.url, "sjb-email-team-stacked", "https://www.canva.com/d/DI3QoDLNkk7nr7y"),
  ] },
  { key: "team-side", title: "Team matchup · Side by side", release: SJB_TEAM_MATCHUP_RELEASE, banners: [
    b("DAHdXRBYm0M", "en", sdEn.url, "sjb-email-team-side", "https://www.canva.com/d/skYUrgzeSqVHLuU"),
    b("DAHdXe8Yw3o", "es", sdEs.url, "sjb-email-team-side", "https://www.canva.com/d/4v_vcnpD5YJMSo0"),
  ] },
  { key: "matchup", title: "El Gran Combo + Myke Towers · Matchup ad", release: SJB_ENTERTAINMENT_BANNER_RELEASE, banners: [
    b("DAHdXSUIQjQ", "en", muEn.url, "sjb-email-matchup", "https://www.canva.com/d/ckc6GH1_wsBpvFc"),
    b("DAHdXZ4FIcg", "es", muEs.url, "sjb-email-matchup", "https://www.canva.com/d/zOb3wJyCh7luzov"),
  ] },
  { key: "talent", title: "El Gran Combo + Myke Towers · Talent banner", release: SJB_TALENT_BANNER_RELEASE, banners: [
    b("DAHdXeT0IHA", "en", tbEn.url, "sjb-email-talent", "https://www.canva.com/d/CPWnSSfsmbQhEin"),
    b("DAHdXSvP1Kc", "es", tbEs.url, "sjb-email-talent", "https://www.canva.com/d/MlsjSqq26AskBh0"),
  ] },
];
