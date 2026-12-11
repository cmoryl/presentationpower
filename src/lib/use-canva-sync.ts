// Pictures re-pulled from Canva override the bundled ones. The ?v= stamp changes
// on every sync, so browsers never show a stale cached copy.
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const CANVA_SYNC_QUERY = ["canva-asset-sync"] as const;

export type CanvaSyncId = string | null | undefined;

export function canvaSyncIds(ids: readonly CanvaSyncId[]): string[] {
  return [...new Set(ids.filter((id): id is string => typeof id === "string" && id.length > 0))].sort();
}

/** Returns (designId, bundledUrl, page = 1) → newest synced URL, or the bundled one.
 * Only the designs rendered by this component are read, in bounded 100-id batches. */
export function useCanvaSynced(ids: readonly CanvaSyncId[]) {
  const designIds = canvaSyncIds(ids);
  const q = useQuery({
    queryKey: [...CANVA_SYNC_QUERY, designIds],
    queryFn: async () => {
      const rows: { design_id: string; synced_at: string | null; page_paths: string[] | null }[] = [];
      for (let i = 0; i < designIds.length; i += 100) {
        const batch = designIds.slice(i, i + 100);
        const { data, error } = await supabase.from("canva_asset_sync").select("design_id, synced_at, page_paths").in("design_id", batch).not("synced_at", "is", null);
        if (error) throw error;
        rows.push(...(data ?? []));
      }
      return Object.fromEntries(rows.map((r) => [r.design_id, { at: r.synced_at as string, pages: r.page_paths?.length || 1 }]));
    },
    staleTime: 60_000,
  });
  const map = q.data ?? {};
  return <F extends string | null>(id: string | undefined | null, fallback: F, page = 1): string | F => {
    const r = id ? map[id] : undefined;
    if (!r || page > r.pages) return fallback;
    return `/api/public/canva-sync/${id}?v=${encodeURIComponent(r.at)}${page > 1 ? `&page=${page}` : ""}`;
  };
}
