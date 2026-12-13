// Bowl language choice (English / Spanish). One remembered choice per visitor; page wording is
// swapped after render by SjbTranslator from the generated dictionary (sjb-es.json), and listings
// that carry a language put the chosen language first via sjbLanguageFirst.
import { useEffect, useRef, useSyncExternalStore } from "react";

export type SjbLang = "en" | "es";
const KEY = "sjb-lang";
const listeners = new Set<() => void>();
let sessionChoice: SjbLang = "en";

export function getSjbLang(): SjbLang {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(KEY);
    return stored === "es" || stored === "en" ? stored : sessionChoice;
  } catch { return sessionChoice; }
}
export function setSjbLang(lang: SjbLang): void {
  sessionChoice = lang;
  try { window.localStorage.setItem(KEY, lang); } catch { /* Storage-disabled browsers keep the choice for this session. */ }
  for (const listener of listeners) listener();
}
function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => { if (event.key === KEY) listener(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}
/** English during server render and hydration, the remembered choice straight after. */
export function useSjbLang(): SjbLang {
  return useSyncExternalStore(subscribe, getSjbLang, () => "en");
}

const collapse = (text: string) => text.replace(/\s+/g, " ").trim();
/** Exact-match lookup that keeps the surrounding spaces of the original text. */
export function translateSjbText(dictionary: Readonly<Record<string, string>>, text: string): string | null {
  const key = collapse(text);
  if (!key) return null;
  const hit = dictionary[key];
  if (!hit || hit === key) return null;
  const lead = text.match(/^\s*/)?.[0] ?? "", tail = text.match(/\s*$/)?.[0] ?? "";
  return `${lead}${hit}${tail}`;
}

const SPANISH = /(^|[^a-z])(es|esp|español|espanol|spanish)([^a-z]|$)/i;
const ENGLISH = /(^|[^a-z])(en|eng|english|inglés|ingles)([^a-z]|$)/i;
/** Language a listing item declares: an explicit field first, then its label. */
export function sjbItemLang(item: { language?: string | null; lang?: string | null; label?: string | null; title?: string | null }): SjbLang | null {
  const declared = `${item.language ?? item.lang ?? ""}`.trim();
  if (declared) return SPANISH.test(declared) ? "es" : ENGLISH.test(declared) ? "en" : null;
  const label = `${item.label ?? item.title ?? ""}`;
  return SPANISH.test(label) ? "es" : null;
}
/** Stable sort: items in the chosen language first, everything else keeps its order. */
export function sjbLanguageFirst<T>(items: readonly T[], lang: SjbLang, langOf: (item: T) => SjbLang | null): T[] {
  if (lang === "en") return [...items];
  return [...items.filter(item => langOf(item) === lang), ...items.filter(item => langOf(item) !== lang)];
}

/** Keeps a listing's own English / Spanish choice in step with the site language; the visitor can still change it on the listing. */
export function useFollowSjbLang(apply: (lang: SjbLang) => void): SjbLang {
  const lang = useSjbLang();
  const latest = useRef(apply);
  latest.current = apply;
  useEffect(() => { latest.current(lang); }, [lang]);
  return lang;
}
