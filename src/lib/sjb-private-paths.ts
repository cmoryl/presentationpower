// Private Bowl comps are written in page markup as `private:sjb-comps/<folder>/<file>`.
// Only these folders may ever be turned into a signed link, and only for admins.
export const SJB_PRIVATE_PREFIX = "private:sjb-comps/";
export const SJB_PRIVATE_FOLDERS = ["sjb-shirts", "sjb-shirt-studio", "sjb-shirt-audit", "sjb-creator-zone", "sjb-creator-zone-kits", "sjb-recent", "sjb-void"] as const;
export const SJB_PRIVATE_MAX_PER_REQUEST = 300;

const SAFE = /^[A-Za-z0-9][A-Za-z0-9 ._()@+,-]*$/;

/** Storage path for one `private:` reference, or null when it is not an allowed private Bowl file. */
export function sjbPrivatePath(ref: unknown): string | null {
  if (typeof ref !== "string" || !ref.startsWith(SJB_PRIVATE_PREFIX)) return null;
  const parts = ref.slice(SJB_PRIVATE_PREFIX.length).split("/");
  if (parts.length < 2 || !(SJB_PRIVATE_FOLDERS as readonly string[]).includes(parts[0]!)) return null;
  return parts.every((p) => SAFE.test(p) && !p.includes("..")) ? parts.join("/") : null;
}

/** Validates what a page asks for: the references it shows, de-duplicated and capped. */
export function sjbPrivateRequest(input: { refs?: unknown }): { paths: string[] } {
  if (!Array.isArray(input?.refs)) throw new Error("Send the private files this page shows");
  const paths = [...new Set(input.refs.map(sjbPrivatePath).filter((p): p is string => !!p))].sort();
  if (paths.length > SJB_PRIVATE_MAX_PER_REQUEST) throw new Error(`Ask for at most ${SJB_PRIVATE_MAX_PER_REQUEST} private files at a time`);
  return { paths };
}
