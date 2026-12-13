// Which saved Canva pictures the public picture address may hand out: the designs the
// daily update watches plus the banner sets whose pages show a saved copy. Anything else
// (withdrawn campaigns, retired boards) answers "Not found", even by an old link.
import { canvaSyncTargets } from "./canva-sync-targets";
import { SJB_TALENT_BANNER } from "./sjb-talent-banner";
import { SJB_ENTERTAINMENT_BANNER } from "./sjb-entertainment-banner";
import { SJB_ENTERTAINMENT_TICKETERA, SJB_TALENT_TICKETERA } from "./sjb-ticketera-sizes";
import { SJB_TEAM_MATCHUP_SIDE, SJB_TEAM_MATCHUP_STACKED } from "./sjb-team-matchup";

/** Banner sets rendered through `useCanvaSynced` that the daily update does not watch. */
export const CANVA_SHOWN_BANNER_SETS = [
  SJB_TALENT_BANNER, SJB_ENTERTAINMENT_BANNER, SJB_TALENT_TICKETERA, SJB_ENTERTAINMENT_TICKETERA, SJB_TEAM_MATCHUP_STACKED, SJB_TEAM_MATCHUP_SIDE,
] as const;

export function canvaServedIds(): Set<string> {
  const ids = new Set(canvaSyncTargets().map((t) => t.id));
  for (const set of CANVA_SHOWN_BANNER_SETS) for (const row of set) if (row.id) ids.add(row.id);
  return ids;
}
