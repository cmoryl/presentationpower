// San Juan Bowl — the one-sheet logo guide.
//
// Four supplied files, four rules, nothing else. TransPerfect set these rules on
// 2026-12-07: light ground takes the regular logo, dark ground takes the white
// outlined logo, and when a job prints in one colour only the ink flips —
// dark against light, light against dark.
//
// Every file listed here is served byte-for-byte as supplied; the hashes below
// are the SHA-256 of the files TransPerfect sent in "For_Team_SJB_Logo_Set.zip".

import colorPng from "@/assets/san-juan-bowl/sjb-logo-color.png.asset.json";
import colorSvg from "@/assets/san-juan-bowl/sjb-logo-color.svg.asset.json";
import colorAi from "@/assets/sjb-logo-basics/color.ai.asset.json";
import colorEps from "@/assets/sjb-logo-basics/color.eps.asset.json";

import darkPng from "@/assets/san-juan-bowl/sjb-logo-dark.png.asset.json";
import darkSvg from "@/assets/san-juan-bowl/sjb-logo-dark.svg.asset.json";
import darkAi from "@/assets/sjb-logo-basics/dark.ai.asset.json";
import darkEps from "@/assets/sjb-logo-basics/dark.eps.asset.json";

import blackPng from "@/assets/sjb-logo-basics/1c-black.png.asset.json";
import blackAi from "@/assets/san-juan-bowl/u-sjb-1c-black.ai.asset.json";
import blackEps from "@/assets/san-juan-bowl/u-sjb-1c-black.eps.asset.json";

import whitePng from "@/assets/sjb-logo-basics/1c-white.png.asset.json";
import whiteSvg from "@/assets/san-juan-bowl/u-sjb-1c-white.svg.asset.json";
import whiteEps from "@/assets/san-juan-bowl/u-sjb-1c-white.eps.asset.json";

import navyPng from "@/assets/sjb-logo-basics/1c-navy.png.asset.json";
import navySvg from "@/assets/san-juan-bowl/u-sjb-1c-Navy.svg.asset.json";
import navyEps from "@/assets/san-juan-bowl/u-sjb-1c-Navy.eps.asset.json";

import setZip from "@/assets/sjb-logo-basics/sjb-logo-set.zip.asset.json";

/** Grounds used on the sheet. Light = paper white, dark = the event navy. */
export const SJB_LOGO_GROUNDS = { light: "#FFFFFF", dark: "#0D0E21" } as const;

export interface SjbLogoFile {
  label: string;
  url: string;
}

export interface SjbLogoRule {
  id: "color-light" | "outline-dark" | "one-colour-light" | "one-colour-dark";
  /** The one line a reader has to remember. */
  rule: string;
  /** When this applies. */
  when: string;
  /** Which ground the preview sits on. */
  ground: keyof typeof SJB_LOGO_GROUNDS;
  /** The file to use. */
  file: SjbLogoFile;
  /** Every supplied format for this mark, served unchanged. */
  files: SjbLogoFile[];
  /** SHA-256 of the PNG as supplied. */
  sha256: string;
  /** The supplied artwork's own pixel size. */
  pixels: string;
}

/**
 * The four rules. Order is the order on the sheet: the two full-colour choices
 * first (light, then dark), then the two one-colour choices (light, then dark).
 */
export const SJB_LOGO_RULES: readonly SjbLogoRule[] = [
  {
    id: "color-light",
    rule: "Light background → use the regular logo.",
    when: "Default choice: white and light pages, screens, docs, signage on light grounds.",
    ground: "light",
    file: { label: "PNG", url: colorPng.url },
    files: [
      { label: "PNG", url: colorPng.url },
      { label: "SVG", url: colorSvg.url },
      { label: "AI", url: colorAi.url },
      { label: "EPS", url: colorEps.url },
    ],
    sha256: "1ee16a0b346cf528a602e63f6947193c48f2a85d7cf76a43fafccee3ae45dd10",
    pixels: "2500 × 2500",
  },
  {
    id: "outline-dark",
    rule: "Dark background → use the white outlined logo.",
    when: "Navy, black, dark photos and any ground darker than the badge itself.",
    ground: "dark",
    file: { label: "PNG", url: darkPng.url },
    files: [
      { label: "PNG", url: darkPng.url },
      { label: "SVG", url: darkSvg.url },
      { label: "AI", url: darkAi.url },
      { label: "EPS", url: darkEps.url },
    ],
    sha256: "28d5fec925d5a00cf93bcbc97f5bde7d97663a03720fbf2618a79ee2c31f352a",
    pixels: "2500 × 2500",
  },
  {
    id: "one-colour-light",
    rule: "One-colour print on a light background → use the dark logo.",
    when: "One-ink jobs on white or light stock: screen print, stamp, fax, engraving, vinyl.",
    ground: "light",
    file: { label: "PNG", url: blackPng.url },
    files: [
      { label: "PNG", url: blackPng.url },
      { label: "AI", url: blackAi.url },
      { label: "EPS", url: blackEps.url },
    ],
    sha256: "2e98fec9b0c571e027dea009c967b98a37dadeb22e5e12aab124a843d29eaecc",
    pixels: "2500 × 2500",
  },
  {
    id: "one-colour-dark",
    rule: "One-colour print on a dark background → use the light logo.",
    when: "One-ink jobs on navy or black stock, dark apparel, foils and etched goods.",
    ground: "dark",
    file: { label: "PNG", url: whitePng.url },
    files: [
      { label: "PNG", url: whitePng.url },
      { label: "SVG", url: whiteSvg.url },
      { label: "EPS", url: whiteEps.url },
    ],
    sha256: "aac80093b67451a0ee2e5acfa38247f92f1663a3ad8ed8ccdc9794b9ee187a59",
    pixels: "2500 × 2500",
  },
] as const;

/** Two things that always look wrong. Kept to two so the sheet stays one sheet. */
export const SJB_LOGO_NEVERS = [
  "Never put the regular logo on a dark ground — the navy edge disappears.",
  "Never put the white outlined or light one-colour logo on a light ground.",
] as const;

/**
 * Also supplied in the same set, not part of the four rules: the navy one-colour
 * mark. Listed so the file is findable, not promoted.
 */
export const SJB_LOGO_EXTRA = {
  id: "one-colour-navy",
  label: "Also supplied: navy one-colour mark",
  note: "Same drawing in event navy for one-colour jobs on light grounds. Use the dark one-colour mark above unless the printer specifically needs navy ink.",
  ground: "light" as keyof typeof SJB_LOGO_GROUNDS,
  file: { label: "PNG", url: navyPng.url },
  files: [
    { label: "PNG", url: navyPng.url },
    { label: "SVG", url: navySvg.url },
    { label: "EPS", url: navyEps.url },
  ],
  sha256: "2b99973087423486d6733521a80de551ab3aa7d1d25039305c1d09ad80a00de4",
} as const;

/** The complete supplied set, unchanged. */
export const SJB_LOGO_SET = {
  label: "Download the full supplied set (ZIP)",
  url: setZip.url,
  supplied: "2026-12-07",
  source: "For_Team_SJB_Logo_Set.zip",
} as const;
