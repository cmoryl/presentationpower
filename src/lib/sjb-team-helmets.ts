import fresno from "@/assets/sjb-team-helmets/helmet-fresno-state.png.asset.json";
import south from "@/assets/sjb-team-helmets/helmet-south-alabama.png.asset.json";
import pair from "@/assets/sjb-team-helmets/helmets-two-teams.png.asset.json";

/** Transparent helmet cut-outs supplied by TransPerfect 2026-12-08, metadata-stripped, pixels unchanged.
 * Illustrative helmet artwork: not team-issued equipment photography and no separate school approval recorded. */
export interface SjbTeamHelmet { id: string; team: "home" | "away" | "both"; nameEn: string; nameEs: string; url: string; file: string; w: number; h: number }
export const SJB_TEAM_HELMETS: readonly SjbTeamHelmet[] = [
  { id: "helmet-fresno-state", team: "home", nameEn: "Fresno State helmet", nameEs: "Casco de Fresno State", url: fresno.url, file: fresno.original_filename, w: 1254, h: 1254 },
  { id: "helmet-south-alabama", team: "away", nameEn: "South Alabama helmet", nameEs: "Casco de South Alabama", url: south.url, file: south.original_filename, w: 1254, h: 1254 },
  { id: "helmets-two-teams", team: "both", nameEn: "Both helmets", nameEs: "Ambos cascos", url: pair.url, file: pair.original_filename, w: 1536, h: 1024 },
];
export const SJB_TEAM_HELMET_NOTE = "Transparent PNG cut-outs supplied December 8. Illustrative helmet artwork; no separate school approval is recorded.";
