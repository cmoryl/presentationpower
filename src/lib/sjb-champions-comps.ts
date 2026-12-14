import type { SjbTeamId } from "./sjb-team-assets";

/**
 * Champions post-game comps, exported unchanged (metadata stripped) from the live Canva master on 2026-12-14.
 * Both outcomes are pre-built; every score reads XX until the result is confirmed. Not for release.
 */
interface Pointer { url: string; original_filename: string }
const POINTERS = import.meta.glob<Pointer>("../assets/sjb-champions/*.asset.json", { eager: true, import: "default" });
const pointer = (name: string): Pointer => {
  const hit = Object.entries(POINTERS).find(([path]) => path.endsWith(`/${name}.asset.json`));
  if (!hit) throw new Error(`Missing champions comp ${name}`);
  return hit[1];
};

export const SJB_CHAMPIONS_COMPS_META = {
  id: "in-production-champions",
  title: "Champions comps",
  updated: "2026-12-14",
  canvaTitle: "Winner Socials · CHAMPIONS · Master (Feed · Square · Story · EN/ES)",
  /** Internal file location: signed-in staff only, never on shared pages. */
  canvaUrl: "https://www.canva.com/d/Dt3Tb1LiErqIQup",
  pages: 12,
  note: "Champions comps for both possible outcomes, in Feed 4:5, Square 1:1 and Story 9:16, English and Spanish. Scores read XX until the result is confirmed. Not for release.",
} as const;

const FORMATS = [
  { format: "Feed", ratio: "4:5", width: 1080, height: 1350, preview: "720x900" },
  { format: "Square", ratio: "1:1", width: 1080, height: 1080, preview: "720x720" },
  { format: "Story", ratio: "9:16", width: 1080, height: 1920, preview: "720x1280" },
] as const;
const TEAMS = [
  { teamId: "south-alabama", slug: "southalabama" },
  { teamId: "fresno-state", slug: "fresnostate" },
] as const satisfies readonly { teamId: SjbTeamId; slug: string }[];

export interface SjbChampionsComp {
  id: string; teamId: SjbTeamId; lang: "en" | "es"; format: "Feed" | "Square" | "Story"; ratio: "4:5" | "1:1" | "9:16";
  width: number; height: number; preview: string; image: string; file: string;
}
/** South Alabama first, Fresno State second; each team lists Feed, Square, Story in English then Spanish. */
export const SJB_CHAMPIONS_COMPS: readonly SjbChampionsComp[] = TEAMS.flatMap(({ teamId, slug }) =>
  (["en", "es"] as const).flatMap(lang => FORMATS.map(f => {
    const base = `sjb-social-champions-${slug}-${f.format.toLowerCase()}-${lang}`;
    const original = pointer(`${base}-${f.width}x${f.height}.png`);
    return {
      id: `champions-${teamId}-${f.format.toLowerCase()}-${lang}`, teamId, lang, format: f.format, ratio: f.ratio,
      width: f.width, height: f.height, preview: pointer(`${base}-preview-${f.preview}.jpg`).url, image: original.url, file: original.original_filename,
    };
  })),
);
