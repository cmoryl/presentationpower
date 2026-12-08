import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const SJB_PRIVATE_PREFIX = "private:sjb-comps/";

/** Admin-only: signed links (30 min) for every private Bowl comp (T-shirts, Creator Zone). */
export const getSjbPrivateAssetUrls = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (error || isAdmin !== true) throw new Error("Only admins can view these comps.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const bucket = supabaseAdmin.storage.from("sjb-comps");
    const folders = ["sjb-shirts", "sjb-shirt-studio", "sjb-shirt-audit", "sjb-creator-zone", "sjb-creator-zone-kits", "sjb-recent", "sjb-void"];
    const keys: string[] = [];
    for (const f of folders) {
      const { data } = await bucket.list(f, { limit: 1000 });
      for (const o of data ?? []) if (o.id) keys.push(`${f}/${o.name}`);
    }
    const urls: Record<string, string> = {};
    for (let i = 0; i < keys.length; i += 200) {
      const { data } = await bucket.createSignedUrls(keys.slice(i, i + 200), 60 * 30);
      for (const row of data ?? []) if (row.path && row.signedUrl) urls[`private:sjb-comps/${row.path}`] = row.signedUrl;
    }
    return { urls };
  });
