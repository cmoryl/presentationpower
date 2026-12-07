import { SJB_EVENT } from "./san-juan-bowl";
import audit from "./sjb-shirt-audit.json";

export interface SjbMatchupShirtExample {
  id: string;
  label: string;
  pair: string;
  studio: string;
  artwork: string;
  wearers: Readonly<Record<SjbShirtWearer, string>>;
}

export type SjbShirtWearer = "men" | "women" | "kids";
export type SjbShirtFit = SjbShirtWearer | "original";

/** Review examples only; these never replace the designer's live Illustrator master. */
export const SJB_MATCHUP_SHIRT_EXAMPLES: readonly SjbMatchupShirtExample[] = audit.matchup;

export const SJB_SHIRT_MATCHUP_ORDER = [SJB_EVENT.home, SJB_EVENT.away] as const;
export const SJB_SHIRT_REFRESH_DATE = "2026-12-07";

const auditedPictures: Readonly<Record<string, string>> = audit.pictures;
const auditedStudios: Readonly<Record<string, string>> = audit.studios;
const auditedDetails: Readonly<Record<string, readonly string[]>> = audit.details;
const wearerPictures: Readonly<Record<string, Readonly<Record<SjbShirtWearer, string>>>> = audit.wearers;

export function sjbShirtFitPicture(name: string, original: string, fit: SjbShirtFit): string {
  return fit === "original" ? sjbCurrentShirtPicture(name, original) : wearerPictures[name]?.[fit] ?? sjbCurrentShirtPicture(name, original);
}

export function sjbCurrentShirtPicture(name: string, original: string): string {
  return auditedPictures[name] ?? original;
}
export function sjbCurrentShirtStudio(name: string): string | undefined {
  return auditedStudios[name];
}
export function sjbCurrentShirtDetails(name: string): readonly string[] {
  return auditedDetails[name] ?? [];
}
export function sjbShirtIsCurrent(name: string): boolean {
  return !audit.retired.includes(name) && !/(^|-)sjb(-|$)/.test(name);
}
export const SJB_AUDITED_SHIRT_NAMES = Object.keys(audit.pictures);
