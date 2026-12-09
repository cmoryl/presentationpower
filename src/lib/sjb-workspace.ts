/** Exact Bowl namespace only; other event workspaces retain Element chrome. */
export function isBowlWorkspacePath(pathname: string): boolean {
  return /^\/(?:events|share)\/san-juan-bowl(?:\/|$)/.test(pathname);
}