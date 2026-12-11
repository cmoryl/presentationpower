/* The supplied files were named the wrong way round: "helmet-fresno-state.png" shows the white Jaguar helmet and
 * "helmet-south-alabama.png" shows a red Bulldog helmet. South Alabama reads the Jaguar file unchanged; Fresno State
 * reads a re-render of the Bulldog helmet in its white game-day shell (Chris asked to re-render, 2026-12-11). */
import south from "@/assets/sjb-team-helmets/helmet-fresno-state.png.asset.json";
import fresno from "@/assets/sjb-team-helmets/helmet-fresno-state-gameday.png.asset.json";
import pair from "@/assets/sjb-team-helmets/helmets-two-teams-gameday.png.asset.json";

/** Transparent helmet cut-outs supplied by TransPerfect 2026-12-08, metadata-stripped, pixels unchanged.
 * Illustrative helmet artwork: not team-issued equipment photography and no separate school approval recorded. */
export interface SjbTeamHelmet { id: string; team: "home" | "away" | "both"; nameEn: string; nameEs: string; url: string; file: string; w: number; h: number }
export const SJB_TEAM_HELMETS: readonly SjbTeamHelmet[] = [
  { id: "helmet-fresno-state", team: "home", nameEn: "Fresno State helmet", nameEs: "Casco de Fresno State", url: fresno.url, file: "helmet-fresno-state-gameday.png", w: 1254, h: 1254 },
  { id: "helmet-south-alabama", team: "away", nameEn: "South Alabama helmet", nameEs: "Casco de South Alabama", url: south.url, file: "helmet-south-alabama.png", w: 1254, h: 1254 },
  { id: "helmets-two-teams", team: "both", nameEn: "Both helmets", nameEs: "Ambos cascos", url: pair.url, file: "helmets-two-teams-gameday.png", w: 1536, h: 1024 },
];
export const SJB_TEAM_HELMET_NOTE = "Illustrative helmet artwork showing the game-day helmet; not for release. No separate school approval is recorded.";
