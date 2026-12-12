import { SJB_SOCIAL_AREA_SECTIONS } from "./sjb-social-area";
import { isBowlComingSoonPath, SJB_COMING_SOON_AREAS } from "./sjb-coming-soon";
import { SJB_MAIN_STAGE_PATH, SJB_MAIN_STAGE_SECTIONS } from "./sjb-main-stage-area";
import { SJB_TAILGATE_AREA_TOOLS, SJB_TAILGATE_PATH, SJB_TAILGATE_SECTIONS } from "./sjb-tailgate-area";
// One registry of events, so every event — London, San Francisco and each one
// started from "Start a new event" — gets the same home page with the same tabs.
// Facts come only from NEXT_EVENT, SF_VENUE and the started event's own record;
// nothing here invents a room, date or venue.

import type { LinkOptions } from "@tanstack/react-router";
import { NEXT_EVENT } from "./next-event";
import { SF_READINESS, SF_VENUE } from "./next-sf-event";
import { SJB_EVENT } from "./san-juan-bowl";
import { HACKATHON_EVENT, LEGALWEEK_EVENT, NEXUS_EVENT } from "./supplied-event-kits";

export type EventTabId =
  | "checklist"
  | "brand"
  | "maps"
  | "schedule"
  | "agendas"
  | "signage"
  | "badges"
  | "kiosks"
  | "mart"
  | "knowledge";

export const EVENT_TAB_ORDER: readonly EventTabId[] = [
  "checklist",
  "brand",
  "maps",
  "schedule",
  "agendas",
  "signage",
  "badges",
  "kiosks",
  "mart",
  "knowledge",
];

export const EVENT_TAB_LABEL: Record<EventTabId | "overview", string> = {
  overview: "Overview",
  checklist: "Checklist",
  brand: "Brand guidelines",
  maps: "Maps",
  schedule: "Schedule",
  agendas: "Agendas",
  signage: "Signage",
  badges: "Badges & pillars",
  kiosks: "Kiosks",
  mart: "Mart & price list",
  knowledge: "Knowledge",
};

export type EventTool = { label: string; detail: string; link: LinkOptions };

export type EventTab = {
  id: EventTabId;
  /** Tools this tab opens, already set to the event. */
  tools: EventTool[];
  /** When nothing can be built yet: what it waits on, in plain words. */
  waitingOn?: string;
};

export type ReadyItem = {
  label: string;
  state: "ready" | "waiting";
  detail?: string;
  blockedOn?: string;
  link?: LinkOptions;
  source?: { label: string; url: string };
};

export type EventEntry = {
  id: string;
  kind: "flagship" | "edition" | "started";
  name: string;
  venue: string;
  city: string;
  dates: string;
  tabs: EventTab[];
  /** Fixed readiness for built-in events; started events use their checklist. */
  readiness?: ReadyItem[];
};

/** Hub ids that would clash with fixed /events pages. */
export const RESERVED_EVENT_IDS = new Set([
  "next",
  "new",
  "demo",
  "pillars",
  "presets",
  "production",
  "venues",
]);

const knowledge: EventTab = {
  id: "knowledge",
  tools: [
    {
      label: "Event knowledge",
      detail: "What past events taught us — sign sizes, placements, lessons and decisions.",
      link: { to: "/events/next/knowledge" },
    },
  ],
};

