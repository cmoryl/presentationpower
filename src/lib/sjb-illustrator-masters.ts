import { canonicalBowlPointers } from './sjb-asset-canonical';
// Editable Illustrator packages for Bowl socials, rebuilt from saved Canva
// exports. Earlier social packages use named object groups and live text;
// performer vector editions use outlined lettering to avoid font substitution.
// Original images stay embedded and Canva originals are never modified.
// Packages are snapshots — re-run the rebuild after Canva edits (manual).
type Pointer = { url?: string; default?: { url?: string } };
const POINTERS = canonicalBowlPointers(import.meta.glob<Pointer>('/src/assets/sjb-illustrator/*.asset.json', { eager: true }));

export const SJB_ILLUSTRATOR_SNAPSHOT_DATE = '2026-12-09';

const BY_ID: Record<string, string> = {};
for (const [path, pointer] of Object.entries(POINTERS)) {
  const m = path.match(/\/sjb-([^/]+)-illustrator\.zip\.asset\.json$/);
  const url = pointer?.default?.url ?? pointer?.url;
  if (m && url) BY_ID[m[1]] = url;
}

/** Download URL of the editable Illustrator package for a Canva design, if one was built. */
export function sjbIllustratorMaster(designId: string): string | null {
  return BY_ID[designId] ?? null;
}

export function sjbIllustratorMasterIds(): string[] {
  return Object.keys(BY_ID);
}

/** Readable download name, e.g. "SJB-Set-1-Gold-Night-Story-1080x1920-illustrator.zip". */
export function sjbIllustratorFileName(parts: string[]): string {
  const slug = parts.join(' ').normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');
  return `SJB-${slug}-illustrator.zip`;
}
