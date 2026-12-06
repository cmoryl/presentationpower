// San Juan Bowl social templates — data for the live template studio at
// /events/san-juan-bowl/social. Template copy defaults come only from
// SJB_EVENT (announced facts); nothing here invents a date, team or figure.

import { SJB_COLORS, SJB_EVENT } from "@/lib/san-juan-bowl";

const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)!.hex;

export const SJB_SOCIAL_COLORS = {
  navy: hex("navy"),
  sky: hex("sky"),
  gold: hex("gold"),
  white: hex("white"),
} as const;

/** Native export sizes — every download renders at exactly these pixels. */
export interface SjbSocialFormat {
  id: string;
  label: string;
  channel: string;
  width: number;
  height: number;
}

export const SJB_SOCIAL_FORMATS: readonly SjbSocialFormat[] = [
  { id: "square", label: "Square post", channel: "Instagram / Facebook", width: 1080, height: 1080 },
  { id: "portrait", label: "Portrait post", channel: "Instagram feed", width: 1080, height: 1350 },
  { id: "story", label: "Story", channel: "Instagram / Facebook / Reels cover", width: 1080, height: 1920 },
  { id: "wide", label: "Wide post", channel: "X / LinkedIn", width: 1600, height: 900 },
  { id: "link", label: "Link share", channel: "Facebook / LinkedIn link card", width: 1200, height: 628 },
] as const;

export const SJB_SOCIAL_FORMATS_BY_ID: Record<string, SjbSocialFormat> = Object.fromEntries(
  SJB_SOCIAL_FORMATS.map((f) => [f.id, f]),
);

/** Editable copy fields. `key` indexes the copy record on the studio page. */
export interface SjbCopyField {
  key: string;
  label: string;
  placeholder?: string;
  multiline?: boolean;
}

export interface SjbSocialTemplate {
  id: string;
  name: string;
  blurb: string;
  fields: readonly SjbCopyField[];
  /** Default copy, drawn from announced event facts only. */
  defaults: Record<string, string>;
  /** Editable Canva version of this template (TransPerfect Canva account). */
  canvaUrl: string;
}

export const SJB_SOCIAL_TEMPLATES: readonly SjbSocialTemplate[] = [
  {
    id: "game-day",
    name: "Game day",
    blurb: "Badge up top, big headline, date and venue line under a gold rule.",
    fields: [
      { key: "headline", label: "Headline" },
      { key: "subline", label: "Subline" },
      { key: "detail", label: "Detail line" },
    ],
    defaults: {
      headline: "Game day in San Juan",
      subline: SJB_EVENT.matchupLabel,
      detail: `${SJB_EVENT.datesLabel} · ${SJB_EVENT.venue}`,
    },
    canvaUrl: "https://canva.link/kip1akqoebeqy50",
  },
  {
    id: "matchup",
    name: "Matchup",
    blurb: "The matchup either side of the badge — home team on the left.",
    fields: [
      { key: "teamA", label: "Side A" },
      { key: "teamB", label: "Side B" },
      { key: "detail", label: "Detail line" },
    ],
    defaults: {
      teamA: SJB_EVENT.home.name,
      teamB: SJB_EVENT.away.name,
      detail: `${SJB_EVENT.datesLabel} · ${SJB_EVENT.kickoffLabel}`,
    },
    canvaUrl: "https://canva.link/truvqclpdn2pyni",
  },
  {
    id: "countdown",
    name: "Countdown",
    blurb: "A big number counting down to kickoff.",
    fields: [
      { key: "number", label: "Number", placeholder: "30" },
      { key: "label", label: "Label" },
      { key: "detail", label: "Detail line" },
    ],
    defaults: {
      number: "30",
      label: "days to kickoff",
      detail: `${SJB_EVENT.datesLabel} · ${SJB_EVENT.venue}`,
    },
    canvaUrl: "https://canva.link/eggqu4l1kz0kw5v",
  },
  {
    id: "final-score",
    name: "Final score",
    blurb: "Two score blocks with the badge between them.",
    fields: [
      { key: "teamA", label: "Side A" },
      { key: "scoreA", label: "Score A", placeholder: "0" },
      { key: "teamB", label: "Side B" },
      { key: "scoreB", label: "Score B", placeholder: "0" },
      { key: "label", label: "Label" },
    ],
    defaults: { teamA: SJB_EVENT.home.name, scoreA: "0", teamB: SJB_EVENT.away.name, scoreB: "0", label: "Final" },
    canvaUrl: "https://canva.link/xofw710sxe4y9f0",
  },
  {
    id: "quote",
    name: "Quote",
    blurb: "A centred quote card on Bowl Navy with a gold mark.",
    fields: [
      { key: "quote", label: "Quote", multiline: true },
      { key: "attribution", label: "Attribution" },
    ],
    defaults: {
      quote: "College football arrives in San Juan.",
      attribution: SJB_EVENT.name,
    },
    canvaUrl: "https://canva.link/gebjn3yyh2s4sb4",
  },
  {
    id: "save-the-date",
    name: "Save the date",
    blurb: "Badge, the date set big, and the venue line.",
    fields: [
      { key: "headline", label: "Headline" },
      { key: "date", label: "Date" },
      { key: "detail", label: "Detail line" },
    ],
    defaults: {
      headline: "Save the date",
      date: SJB_EVENT.datesLabel,
      detail: `${SJB_EVENT.venue} · ${SJB_EVENT.city}`,
    },
    canvaUrl: "https://canva.link/i955sa4n8dz546l",
  },
] as const;

