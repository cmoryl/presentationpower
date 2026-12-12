import { isBowlComingSoonPath } from "./sjb-coming-soon";

// The Bowl has no main stage (TransPerfect, December 12): the Main stage area, page and menu entries were removed.
// This module keeps only the shared rule for which internal area links a visitor may see.
export function canShowBowlAreaLink(destination: string | undefined, signedIn: boolean, share: boolean) {
  const internal = ["/events/san-juan-bowl/tailgate", "/events/san-juan-bowl/creator-zone"].some(path => destination === path || destination?.startsWith(`${path}/`));
  if (isBowlComingSoonPath(destination)) return signedIn && !share;
  return !internal || !share;
}