function londonEntry(): EventEntry {
  const tabs: EventTab[] = [
    {
      id: "checklist",
      tools: [
        {
          label: "Venue pack in force",
          detail: "The issued venue pack and every published signage revision.",
          link: { to: "/events/next/london/revise" },
        },
      ],
    },
    {
      id: "maps",
      tools: [
        {
          label: "QEII venue maps",
          detail: "Every floor, Find your way page, room colours, logos and all downloads.",
          link: { to: "/events/next/london/maps" },
        },
      ],
    },
    {
      id: "schedule",
      tools: [
        {
          label: "Room schedule",
          detail: "Each room's sessions by floor and day, linked to the map.",
          link: { to: "/events/next/london/schedule" },
        },
        {
          label: "Event booklet",
          detail: "The printed programme booklet.",
          link: { to: "/events/next/london/booklet" },
        },
      ],
    },
    {
      id: "agendas",
      tools: [
        {
          label: "Division agendas",
          detail: "Editable agenda boards, A4 to A1, every division.",
          link: { to: "/events/next/agendas" },
        },
      ],
    },
    {
      id: "signage",
      tools: [
        {
          label: "Scenic panel kit",
          detail: "Job 2281 — all 54 panels with trim, bleed and vector downloads.",
          link: { to: "/events/next/london" },
        },
        {
          label: "Signage template",
          detail: "The master signage template and faces.",
          link: { to: "/events/next/london/template" },
        },
        {
          label: "Publish a revision",
          detail: "Review changes and publish the next signage revision.",
          link: { to: "/events/next/london/revise" },
        },
      ],
    },
    {
      id: "badges",
      tools: [
        {
          label: "Name badges",
          detail: "Every division badge on the approved template.",
          link: { to: "/events/next/badges" },
        },
        {
          label: "Pillars",
          detail: "Welcome, registration, logo and directional pillars.",
          link: { to: "/events/next/pillars" },
        },
      ],
    },
    {
      id: "mart",
      tools: [
        {
          label: "NEXT Mart",
          detail: "Mart signage for each stop.",
          link: { to: "/events/next/mart" },
        },
        {
          label: "Price list sheet",
          detail: "A4 price list with editable prices and currency.",
          link: { to: "/events/next/mart/price-list" },
        },
      ],
    },
    knowledge,
  ];
  return {
    id: "london",
    kind: "flagship",
    name: `${NEXT_EVENT.name} — London`,
    venue: NEXT_EVENT.venue,
    city: NEXT_EVENT.city,
    dates: NEXT_EVENT.datesLabel,
    tabs,
    readiness: tabs.flatMap((t) =>
      t.id === "knowledge" ? [] : [{ label: t.tools[0].label, state: "ready" as const, link: t.tools[0].link }],
    ),
  };
}

function sfEntry(): EventEntry {
  const tool = (id: string): EventTool[] => {
    const r = SF_READINESS.find((x) => x.id === id);
    if (!r || r.state !== "ready" || !r.to) return [];
    return [
      {
        label: r.label,
        detail: r.detail,
        link: { to: r.to, search: r.search } as LinkOptions,
      },
    ];
  };
  const waiting = (id: string) => SF_READINESS.find((x) => x.id === id)?.blockedOn;
  return {
    id: "san-francisco",
    kind: "edition",
    name: SF_VENUE.name,
    venue: SF_VENUE.venue,
    city: SF_VENUE.city,
    dates: SF_VENUE.datesLabel,
    tabs: [
      { id: "maps", tools: [], waitingOn: waiting("floorplan") },
      { id: "schedule", tools: [], waitingOn: "the issued programme with rooms and times" },
      { id: "agendas", tools: tool("agenda") },
      { id: "signage", tools: tool("schedule"), waitingOn: waiting("survey") },
      { id: "badges", tools: [...tool("badges"), ...tool("pillars")] },
      { id: "kiosks", tools: tool("kiosks") },
      knowledge,
    ],
    readiness: SF_READINESS.map((r) => ({
      label: r.label,
      state: r.state,
      detail: r.detail,
      blockedOn: r.blockedOn,
      link: r.to ? ({ to: r.to, search: r.search } as LinkOptions) : undefined,
    })),
  };
}

export type StartedEventRow = {
  event_id: string;
  name: string;
  city: string | null;
  venue: string | null;
  dates_label: string | null;
};