export const SJB_SOCIAL_TEMPLATES_BY_ID: Record<string, SjbSocialTemplate> = Object.fromEntries(
  SJB_SOCIAL_TEMPLATES.map((t) => [t.id, t]),
);

/** Brand grounds offered alongside the scene photographs. */
export interface SjbGround {
  id: string;
  label: string;
  kind: "navy" | "waves" | "gold-band" | "light" | "photo";
  /** Scene photo URL when the ground is a photograph. */
  photo?: string;
  /** Which logo variant reads correctly on this ground. */
  logoVariant: "color" | "dark";
}

export const SJB_BRAND_GROUNDS: readonly SjbGround[] = [
  { id: "navy", label: "Bowl Navy", kind: "navy", logoVariant: "dark" },
  { id: "waves", label: "Navy · Sky waves", kind: "waves", logoVariant: "dark" },
  { id: "gold-band", label: "Navy · Gold band", kind: "gold-band", logoVariant: "dark" },
  { id: "light", label: "White", kind: "light", logoVariant: "color" },
] as const;

export function sjbSocialTemplate(id: string | null | undefined): SjbSocialTemplate {
  return SJB_SOCIAL_TEMPLATES_BY_ID[id ?? ""] ?? SJB_SOCIAL_TEMPLATES[0];
}

export function sjbSocialFormat(id: string | null | undefined): SjbSocialFormat {
  return SJB_SOCIAL_FORMATS_BY_ID[id ?? ""] ?? SJB_SOCIAL_FORMATS[0];
}

/**
 * Canva design versions generated in the TransPerfect Canva account (folder
 * "San Juan Bowl — Social 2026"): four visual styles, each in all five
 * native sizes. Links open the editable Canva design.
 */
export const SJB_CANVA_FOLDER_URL = "https://www.canva.com/folder/FAHZ9iIZXxc";

export interface SjbCanvaStyleSet {
  id: string;
  name: string;
  blurb: string;
  /** Canva media id of the custom background artwork generated for this style. */
  artworkMediaId: string;
  designs: readonly { formatId: string; url: string }[];
}

export const SJB_CANVA_STYLE_SETS: readonly SjbCanvaStyleSet[] = [
  {
    id: "stadium-night",
    name: "Stadium Night",
    blurb: "Cinematic night stadium under golden floodlights, deep navy sky.",
    artworkMediaId: "MAHZ9r1WG20",
    designs: [
      { formatId: "square", url: "https://canva.link/xbnimmqoik1cidp" },
      { formatId: "portrait", url: "https://canva.link/pxgu1jl300vl06c" },
      { formatId: "story", url: "https://canva.link/modfmlg00r0xojw" },
      { formatId: "wide", url: "https://canva.link/w8jzzm70rsy3hvp" },
      { formatId: "link", url: "https://canva.link/27pqe8dwp0wouig" },
    ],
  },
  {
    id: "action-spotlight",
    name: "Action Spotlight",
    blurb: "Player silhouette mid-action, gold rim light on deep navy.",
    artworkMediaId: "MAHZ9sY1lMU",
    designs: [
      { formatId: "square", url: "https://canva.link/xniaekzpsmdmfhu" },
      { formatId: "portrait", url: "https://canva.link/cr5t0kav5butddw" },
      { formatId: "story", url: "https://canva.link/ihq01cy2qcpgkdh" },
      { formatId: "wide", url: "https://canva.link/uqw3rsio4ymc6zy" },
      { formatId: "link", url: "https://canva.link/bia5w3uybio69x9" },
    ],
  },
  {
    id: "bold-graphic",
    name: "Bold Graphic",
    blurb: "Flat vector football and Caribbean wave poster art.",
    artworkMediaId: "MAHZ9omWbug",
    designs: [
      { formatId: "square", url: "https://canva.link/udrc2kleswq6gbu" },
      { formatId: "portrait", url: "https://canva.link/uhlk9ttnqgf6qk2" },
      { formatId: "story", url: "https://canva.link/jmn8bd3tzy91wgl" },
      { formatId: "wide", url: "https://canva.link/ad4dj6b7hyckr0o" },
      { formatId: "link", url: "https://canva.link/q0k3r7tfwpz1z7m" },
    ],
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    blurb: "Warm golden-hour crowd, palms on the horizon, navy shadows.",
    artworkMediaId: "MAHZ9lonBvA",
    designs: [
      { formatId: "square", url: "https://canva.link/g256d45ju81ot85" },
      { formatId: "portrait", url: "https://canva.link/4rxxqz7guk4gc9a" },
      { formatId: "story", url: "https://canva.link/hz0shb2w6phhl02" },
      { formatId: "wide", url: "https://canva.link/pjm1y9msl5avnnw" },
      { formatId: "link", url: "https://canva.link/xxwzdkg05ntbsls" },
    ],
  },
] as const;
