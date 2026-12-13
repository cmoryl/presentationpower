import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { sjbPrivateRequest } from "@/lib/sjb-private-paths";

/** Admin-only: signed links (30 min) for the private Bowl comps the page on show asks for
 *  (T-shirts, Creator Zone). Files that no longer exist are left out, never guessed. */
export const getSjbPrivateAssetUrls = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { refs: string[] }) => sjbPrivateRequest(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (error || isAdmin !== true) throw new Error("Only admins can view these comps.");
    const urls: Record<string, string> = {};
    if (data.paths.length === 0) return { urls };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const bucket = supabaseAdmin.storage.from("sjb-comps");
    for (let i = 0; i < data.paths.length; i += 100) {
      const { data: signed, error: signError } = await bucket.createSignedUrls(data.paths.slice(i, i + 100), 60 * 30);
      if (signError || !signed) throw new Error("Private previews could not be prepared. Please try again.");
      for (const row of signed) if (row.path && row.signedUrl) urls[`private:sjb-comps/${row.path}`] = row.signedUrl;
    }
    return { urls };
  });
