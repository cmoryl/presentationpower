import type { SjbChampionsComp } from "./sjb-champions-comps";
import type { SjbTeamId } from "./sjb-team-assets";

/**
 * Game MVP post-game comps, exported unchanged (metadata stripped) from the live Canva file on 2026-12-14.
 * Both teams are pre-built; player name, number, position, score and statistics are placeholders. Not for release.
 */
interface Pointer { url: string; original_filename: string }
const POINTERS = import.meta.glob<Pointer>("../assets/sjb-mvp/*.asset.json", { eager: true, import: "default" });
const pointer = (name: string): Pointer => {
  const hit = Object.entries(POINTERS).find(([path]) => path.endsWith(`/${name}.asset.json`));
  if (!hit) throw new Error(`Missing MVP comp ${name}`);
  return hit[1];
};

export const SJB_MVP_COMPS_META = {
  id: "in-production-mvp",
  title: "MVP comps",
  updated: "2026-12-14",
  canvaTitle: "SJB After-Game Socials · MVP",
  /** Internal file location: signed-in staff only, never on shared pages. */
  canvaUrl: "https://www.canva.com/d/wz5HUHJpYWXYK3v",
  pages: 12,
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

/** South Alabama first, Fresno State second; each team lists Feed, Square, Story in English then Spanish. */
export const SJB_MVP_COMPS: readonly SjbChampionsComp[] = TEAMS.flatMap(({ teamId, slug }) =>
  (["en", "es"] as const).flatMap(lang => FORMATS.map(f => {
    const base = `sjb-social-mvp-${slug}-${f.format.toLowerCase()}-${lang}`;
    const original = pointer(`${base}-${f.width}x${f.height}.png`);
    return {
      id: `mvp-${teamId}-${f.format.toLowerCase()}-${lang}`, teamId, lang, format: f.format, ratio: f.ratio,
      width: f.width, height: f.height, preview: pointer(`${base}-preview-${f.preview}.jpg`).url, image: original.url, file: original.original_filename,
    };
  })),
);
