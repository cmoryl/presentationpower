// Works out which saved Canva pictures and records are no longer needed. Pure: the
// storage and database calls live in canva-sync-cleanup.server.ts.
export type CanvaCleanupRow = { design_id: string; storage_path: string | null; page_paths: string[] | null };
export type CanvaStoredFile = { name: string; created_at: string };

/** A fresh upload is not on its record for a moment; never treat one this young as left over. */
export const CANVA_CLEANUP_GRACE_MS = 60 * 60_000;
/** A list this short means the watch list failed to load, not that everything was withdrawn. */
export const CANVA_CLEANUP_MIN_SERVED = 20;

export function planCanvaCleanup(rows: CanvaCleanupRow[], files: CanvaStoredFile[], served: ReadonlySet<string>, now = Date.now()) {
  if (served.size < CANVA_CLEANUP_MIN_SERVED) throw new Error("The list of pictures in use looks incomplete; nothing was removed");
  const inUse = new Set<string>();
  const dropRows: string[] = [];
  for (const r of rows) {
    if (!served.has(r.design_id)) { dropRows.push(r.design_id); continue; }
    for (const p of [r.storage_path, ...(r.page_paths ?? [])]) if (p) inUse.add(p);
  }
  const dropFiles = files.filter((f) => {
    if (inUse.has(f.name)) return false;
    if (!served.has(f.name.split("/")[0] ?? "")) return true; // withdrawn design
    return now - new Date(f.created_at).getTime() > CANVA_CLEANUP_GRACE_MS; // replaced copy
  }).map((f) => f.name);
  return { dropRows, dropFiles };
}
