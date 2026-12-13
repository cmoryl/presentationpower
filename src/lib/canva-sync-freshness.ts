// The one place that decides whether a saved Canva picture is out of date. The on-demand
// check, the daily queue and the Admin list all read this, so they can never disagree.
export type CanvaSavedDates = { source_updated_at?: string | null; synced_at?: string | null };
export type CanvaFreshness = "unchecked" | "needs-update" | "up-to-date";

/** The Canva revision the saved picture represents: the exported revision, else when it was
 *  published, else the date of the picture bundled with the site. */
export const canvaSavedAt = (row: CanvaSavedDates | null | undefined, bundled?: string | null): string | null =>
  row?.source_updated_at ?? row?.synced_at ?? bundled ?? null;

/** `edited` is Canva's last edit (ISO text or milliseconds); nothing known means "unchecked". */
export function canvaFreshness(edited: string | number | null | undefined, saved: string | null): CanvaFreshness {
  if (edited == null || edited === "") return "unchecked";
  if (!saved) return "needs-update";
  return new Date(edited).getTime() > new Date(saved).getTime() ? "needs-update" : "up-to-date";
}