export function startedEntry(row: StartedEventRow): EventEntry {
  const id = row.event_id;
  return {
    id,
    kind: "started",
    name: row.name,
    venue: row.venue ?? "",
    city: row.city ?? "",
    dates: row.dates_label ?? "",
    tabs: [
      {
        id: "checklist",
        tools: [
          {
            label: "Venue checklist and research",
            detail: "What the venue and organisers still need to send, and what the web search found.",
            link: { to: "/events/next/intake/$eventId", params: { eventId: id } },
          },
        ],
      },
      {
        id: "maps",
        tools: [
          {
            label: "Venue maps",
            detail: "Load each floor's plan as SVG, colour rooms and download.",
            link: { to: "/events/next/maps/$eventId", params: { eventId: id } },
          },
        ],
      },
      { id: "schedule", tools: [], waitingOn: "the issued programme with rooms and times" },
      {
        id: "agendas",
        tools: [
          {
            label: "Division agendas",
            detail: "Default boards; every session prints TO BE CONFIRMED until the programme is issued.",
            link: { to: "/events/next/agendas" },
          },
        ],
      },
      {
        id: "signage",
        tools: [
          {
            label: "Sign schedule",
            detail: "Build a starting sign list from a few venue numbers; sizes are carried, not measured.",
            link: { to: "/events/next/city" },
          },
        ],
      },
      {
        id: "badges",
        tools: [
          { label: "Name badges", detail: "The approved badge family.", link: { to: "/events/next/badges" } },
          { label: "Pillars", detail: "The approved pillar faces.", link: { to: "/events/next/pillars" } },
        ],
      },
      knowledge,
    ],
  };
}

function sanJuanBowlEntry(): EventEntry {
  return {
    id: SJB_EVENT.id,
    kind: "edition",
    name: SJB_EVENT.name,
    venue: SJB_EVENT.venue,
    city: SJB_EVENT.city,
    dates: SJB_EVENT.datesLabel,
    tabs: [
      {
        id: "brand",
        tools: [
          { label: "Complete Bowl brand kit", detail: "All established logo variants, single colours, small-size mark, lockups, palms, colour balance, readable pairings, Geist typography, clear space, minimum sizes and production guidance. Includes brand guide v1.0 and master logo ZIP.", link: { to: "/events/san-juan-bowl/brand-kit" } },
          { label: "Full brand guide", detail: "Logo selection, colours, typography, usage restrictions and logo don’ts.", link: { to: "/events/san-juan-bowl/brand-kit/guide" } },
          { label: "Single-colour logos", detail: "Supplied navy, black and white variants; arched lettering is limited use, approval only and not an official Bowl logo.", link: { to: "/events/san-juan-bowl/brand-kit/single-colour" } },
          { label: "Public brand kit & share link", detail: "The same established guidelines and downloads, without sign-in or the Element menu.", link: { to: "/share/san-juan-bowl" } },
          { label: "Email banners", detail: "Twelve banners live in Canva, with English and Spanish artwork, 800 × 350, and PNG downloads.", link: { to: "/events/san-juan-bowl/email-banners" } },
        ],
      },
      {
        id: "checklist",
        tools: [
          {
            label: "Brand kit",
            detail: "The supplied logo variants, event palette, typography and usage rules, with downloads.",
            link: { to: "/events/san-juan-bowl/brand-kit" },
          },
          {
            label: "Lanyards",
            detail: "3/4 inch lanyards in five colourways with Pantone material and imprint colours.",
            link: { to: "/events/san-juan-bowl/badges", hash: "bowl-lanyards" },
          },
          {
            label: "Stadium 3D view",
            detail: "Hiram Bithorn Stadium, San Juan — the interactive BoothHUB stadium and field.",
            link: { to: "/events/san-juan-bowl/stadium" },
          },
        ],
      },
      {
        id: "maps",
        tools: [],
        waitingOn: "the venue's floor plans",
      },
      { id: "schedule", tools: [], waitingOn: "the issued programme with rooms and times" },
      {
        id: "signage",
        tools: [
          {
            label: "Digital billboards",
            detail: "Roadside billboards in English and Spanish (840 × 400, 1,728 × 512): editable Canva files, downloads and in-scene examples.",
            link: { to: "/events/san-juan-bowl/billboards" },
          },
          {
            label: "Billboard share link",
            detail: "The same billboard examples, no sign-in needed — send to the team.",
            link: { to: "/share/san-juan-bowl/billboards" },
          },
        ],
        waitingOn: "the venue's sign list and site survey",
      },
      {
        id: "badges",
        tools: [{ label: "Badges & credentials", detail: "Working final badge, eleven credential designs and terms, with downloads and live Canva links.", link: { to: "/events/san-juan-bowl/badges" } }],
        waitingOn: "Bowl-specific pillars",
      },
      { id: "knowledge", tools: [], waitingOn: "Bowl-specific event knowledge" },
    ],
    readiness: [
      {
        label: "Logo and brand kit",
        state: "ready",
        detail: "Complete established brand guidelines, supplied colour/white-outline and single-colour logos, small-size mark, lockups, typography, production guidance, brand guide v1.0 PDF and master logo ZIP.",
        link: { to: "/events/san-juan-bowl/brand-kit" },
      },
      {
        label: "Venue and dates",
        state: "ready",
        detail: `${SJB_EVENT.datesLabel} · ${SJB_EVENT.venue} · ${SJB_EVENT.city}. Kickoff: ${SJB_EVENT.kickoffLabel} · ${SJB_EVENT.localKickoffLabel}. ${SJB_EVENT.matchupLabel}.`,
        source: { label: "Official San Juan Bowl website", url: SJB_EVENT.websiteUrl },
      },
      { label: "Floor plans", state: "waiting", blockedOn: "the venue's vector plans" },
      { label: "Sign list", state: "waiting", blockedOn: "the site survey" },
    ],
  };
}

