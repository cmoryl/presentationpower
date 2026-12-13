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

/**
 * For admins, swaps every private:sjb-comps/… src/href on the page for a short-lived signed link.
 * While the links are being fetched the pictures show a loading placeholder (see `html[data-sjb-private]`
 * in styles.css); if the request fails a small notice offers a retry. Access is unchanged: admins only.
 */
export function SjbPrivateAssetRewriter() {
  const admin = useSjbIsAdmin();
  const { data, isError, isFetching, refetch } = useQuery({ queryKey: ["sjb-private-asset-urls"], queryFn: () => getSjbPrivateAssetUrls(), enabled: admin, staleTime: 20 * 60 * 1000, retry: 2 });
  const [pending, setPending] = useState(0);
  const state = !admin ? "idle" : isError ? "error" : data?.urls ? "ready" : "loading";
  useEffect(() => {
    document.documentElement.dataset["sjbPrivate"] = state;
    return () => { delete document.documentElement.dataset["sjbPrivate"]; };
  }, [state]);
  useEffect(() => {
    const urls = data?.urls;
    const selector = `[src^="${SJB_PRIVATE_PREFIX}"],[href^="${SJB_PRIVATE_PREFIX}"]`;
    const fix = (root: ParentNode) => {
      if (urls) root.querySelectorAll<HTMLElement>(selector).forEach(el => {
        for (const attr of ["src", "href"]) { const v = el.getAttribute(attr); if (v && urls[v]) el.setAttribute(attr, urls[v]); }
      });
      setPending(root.querySelectorAll(`img[src^="${SJB_PRIVATE_PREFIX}"]`).length);
    };
    fix(document);
    const mo = new MutationObserver(() => fix(document));
    mo.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["src", "href"] });
    return () => mo.disconnect();
  }, [data]);
  // Only speak up when something on this page is actually waiting on a protected picture.
  if (!admin || pending === 0 || state === "loading") return null;
  return (
    <div role="status" data-sjb-private-notice className="fixed inset-x-0 bottom-20 z-40 mx-auto flex w-fit max-w-[calc(100vw-2rem)] flex-wrap items-center gap-3 rounded-md border border-border bg-background px-4 py-3 text-sm text-foreground shadow-lg md:bottom-6">
      <span>{pending} protected {pending === 1 ? "preview" : "previews"} did not load.</span>
      <button type="button" onClick={() => void refetch()} disabled={isFetching} className="rounded-sm bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">{isFetching ? "Retrying…" : "Retry"}</button>
    </div>
  );
}
