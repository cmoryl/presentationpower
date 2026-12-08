import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { getSjbPrivateAssetUrls, SJB_PRIVATE_PREFIX } from "@/lib/sjb-private-assets.functions";

export const isSjbPrivateUrl = (u: string | undefined) => !!u && u.startsWith(SJB_PRIVATE_PREFIX);

/** True only once a signed-in admin is confirmed. */
export function useSjbIsAdmin() {
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    let live = true;
    const check = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) { if (live) setAdmin(false); return; }
      const { data: ok } = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
      if (live) setAdmin(ok === true);
    };
    void check();
    const { data: sub } = supabase.auth.onAuthStateChange(() => void check());
    return () => { live = false; sub.subscription.unsubscribe(); };
  }, []);
  return admin;
}

/** For admins, swaps every private:sjb-comps/… src/href on the page for a short-lived signed link. Renders nothing. */
export function SjbPrivateAssetRewriter() {
  const admin = useSjbIsAdmin();
  const { data } = useQuery({ queryKey: ["sjb-private-asset-urls"], queryFn: () => getSjbPrivateAssetUrls(), enabled: admin, staleTime: 20 * 60 * 1000 });
  useEffect(() => {
    const urls = data?.urls;
    if (!urls) return;
    const fix = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(`[src^="${SJB_PRIVATE_PREFIX}"],[href^="${SJB_PRIVATE_PREFIX}"]`).forEach(el => {
        for (const attr of ["src", "href"]) { const v = el.getAttribute(attr); if (v && urls[v]) el.setAttribute(attr, urls[v]); }
      });
    };
    fix(document);
    const mo = new MutationObserver(() => fix(document));
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["src", "href"] });
    return () => mo.disconnect();
  }, [data]);
  return null;
}
