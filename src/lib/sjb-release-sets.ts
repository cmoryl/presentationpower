import talent from "@/assets/sjb-release/sjb-release-talent-egc-myke-all.zip.asset.json";
import matchup from "@/assets/sjb-release/sjb-release-matchup-egc-myke-all.zip.asset.json";
import teams from "@/assets/sjb-release/sjb-release-teams-billboards-all.zip.asset.json";
import selected from "@/assets/sjb-release/sjb-release-selected-billboards-all.zip.asset.json";
import looks from "@/assets/sjb-release/sjb-release-billboard-looks-all.zip.asset.json";
import all from "@/assets/sjb-release/sjb-release-outlets-all.zip.asset.json";

/** Full-set ZIPs for outlets (December 10, 2026), packed from the same saved PNGs the pages show:
 * <set>/<English|Espanol>/<Social|Billboards|Ticketera or look>/file.png plus a README with sizes and Canva links.
 * Rebuild the ZIPs whenever a set's pictures change. */
export const SJB_RELEASE_SETS = [
  { id: "talent", title: "El Gran Combo + Myke Towers · Talent banner", files: 26, url: talent.url, forRelease: true, note: "Released. Ticketera sizes inside await review." },
  { id: "matchup", title: "Matchup + El Gran Combo + Myke Towers", files: 26, url: matchup.url, forRelease: false, note: "In progress · Not for release" },
  { id: "teams", title: "Teams announcement billboards", files: 7, url: teams.url, forRelease: true, note: "" },
  { id: "selected", title: "Selected billboards", files: 7, url: selected.url, forRelease: true, note: "" },
  { id: "looks", title: "Digital billboard looks", files: 18, url: looks.url, forRelease: true, note: "" },
] as const;

export const SJB_RELEASE_ALL = { title: "Everything above in one ZIP", files: 84, url: all.url } as const;