function nexusEntry(): EventEntry {
  return {
    id: NEXUS_EVENT.id,
    kind: "edition",
    name: NEXUS_EVENT.name,
    venue: NEXUS_EVENT.venue,
    city: NEXUS_EVENT.city,
    dates: NEXUS_EVENT.datesLabel,
    tabs: [
      {
        id: "checklist",
        tools: [
          { label: "NeXus brand kit", detail: "Supplied logos, colours, event map, signage, badges, lanyards and screens.", link: { to: "/events/kits/$kitId", params: { kitId: "nexus" } } },
        ],
      },
      {
        id: "maps",
        tools: [{ label: "Venue maps", detail: "Load each floor's plan as SVG, colour rooms and download.", link: { to: "/events/next/maps/$eventId", params: { eventId: NEXUS_EVENT.id } } }],
        waitingOn: "the hotel's vector floor plans",
      },
      knowledge,
    ],
    readiness: [
      { label: "NeXus logo and brand kit", state: "ready", link: { to: "/events/kits/$kitId", params: { kitId: "nexus" } } },
      { label: "Signage, badges and lanyards", state: "ready", detail: "Supplied finished files.", link: { to: "/events/kits/$kitId", params: { kitId: "nexus" } } },
      { label: "Dates", state: "waiting", blockedOn: "the organisers" },
    ],
  };
}

function hackathonEntry(): EventEntry {
  return {
    id: HACKATHON_EVENT.id,
    kind: "edition",
    name: HACKATHON_EVENT.name,
    venue: HACKATHON_EVENT.venue,
    city: HACKATHON_EVENT.city,
    dates: HACKATHON_EVENT.datesLabel,
    tabs: [
      {
        id: "checklist",
        tools: [
          { label: "Hackathon brand kit", detail: "Supplied logos, brand guide and finished pieces.", link: { to: "/events/kits/$kitId", params: { kitId: "hackathon" } } },
        ],
      },
      knowledge,
    ],
    readiness: [
      { label: "Hackathon logo and brand kit", state: "ready", link: { to: "/events/kits/$kitId", params: { kitId: "hackathon" } } },
      { label: "Venue", state: "waiting", blockedOn: "the organisers" },
      { label: "Dates", state: "waiting", blockedOn: "the organisers" },
    ],
  };
}

