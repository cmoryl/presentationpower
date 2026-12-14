// Production recipes for the stadium bowl game playbook.
//
// `measured` is this year's record, taken from the build's change history:
// days before game day for the first and last change, how many separate days
// the piece was worked on, how many changes were made and how many of those
// were corrections. It is build-side activity only — designer hours and
// printer turnaround were not recorded. `aiRole` is a judgement from that
// record, not a controlled trial. Everything derived from these numbers
// (start and lock days) is a planning proposal and is labelled as such.
//
// Offsets are relative to game day so no event's date is repeated here.

export type AiRole = "ai-builds" | "ai-drafts" | "designer-leads";

export const AI_ROLE_LABEL: Record<AiRole, string> = {
  "ai-builds": "AI builds, a person checks",
  "ai-drafts": "AI drafts, designer finishes",
  "designer-leads": "Designer leads, AI packages and checks",
};

export type RecipeOutput = "print" | "digital" | "live";

/** Days before game day by which each kind of output must be locked. Proposal. */
export const LOCK_DAYS_BEFORE: Record<RecipeOutput, number> = {
  // Printer turnaround was not recorded this year: confirm with each vendor.
  print: 14,
  digital: 7,
  // Templates for results posted on the day; only the result is filled in live.
  live: 3,
};

export type ProductionRecipe = {
  id: string;
  piece: string;
  output: RecipeOutput;
  aiRole: AiRole;
  /** Why that role, from this year's record. */
  aiNote: string;
  /** What must be in hand before the first round. */
  collect: string[];
  /** The layout recipe, in order. */
  steps: string[];
  /** Checks before release. */
  checks: string[];
  measured: {
    firstChangeDaysBefore: number;
    lastChangeDaysBefore: number;
    activeDays: number;
    changes: number;
    corrections: number;
  };
};

export const PRODUCTION_BENCHMARK_SOURCE = {
  measuredOn: "2026-12-14",
  basis: "Build change history, about two months of work across 31 working days",
  notMeasured: [
    "Designer hours in Illustrator and Canva",
    "Printer turnaround and proof rounds",
    "A side-by-side trial of AI-built layouts against designer-built ones",
  ],
} as const;

