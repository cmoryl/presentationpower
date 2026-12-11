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
      for (let offset = 0; ; offset += 1000) {
        const { data, error: listError } = await bucket.list(f, { limit: 1000, offset });
        if (listError) throw new Error(`Private files in ${f} could not be listed. Please try again.`);
        for (const o of data ?? []) if (o.id) keys.push(`${f}/${o.name}`);
        if (!data || data.length < 1000) break;
      }
    }
    const urls: Record<string, string> = {};
    for (let i = 0; i < keys.length; i += 200) {
      const batch = keys.slice(i, i + 200);
      const { data, error: signError } = await bucket.createSignedUrls(batch, 60 * 30);
      if (signError || !data) throw new Error("Some private files could not be signed. Please try again.");
      for (const row of data) {
        if (!row.path || !row.signedUrl) throw new Error("Some private files could not be signed. Please try again.");
        urls[`private:sjb-comps/${row.path}`] = row.signedUrl;
      }
    }
    const missing = keys.filter(key => !urls[`private:sjb-comps/${key}`]);
    if (missing.length) throw new Error(`${missing.length} private file${missing.length === 1 ? " is" : "s are"} unavailable. Please try again.`);
    return { urls };
  });