/** Legalweek 2026: venue and dates as printed on the supplied pillar signs and social posts. */
function legalweekEntry(): EventEntry {
  return {
    id: LEGALWEEK_EVENT.id,
    kind: "edition",
    name: LEGALWEEK_EVENT.name,
    venue: LEGALWEEK_EVENT.venue,
    city: LEGALWEEK_EVENT.city,
    dates: LEGALWEEK_EVENT.datesLabel,
    tabs: [
      {
        id: "checklist",
        tools: [
          { label: "Legalweek 2026 kit", detail: "Supplied pillar signs, charging lockers, social, email and screen pieces.", link: { to: "/events/kits/$kitId", params: { kitId: "legalweek" } } },
        ],
      },
      knowledge,
    ],
    readiness: [
      { label: "Supplied event pieces", state: "ready", link: { to: "/events/kits/$kitId", params: { kitId: "legalweek" } } },
      { label: "Fabric walls", state: "waiting", blockedOn: "a smaller Dropbox link (the folder is too large to download)" },
    ],
  };
}

export const BUILT_IN_EVENTS: readonly EventEntry[] = [londonEntry(), sfEntry(), sanJuanBowlEntry(), nexusEntry(), hackathonEntry(), legalweekEntry()];

export function builtInEvent(id: string): EventEntry | undefined {
  return BUILT_IN_EVENTS.find((e) => e.id === id);
}

/** Share of readiness items that are ready. */
export function readinessProgress(items: readonly ReadyItem[]): { ready: number; total: number } {
  return { ready: items.filter((i) => i.state === "ready").length, total: items.length };
}