export const STADIUM_PRODUCTION_RECIPES: ProductionRecipe[] = [
  {
    id: "logo-brand-guide",
    piece: "Logo set, brand guide and brand kit",
    output: "digital",
    aiRole: "designer-leads",
    aiNote:
      "Logo masters are supplied artwork and are never redrawn; AI builds the guide pages, downloads and usage examples around them.",
    collect: ["Logo masters in every colourway", "Colour values", "Clear-space and minimum-size rules", "Who signs off"],
    steps: [
      "Register the supplied masters unchanged",
      "Build clear-space, minimum-size and one-colour rules",
      "Add Do and Don't examples and application examples",
      "Publish downloads and the brand-kit PDF",
    ],
    checks: ["Compare every logo pixel-for-pixel with its source", "Dark-ground versions use the approved outline master"],
    measured: { firstChangeDaysBefore: 56, lastChangeDaysBefore: 3, activeDays: 17, changes: 67, corrections: 6 },
  },
  {
    id: "social-looks-calendar",
    piece: "Social looks, frames and calendar",
    output: "digital",
    aiRole: "ai-drafts",
    aiNote:
      "AI produced directions and size sets quickly, but the look was settled by the designer's live file; sizes and languages are then produced from it.",
    collect: ["The designer's current live file", "Display font and locked accent colours", "Languages", "Website address and event line"],
    steps: [
      "Show three or four directions; the designer picks or mixes",
      "Build one page per piece with live text",
      "Produce every size and language from the approved look",
      "Strip export information and list with captions",
    ],
    checks: ["Location and date on every piece", "Website address visible in every size", "Second language reviewed by a native speaker"],
    measured: { firstChangeDaysBefore: 36, lastChangeDaysBefore: 3, activeDays: 8, changes: 27, corrections: 1 },
  },
  {
    id: "team-pages-player-cards",
    piece: "Team pages, matchup sets and player cards",
    output: "digital",
    aiRole: "ai-builds",
    aiNote:
      "Once a card template is approved, names, numbers and stats are filled from the roster for every player and size; the corrections this year were facts and marks, not layout.",
    collect: ["Confirmed rosters and stats", "Team logos with approval status", "Team colours and the home-side rule", "Approved photo source per team"],
    steps: [
      "Approve one card and one matchup template",
      "Fill every player and size from the roster",
      "Build each team page from the same set",
      "Mark anything unapproved as not for release",
    ],
    checks: ["Every name, number and stat against the supplied roster", "Home team on the agreed side", "Photo and logo permissions recorded"],
    measured: { firstChangeDaysBefore: 56, lastChangeDaysBefore: 2, activeDays: 8, changes: 41, corrections: 6 },
  },
  {
    id: "billboards",
    piece: "Digital billboards and ad sizes",
    output: "digital",
    aiRole: "ai-drafts",
    aiNote: "The key picture came from the designer's file; AI adapts it to each screen size and keeps the listing in step.",
    collect: ["Screen sizes and file rules from each media owner", "The approved key picture", "Languages"],
    steps: ["Agree the selected designs", "Adapt to each screen size without stats panels", "Show each in a scene for approval", "Strip export information and publish"],
    checks: ["Exact pixel size per screen", "Logo clear of other marks", "No team stats on billboard sizes"],
    measured: { firstChangeDaysBefore: 41, lastChangeDaysBefore: 4, activeDays: 13, changes: 28, corrections: 2 },
  },
  {
    id: "tailgate-print",
    piece: "Tailgate stage and entry-area print",
    output: "print",
    aiRole: "designer-leads",
    aiNote:
      "Final files came from the designer's Illustrator file, whose baseline changed several times; AI recorded dimensions, built working templates, packaged the files and ran the print checks.",
    collect: ["Structure size and print area for every piece", "Bleed, marks and colour space from the vendor", "Quantities", "The designer's current live file"],
    steps: [
      "Record supplied dimensions in one reference",
      "Build working templates at exact trim with bleed",
      "Designer finishes in the live file",
      "Package one folder per piece with proof, cut list and print specs",
    ],
    checks: ["Trim is the exact spec and shape", "Bleed filled with real art, even on all sides", "Alignment measured from the printed ink", "Low-resolution pictures flagged"],
    measured: { firstChangeDaysBefore: 33, lastChangeDaysBefore: 3, activeDays: 8, changes: 54, corrections: 2 },
  },
  {
    id: "signage-flags-vehicles",
    piece: "Signage, flags, vehicle windows and containers",
    output: "print",
    aiRole: "ai-drafts",
    aiNote:
      "The most changes and the most corrections of any group: AI rounds drifted from the designer's style and had to be pulled back, so start from the designer's pieces and keep rounds short.",
    collect: ["Vendor spec for each piece", "The designer's vector pieces", "Which pieces need realistic pictures", "Venue measurements"],
    steps: [
      "Reuse the designer's vector pieces; no new motifs",
      "Three or four directions per piece, then refine the chosen one",
      "Build at exact trim with the vendor's bleed",
      "Show in a clean, new-looking scene for approval",
    ],
    checks: ["Flat vector style, symmetric about the centre line", "Blues only from the logo", "No dates or first-ever wording on container wraps", "Preview never presented as a print file"],
    measured: { firstChangeDaysBefore: 36, lastChangeDaysBefore: 2, activeDays: 16, changes: 80, corrections: 7 },
  },
  {
    id: "credentials",
    piece: "Credentials and badges",
    output: "print",
    aiRole: "ai-drafts",
    aiNote: "Layouts and access zones were built here and stay private; the last change was six days out, earlier than most print.",
    collect: ["Access zones and who gets which", "Size, bleed and die line from the vendor", "Back-of-badge wording", "Quantities per zone"],
    steps: ["Agree zones and colours", "Build fronts and the shared back", "Keep examples marked void", "Package for the vendor"],
    checks: ["Zone letters and colours against the access list", "Die line and bleed to spec", "Never shown publicly"],
    measured: { firstChangeDaysBefore: 56, lastChangeDaysBefore: 6, activeDays: 11, changes: 30, corrections: 3 },
  },
  {
    id: "merch-signs",
    piece: "Merchandise price lists and tags",
    output: "print",
    aiRole: "ai-drafts",
    aiNote:
      "Short to build, but prices changed up to two days before the game and the lists and tags disagreed; one price table should feed both.",
    collect: ["One agreed price table", "Product names and photos", "Sign and tag sizes"],
    steps: ["Enter prices once", "Build lists and tags from that table", "Change every sign together when a price moves"],
    checks: ["Every tag matches its list", "Old lists withdrawn"],
    measured: { firstChangeDaysBefore: 33, lastChangeDaysBefore: 2, activeDays: 5, changes: 12, corrections: 3 },
  },
  {
    id: "shirts",
    piece: "Shirts and wearables",
    output: "print",
    aiRole: "designer-leads",
    aiNote: "The final shirt was supplied by the designer; AI comps helped compare ideas but were not the printed art.",
    collect: ["Garment colours and print method", "Print area", "Team marks approval"],
    steps: ["Compare a few ideas on realistic garments", "Designer finishes the chosen art", "Record the supplied final"],
    checks: ["Team marks blend into the design", "Comps stay private until a final is supplied"],
    measured: { firstChangeDaysBefore: 34, lastChangeDaysBefore: 3, activeDays: 8, changes: 37, corrections: 3 },
  },
  {
    id: "screens",
    piece: "On-field and hotel screens",
    output: "digital",
    aiRole: "ai-builds",
    aiNote: "Sizes and file rules come from the venue; no corrections were needed once those were in hand.",
    collect: ["Pixel size, file type and length for each screen", "Who loads the files"],
    steps: ["Record each screen's rules", "Adapt approved artwork to each size", "Deliver in the venue's file type"],
    checks: ["Exact pixels and file type", "Stadium and hotel screens kept separate"],
    measured: { firstChangeDaysBefore: 56, lastChangeDaysBefore: 2, activeDays: 12, changes: 24, corrections: 0 },
  },
  {
    id: "handouts",
    piece: "Roster tri-fold and print handouts",
    output: "print",
    aiRole: "ai-builds",
    aiNote: "Built from rosters and stats in three working days with no corrections — the clearest case of AI layout working end to end.",
    collect: ["Confirmed rosters and stats", "Fold size and bleed from the printer"],
    steps: ["Lay out panels from the roster", "Check fold lines and panel order", "Release with print specs"],
    checks: ["Every name and number against the roster", "Panels in the right order when folded"],
    measured: { firstChangeDaysBefore: 8, lastChangeDaysBefore: 4, activeDays: 3, changes: 6, corrections: 0 },
  },
  {
    id: "second-language",
    piece: "Second-language version",
    output: "digital",
    aiRole: "ai-builds",
    aiNote: "AI translated and checked every page in seven working days, but it started eleven days out; it still needs a native review.",
    collect: ["Which pages and artwork need the language", "Supplied slogans that must not change", "A native reviewer"],
    steps: ["Translate wording", "Lead with artwork in the chosen language", "Check every page on desktop and phone", "Native review"],
    checks: ["Names, numbers and sizes unchanged", "No English left on translated pages"],
    measured: { firstChangeDaysBefore: 11, lastChangeDaysBefore: 3, activeDays: 7, changes: 22, corrections: 0 },
  },
  {
    id: "after-game",
    piece: "Winners, MVP and recap socials",
    output: "live",
    aiRole: "ai-drafts",
    aiNote: "Templates arrived two days before the game. Build them for both outcomes well ahead so only the result is filled in on the day.",
    collect: ["Template for each outcome", "Who supplies the score and MVP", "Photo source on the night"],
    steps: ["Build champions sets for both teams", "Build MVP and thank-you templates", "On the day, fill the result and keep only the winner's set"],
    checks: ["No placeholder scores or names left", "No internal labels on public artwork", "Both languages match"],
    measured: { firstChangeDaysBefore: 2, lastChangeDaysBefore: 2, activeDays: 1, changes: 5, corrections: 0 },
  },
];

/**
 * Proposal, not a measurement: lock by the output's lock day, and start early
 * enough to fit twice this year's working days (never less than two weeks).
 */
export function recommendedOffsets(recipe: ProductionRecipe) {
  const lock = LOCK_DAYS_BEFORE[recipe.output];
  const start = lock + Math.max(14, recipe.measured.activeDays * 2);
  return { startDaysBefore: start, lockDaysBefore: lock };
}

const shift = (iso: string, daysBefore: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - daysBefore);
  return d.toISOString().slice(0, 10);
};

/** Dated plan for a game day, earliest start first. */
export function productionSchedule(gameDay: string) {
  return STADIUM_PRODUCTION_RECIPES.map((recipe) => {
    const o = recommendedOffsets(recipe);
    return { recipe, ...o, start: shift(gameDay, o.startDaysBefore), lock: shift(gameDay, o.lockDaysBefore) };
  }).sort((a, b) => b.startDaysBefore - a.startDaysBefore);
}

export const PRODUCTION_RECIPES_BY_PLAYBOOK: Record<string, ProductionRecipe[]> = {
  "stadium-bowl-game": STADIUM_PRODUCTION_RECIPES,
};
