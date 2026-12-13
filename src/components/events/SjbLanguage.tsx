// English / Spanish choice for the Bowl pages. The switch stores the choice; the translator swaps
// known page wording in place (text and labels) from the generated dictionary and restores English
// on request. Names, numbers and artwork are never altered; wording not in the dictionary stays English.
import { useEffect, type CSSProperties } from "react";
import { SJB_COLORS } from "@/lib/san-juan-bowl";
import { setSjbLang, translateSjbText, useSjbLang, type SjbLang } from "@/lib/sjb-language";

const ATTRIBUTES = ["aria-label", "title", "alt", "placeholder"] as const;
const TOKENS = Object.fromEntries(SJB_COLORS.map(c => [`--sjb-${c.id}`, c.hex])) as CSSProperties;
const SKIP = "script, style, noscript, textarea, code, pre, svg, [data-sjb-artwork], [translate='no'], [contenteditable='true']";

export interface SjbLanguageSwitchProps { className?: string }
export function SjbLanguageSwitch({ className = "" }: SjbLanguageSwitchProps) {
  const lang = useSjbLang();
  const option = (value: SjbLang, short: string, name: string) => (
    <button type="button" translate="no" lang={value} aria-pressed={lang === value} aria-label={name} title={name}
      onClick={() => setSjbLang(value)} className="sjb-lang-option">{short}</button>
  );
  return <div role="group" aria-label="Language / Idioma" translate="no" style={TOKENS} className={`sjb-lang ${className}`}>
    {option("en", "EN", "English")}{option("es", "ES", "Español")}
  </div>;
}

export function SjbTranslator() {
  const lang = useSjbLang();
  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang !== "es") return;
    let stopped = false, observer: MutationObserver | null = null;
    const texts = new Map<Text, { original: string; applied: string }>();
    const attrs = new Map<Element, Map<string, { original: string; applied: string }>>();
    // Parts of a page finish loading after the first paint; wording is swapped only once the page
    // has settled, so those parts still match what the server sent.
    const settled = new Promise<void>(resolve => {
      const idle = () => window.setTimeout(resolve, 1200);
      if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
    });
    void Promise.all([import("@/lib/sjb-es.json"), settled]).then(([module]) => {
      if (stopped) return;
      const dictionary = module.default as Record<string, string>;
      const text = (node: Text) => {
        const value = node.nodeValue ?? "";
        const known = texts.get(node);
        if (known?.applied === value) return;
        if (node.parentElement?.closest(SKIP)) return;
        const next = translateSjbText(dictionary, value);
        if (next === null) { texts.delete(node); return; }
        texts.set(node, { original: value, applied: next });
        node.nodeValue = next;
      };
      const element = (el: Element) => {
        if (el.closest(SKIP)) return;
        for (const name of ATTRIBUTES) {
          const value = el.getAttribute(name);
          if (!value || attrs.get(el)?.get(name)?.applied === value) continue;
          const next = translateSjbText(dictionary, value);
          if (next === null) continue;
          const map = attrs.get(el) ?? new Map<string, { original: string; applied: string }>();
          map.set(name, { original: value, applied: next }); attrs.set(el, map);
          el.setAttribute(name, next);
        }
      };
      const walk = (root: Node) => {
        if (root.nodeType === Node.TEXT_NODE) { text(root as Text); return; }
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        element(root as Element);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (node.nodeType === Node.TEXT_NODE) text(node as Text); else element(node as Element);
        }
      };
      walk(document.body);
      observer = new MutationObserver(records => {
        for (const record of records) {
          if (record.type === "characterData") walk(record.target);
          else if (record.type === "attributes") element(record.target as Element);
          else for (const added of record.addedNodes) walk(added);
        }
        if (texts.size > 4000) for (const node of texts.keys()) if (!node.isConnected) texts.delete(node);
      });
      observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRIBUTES] });
    });
    return () => {
      stopped = true; observer?.disconnect();
      for (const [node, { original, applied }] of texts) if (node.nodeValue === applied) node.nodeValue = original;
      for (const [el, map] of attrs) for (const [name, { original, applied }] of map) if (el.getAttribute(name) === applied) el.setAttribute(name, original);
      document.documentElement.lang = "en";
    };
  }, [lang]);
  return null;
}
