/** These working areas are not released for public browsing. */
export const SJB_COMING_SOON_AREAS = ["main-stage", "creator-zone", "production"] as const;

export function isBowlComingSoonPath(path: string | undefined): boolean {
  const pathname = path?.split(/[?#]/)[0];
  return SJB_COMING_SOON_AREAS.some(area => {
    const root = `/events/san-juan-bowl/${area}`;
    return pathname === root || pathname?.startsWith(`${root}/`) === true;
  });
}

export function canOpenBowlWorkingArea(userId: string | null | undefined): boolean {
  return typeof userId === "string" && userId.length > 0;
}