/** San Juan Bowl event home: every area grouped by what people come to do. */
export type EventAreaGroup = { id: string; title: string; summary: string; comingSoon?: boolean; tools: (EventTool & { signedInOnly?: boolean })[] };
export const SJB_EVENT_AREAS: EventAreaGroup[] = [
  {
    id: "teams", title: "Teams", summary: "Kickoff times, game-day information, team colours and artwork.",
    tools: [
      { label: "South Alabama", detail: "Jaguars kickoff times, game-day information, uniforms and team artwork.", link: { to: "/events/san-juan-bowl/teams/south-alabama" } },
      { label: "Fresno State", detail: "Bulldogs kickoff times, game-day information, uniforms and team artwork.", link: { to: "/events/san-juan-bowl/teams/fresno-state" } },
    ],
  },
  {
    id: "brand",
    title: "Brand & logos",
    summary: "Logos, colours, type and the rules for using them.",
    tools: [
      { label: "Brand kit", detail: "Every logo, colour and download in one place.", link: { to: "/events/san-juan-bowl/brand-kit" } },
      { label: "Brand guide", detail: "How to use the logo, colours and type.", link: { to: "/events/san-juan-bowl/brand-kit/guide" } },
      { label: "Single-colour logos", detail: "Navy, black and white versions.", link: { to: "/events/san-juan-bowl/brand-kit/single-colour" } },
      // Lettering spec is withheld (SJB_LETTERING_SPEC_VISIBLE); re-add its entry when it is re-enabled.
      { label: "Designer live files", detail: "Layered PSD, Illustrator, SVG and live Canva sources for authorised designers.", signedInOnly: true, link: { to: "/events/san-juan-bowl/brand-kit", hash: "bowl-designer-live-files" } },
      { label: "Master assets", detail: "Artwork gallery of every extracted piece — Illustrator vectors and social imagery — with individual, collection and selected-file ZIP downloads.", link: { to: "/events/san-juan-bowl/assets" } },
    ],
  },
  {
    id: "tailgate", title: "Tailgate", summary: "Stage, entrances, barriers, signs, artist materials and designer live files.",
    tools: SJB_TAILGATE_AREA_TOOLS.map(([label, hash]) => ({ label, detail: SJB_TAILGATE_SECTIONS.find(section => section.id === hash)?.sentence ?? "", link: { to: SJB_TAILGATE_PATH, hash } })),
  },
  {
    id: "main-stage", title: "Main stage", summary: "Stage master, pennants, saved screen loops and outstanding delivery requirements.",
    tools: SJB_MAIN_STAGE_SECTIONS.map(section => ({ label: section.title, detail: section.sentence, link: { to: SJB_MAIN_STAGE_PATH, hash: section.id } })),
  },
  {
    id: "creator-zone", title: "Creator Zone", summary: "Social media influencer area concepts: walls, backdrops and editable test kits — not approved production artwork.",
    tools: [
      { label: "Creator Zone · Influencer concepts page", detail: "Designer baseline, interactive walls and open requirements.", link: { to: "/events/san-juan-bowl/creator-zone", hash: "creator-zone" } },
      { label: "Creator Zone · Wall & backdrop demos", detail: "Eleven saved demo references with previews and Canva sources.", link: { to: "/events/san-juan-bowl/creator-zone", hash: "creator-zone-demos" } },
      { label: "Creator Zone · Editable test kits", detail: "Twelve supplied Football / Fun test comps with AI and SVG source packs.", link: { to: "/events/san-juan-bowl/creator-zone", hash: "creator-zone-kits" } },
      { label: "Creator Zone · Live files", detail: "Existing designer locations and Canva concept links.", link: { to: "/events/san-juan-bowl/creator-zone", hash: "live-files" } },
      { label: "Creator Zone · Open items", detail: "Unresolved requirements from the production register.", link: { to: "/events/san-juan-bowl/creator-zone", hash: "open-items" } },
    ],
  },
  {
    id: "marketing",
    title: "Social artwork",
    summary: "Campaign pictures, multi-size ad sets and email artwork.",
    tools: [
      { label: "Multi-size ad sets", detail: "One campaign in matching post, story, billboard and ticket sizes, with language choices and downloads.", link: { to: "/events/san-juan-bowl/social-sets" } },
      ...SJB_SOCIAL_AREA_SECTIONS.filter(section => section.id !== "archive").map(section => ({ label: section.title, detail: section.sentence, link: { to: "/events/san-juan-bowl/social" as const, hash: section.id } })),
      { label: "Email banners", detail: "Twelve banners in Canva, with English and Spanish artwork and PNG downloads.", link: { to: "/events/san-juan-bowl/email-banners" } },
      { label: "Tagline treatments", detail: "Designer direction and pending artwork preview.", link: { to: "/events/san-juan-bowl/production", hash: "tagline" } },
    ],
  },
  {
    id: "app", title: "App", summary: "Cover photo and splash screen backgrounds for the app team.",
    tools: [
      { label: "Cover photo", detail: "800 × 512 px · PNG review and Canva source status.", link: { to: "/events/san-juan-bowl/app", hash: "cover-photo" } },
      { label: "Splash screen", detail: "430 × 932 px · JPG or PNG smaller than 750 KB.", link: { to: "/events/san-juan-bowl/app", hash: "splash-screen" } },
    ],
  },
  {
    id: "sponsors", title: "Sponsors", summary: "Sponsor logos and downloads.",
    tools: [
      { label: "Step and repeat backdrops", detail: "Option B grid 8 × 8 ft grounds — white, light blue, yellow, navy — with live Canva files, print PDFs and vector sources.", link: { to: "/events/san-juan-bowl/sponsors", hash: "step-and-repeat" } },
      { label: "Ticketera", detail: "Colour, black and white SVG plus supplied PNG.", link: { to: "/events/san-juan-bowl/sponsors", hash: "ticketera" } },
      { label: "Share.com", detail: "Navy, cream and outline SVGs, PNG and the full logo package.", link: { to: "/events/san-juan-bowl/sponsors", hash: "share-com" } },
      { label: "shop.", detail: "Named sponsor · logo files still to be supplied.", link: { to: "/events/san-juan-bowl/sponsors", hash: "shop" } },
    ],
  },
  {
    id: "print", title: "Print materials", summary: "Posters, flyers, tabletop pieces and napkins.",
    tools: [
      { label: "All print materials", detail: "Saved artwork previews and source files; not press-ready masters.", link: { to: "/events/san-juan-bowl/production", hash: "print-materials" } },
      { label: "Team tri-fold · Rosters & stats", detail: "Released: live Canva file, both team sheets, PDF and editable PowerPoint.", link: { to: "/events/san-juan-bowl/production", hash: "team-trifold" } },
      { label: "Player card templates", detail: "Live Canva templates for both teams in feed, square and Story sizes.", link: { to: "/events/san-juan-bowl/production", hash: "player-card-templates" } },
      { label: "Posters", detail: "18 × 24 in artwork and Canva sources.", link: { to: "/events/san-juan-bowl/production", hash: "print-DAHbYLnqkFo" } },
      { label: "Flyers", detail: "5 × 7 in artwork and Canva sources.", link: { to: "/events/san-juan-bowl/production", hash: "print-DAHcsOLENOk" } },
      { label: "Tabletop pieces", detail: "4 × 6 in artwork and Canva sources.", link: { to: "/events/san-juan-bowl/production", hash: "print-DAHctm9EcLg" } },
      { label: "Napkins", detail: "Colour and one-colour artwork.", link: { to: "/events/san-juan-bowl/production", hash: "print-DAHcl41dccs" } },
      { label: "Gift certificates", detail: "Bar giveaway certificates: 1 item, $50 and $25, English and Spanish.", link: { to: "/events/san-juan-bowl/production", hash: "gift-certificate-files" } },
      { label: "Merch Mart price sheet", detail: "Merch Mercado price lists, 30 item price tags, live Canva file and bilingual price table.", link: { to: "/events/san-juan-bowl/tshirts", hash: "merch-mart" } },
    ],
  },
  {
    id: "signage", title: "Signage & screens", summary: "Billboards, event signs, hotel elevators, flags and bus windows.",
    tools: [
      { label: "Digital billboards", detail: "English and Spanish artwork, downloads and examples.", link: { to: "/events/san-juan-bowl/billboards" } },
      { label: "Event signs & registration tables", detail: "Current supplied wayfinding and table-wrap files.", link: { to: "/events/san-juan-bowl/production", hash: "event-signs" } },
      { label: "Sonesta hotel elevators", detail: "Three measured panels, guided live files and two-door Illustrator-compatible ZIP.", link: { to: "/events/san-juan-bowl/production", hash: "hotel-elevators" } },
      { label: "Sonesta hotel large screen", detail: "3840 × 864 still artwork and editable SVG · Design review.", link: { to: "/events/san-juan-bowl/sonesta-screen" } },
      { label: "Step and repeat backdrops", detail: "8 × 8 ft photo walls in white, light blue, yellow and navy · Option B grid, live Canva files, print PDFs and vector sources.", link: { to: "/events/san-juan-bowl/sponsors", hash: "step-and-repeat" } },
      { label: "Feather flags", detail: "Three updated designs with previews, original PDFs and Illustrator source; vendor specifications pending.", link: { to: "/events/san-juan-bowl/production", hash: "feather-flags" } },
      { label: "Bus window wraps", detail: "This year’s three bus-pair layouts, full-size panel package and printer release checks.", link: { to: "/events/san-juan-bowl/production", hash: "bus-wraps" } },
    ],
  },
  {
    id: "event-materials", title: "Event materials", summary: "Access passes, lanyards, apparel and performance materials.",
    tools: [
      { label: "Attendee badges", detail: "Working final badge and downloads.", link: { to: "/events/san-juan-bowl/badges", hash: "badge-live" } },
      { label: "Credentials", detail: "Eleven credential designs and the supplied terms sheet.", link: { to: "/events/san-juan-bowl/badges", hash: "bowl-credentials" } },
      { label: "Lanyards", detail: "Supplied vector template and five colourways.", link: { to: "/events/san-juan-bowl/badges", hash: "bowl-lanyards" } },
      { label: "T-shirts", detail: "Approved matchup shirt artwork and original Illustrator download.", link: { to: "/events/san-juan-bowl/tshirts" } },
      { label: "Merch Mart price sheet", detail: "Merch Mercado price lists, 30 item price tags, live Canva file and bilingual price table.", link: { to: "/events/san-juan-bowl/tshirts", hash: "merch-mart" } },
      { label: "Flag football jerseys", detail: "Sublimated proof direction and open logo confirmation.", link: { to: "/events/san-juan-bowl/production", hash: "flag-football-jerseys" } },
      { label: "Myke Towers · Halftime performance", detail: "Halftime design assets, live Canva files and examples in six sizes.", link: { to: "/events/san-juan-bowl/production", hash: "myke-towers" } },
    ],
  },
  {
    id: "creator-references", title: "References", summary: "Separate future bus-wrap studies — not approved production artwork.",
    tools: [
      { label: "Next-year references · Bus wraps", detail: "Four future studies, separate from this year’s bus-window artwork.", link: { to: "/events/san-juan-bowl/production", hash: "bus-wrap-references" } },
    ],
  },
  {
    id: "venue",
    title: "Stadium & game day",
    summary: "The venue, the fan rules and what's still to come.",
    tools: [
      { label: "Stadium & game day", detail: "Existing maps, field artwork, timelines and archived concepts.", link: { to: "/events/san-juan-bowl/stadium" } },
      { label: "Stadium policies", detail: "Prohibited items, bag and smoking rules — English and Spanish.", link: { to: "/events/san-juan-bowl/stadium-policies" } },
    ],
  },
  {
    id: "production",
    title: "Production register",
    summary: "Designer baselines, expression tiers and open production items.",
    tools: [
      { label: "All production workstreams", detail: "Internal live files, previews and open items grouped by material.", link: { to: "/events/san-juan-bowl/production" } },
      { label: "Core identity work", detail: "Exploratory Bowl icon direction; preview to follow.", link: { to: "/events/san-juan-bowl/production", hash: "bowl-icon" } },
    ],
  },
  {
    id: "share",
    title: "Share with others",
    summary: "Links that open without signing in.",
    tools: [
      { label: "Public brand kit", detail: "Brand kit for partners and vendors.", link: { to: "/share/san-juan-bowl" } },
      { label: "Designer source downloads", detail: "Curated layered and original files for outside designers; Canva edit links stay private.", link: { to: "/share/san-juan-bowl", hash: "bowl-designer-live-files" } },
      { label: "Public social posts", detail: "Social posts anyone can download.", link: { to: "/share/san-juan-bowl/social" } },
      { label: "Public app backgrounds", detail: "Cover photo and splash screen review downloads for the app team.", link: { to: "/share/san-juan-bowl/app" } },
      { label: "Public billboards", detail: "Billboard examples for the team.", link: { to: "/share/san-juan-bowl/billboards" } },
      { label: "Public master assets", detail: "Artwork gallery anyone can browse and download — individual files, whole collections or a selected-files ZIP.", link: { to: "/share/san-juan-bowl/assets" } },
    ],
  },
];

/** Both Bowl menus use the same visibility rules; public visitors never see internal register destinations. */
export function sjbEventAreas(signedIn: boolean): EventAreaGroup[] {
  return SJB_EVENT_AREAS.map((area) => {
    const comingSoon = SJB_COMING_SOON_AREAS.some(id => id === area.id);
    return { ...area, comingSoon,
      summary: comingSoon ? "Coming soon · Not open to the public." : area.summary,
      tools: area.tools.filter(tool => signedIn || (!comingSoon && !tool.signedInOnly && !isBowlComingSoonPath(tool.link.to))),
    };
  }).filter((area) => area.comingSoon || area.tools.length > 0);
}
