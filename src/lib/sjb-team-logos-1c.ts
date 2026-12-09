import fsNavy from "@/assets/sjb-team-brand/single-colour/fresno-state-bulldogs-1c-navy.png.asset.json";
import fsWhite from "@/assets/sjb-team-brand/single-colour/fresno-state-bulldogs-1c-white.png.asset.json";
import fsBlack from "@/assets/sjb-team-brand/single-colour/fresno-state-bulldogs-1c-black.png.asset.json";
import saNavy from "@/assets/sjb-team-brand/single-colour/south-alabama-jaguars-1c-navy.png.asset.json";
import saWhite from "@/assets/sjb-team-brand/single-colour/south-alabama-jaguars-1c-white.png.asset.json";
import saBlack from "@/assets/sjb-team-brand/single-colour/south-alabama-jaguars-1c-black.png.asset.json";

/** One-ink team marks made by Element (2026-12-07, at TransPerfect's request — no school single-colour files exist in the build).
 * Derived from the earlier supplied full-colour PNGs: light interior detail knocks out to the garment, everything else prints in one ink.
 * Not school-approved; originals stay unchanged. Bulldog still faces left. The December 8 full-colour primary replacements are separate. */
export type SjbOneInk = "navy" | "white" | "black";
export const SJB_ONE_INK_NOTE = "Single-colour versions made by Element from the earlier supplied team artwork — not supplied or approved by the schools. The December 8 full-colour primary replacements are shown above.";
export const SJB_TEAM_LOGOS_1C: Record<"home" | "away", Record<SjbOneInk, { url: string; filename: string }>> = {
  home: { navy: { url: fsNavy.url, filename: "fresno-state-bulldogs-1c-navy.png" }, white: { url: fsWhite.url, filename: "fresno-state-bulldogs-1c-white.png" }, black: { url: fsBlack.url, filename: "fresno-state-bulldogs-1c-black.png" } },
  away: { navy: { url: saNavy.url, filename: "south-alabama-jaguars-1c-navy.png" }, white: { url: saWhite.url, filename: "south-alabama-jaguars-1c-white.png" }, black: { url: saBlack.url, filename: "south-alabama-jaguars-1c-black.png" } },
};
