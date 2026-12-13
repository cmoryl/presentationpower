// Removes saved Canva pictures the site no longer shows: every copy and record of a
// withdrawn design, and older copies a newer update replaced. Canva originals and the
// pictures bundled with the site are never touched.
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { canvaServedIds } from "@/lib/canva-sync-served";
import { planCanvaCleanup, type CanvaCleanupRow, type CanvaStoredFile } from "@/lib/canva-sync-cleanup";

export async function cleanCanvaStorage() {
  const rows: CanvaCleanupRow[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabaseAdmin.from("canva_asset_sync").select("design_id, storage_path, page_paths").order("design_id").range(from, from + 999);
    if (error) throw new Error("Saved Canva picture records could not be read");
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  const files: CanvaStoredFile[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabaseAdmin.rpc("canva_sync_stored_files").range(from, from + 999);
    if (error) throw new Error("Saved Canva picture files could not be listed");
    files.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  const { dropRows, dropFiles } = planCanvaCleanup(rows, files, canvaServedIds());
  // Files first: a record with no file answers "Not found", a file with no record lingers.
  for (let i = 0; i < dropFiles.length; i += 100) {
    const { error } = await supabaseAdmin.storage.from("canva-sync").remove(dropFiles.slice(i, i + 100));
    if (error) throw new Error("Unused Canva pictures could not be removed");
  }
  for (let i = 0; i < dropRows.length; i += 100) {
    const { error } = await supabaseAdmin.from("canva_asset_sync").delete().in("design_id", dropRows.slice(i, i + 100));
    if (error) throw new Error("Withdrawn Canva picture records could not be removed");
  }
  return { removedFiles: dropFiles.length, removedRecords: dropRows.length };
}
