import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/** Admin-only: short-lived signed links for badge and credential files in the private bucket. */
export const getSjbCredentialFiles = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (error || isAdmin !== true) throw new Error("Only admins can view badge and credential files.");
    const { SJB_CREDENTIAL_BUCKET, SJB_CREDENTIAL_FILE_KEYS } = await import("./sjb-credential-badges");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error: signError } = await supabaseAdmin.storage.from(SJB_CREDENTIAL_BUCKET).createSignedUrls([...SJB_CREDENTIAL_FILE_KEYS], 60 * 30);
    if (signError || !data) throw new Error("Badge files could not be loaded. Please try again.");
    const urls: Record<string, string> = {};
    for (const row of data) {
      if (!row.path || !row.signedUrl) throw new Error("Some badge files could not be signed. Please try again.");
      urls[row.path] = row.signedUrl;
    }
    const missing = SJB_CREDENTIAL_FILE_KEYS.filter(key => !urls[key]);
    if (missing.length) throw new Error(`${missing.length} badge file${missing.length === 1 ? " is" : "s are"} unavailable. Please try again.`);
    return { urls };
  });
