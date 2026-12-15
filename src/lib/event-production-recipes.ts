// Production recipes for the stadium bowl game playbook.
//
// `measured` is this year's record, taken from the build's change history:
// days before game day for the first and last change, how many separate days
// the piece was worked on, how many changes were made and how many of those
// were corrections. It is build-side activity only — designer hours and
// printer turnaround were not recorded. `aiRole` is a judgement from that
// record, not a controlled trial. Everything derived from these numbers
// (the milestone offsets) is a planning proposal and is labelled as such.
//
// Offsets are relative to game day so no event's date is repeated here. Deadlines
// use calendar offsets for planning, then move weekend dates to the previous
// Friday. Local holidays and earlier vendor/media-owner deadlines still win.

export type AiRole = "ai-builds" | "ai-drafts" | "designer-leads";

export const AI_ROLE_LABEL: Record<AiRole, string> = {
  "ai-builds": "AI builds, a person checks",
  "ai-drafts": "AI drafts, designer finishes",
  "designer-leads": "Designer leads, AI packages and checks",
};

export type RecipeOutput = "print" | "digital" | "live";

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

export type ProductionMilestones = {
  /** Brief, source files, dimensions and decision-makers due. */
  briefDaysBefore: number;
  /** Design/layout work starts; later roster fills may continue from approved templates. */
  startDaysBefore: number;
  /** Design and language approval complete; only production checking remains. */
  approvalDaysBefore: number;
  /** Final files delivered to the vendor, media owner or live-publishing library. */
  lockDaysBefore: number;
  /** The practical dependency or allowance behind this group's dates. */
  note: string;
};

/**
 * Practical planning deadlines, not measured vendor promises. They deliberately
 * replace the earlier "twice last season's active days" formula: elapsed build
 * activity did not include briefing, review waits, designer hours or vendors.
 * Two design/review rounds and contingency are included in these windows.
 */
export const PRODUCTION_MILESTONES: Record<string, ProductionMilestones> = {
  "logo-brand-guide": {
    briefDaysBefore: 180,
    startDaysBefore: 168,
    approvalDaysBefore: 126,
    lockDaysBefore: 112,
    note: "Establish the identity and usage rules before campaign, signage or merchandise layouts depend on them.",
  },
  "social-looks-calendar": {
    briefDaysBefore: 120,
    startDaysBefore: 105,
    approvalDaysBefore: 70,
    lockDaysBefore: 56,
    note: "Approve the campaign system eight weeks out, then produce scheduled posts from approved templates rather than redesigning each post.",
  },
  "team-pages-player-cards": {
    briefDaysBefore: 90,
    startDaysBefore: 84,
    approvalDaysBefore: 28,
    lockDaysBefore: 14,
    note: "Approve templates before rosters arrive; fill only supplied facts. Final content assumes confirmed rosters by four weeks out, with factual updates handled without redesign.",
  },
  billboards: {
    briefDaysBefore: 84,
    startDaysBefore: 70,
    approvalDaysBefore: 35,
    lockDaysBefore: 28,
    note: "Four-week delivery buffer covers size adaptations, language checks and media-owner deadlines; an earlier media booking deadline wins.",
  },
  "tailgate-print": {
    briefDaysBefore: 120,
    startDaysBefore: 98,
    approvalDaysBefore: 49,
    lockDaysBefore: 35,
    note: "Five-week file deadline allows a physical proof, corrections and large-format production; confirm the printer's actual cutoff at kickoff.",
  },
  "signage-flags-vehicles": {
    briefDaysBefore: 120,
    startDaysBefore: 105,
    approvalDaysBefore: 56,
    lockDaysBefore: 42,
    note: "The largest print family gets six weeks after final files for proofs, fabrication, delivery and installation planning; earlier vendor deadlines win.",
  },
  credentials: {
    briefDaysBefore: 70,
    startDaysBefore: 56,
    approvalDaysBefore: 35,
    lockDaysBefore: 28,
    note: "Access zones and quantities must be settled before approval; four weeks remain for the proof, print and fulfilment list.",
  },
  "merch-signs": {
    briefDaysBefore: 56,
    startDaysBefore: 42,
    approvalDaysBefore: 28,
    lockDaysBefore: 21,
    note: "Prices and product names freeze at approval; one source updates every list and tag, with three weeks for proofing and printing.",
  },
  shirts: {
    briefDaysBefore: 120,
    startDaysBefore: 105,
    approvalDaysBefore: 70,
    lockDaysBefore: 56,
    note: "Eight-week final-file deadline allows garment sampling, team-mark clearance, production and delivery; confirm the garment vendor's schedule.",
  },
  screens: {
    briefDaysBefore: 56,
    startDaysBefore: 42,
    approvalDaysBefore: 21,
    lockDaysBefore: 14,
    note: "Two-week delivery leaves time for venue playback checks and file corrections without delaying live content updates.",
  },
  handouts: {
    briefDaysBefore: 56,
    startDaysBefore: 42,
    approvalDaysBefore: 28,
    lockDaysBefore: 21,
    note: "Templates can be built early, but names and statistics wait for supplied facts; three weeks cover a folded proof and print run.",
  },
  "second-language": {
    briefDaysBefore: 90,
    startDaysBefore: 84,
    approvalDaysBefore: 28,
    lockDaysBefore: 21,
    note: "Spanish develops alongside English, not after it; book the native reviewer before approval and allow three weeks for final page and artwork checks.",
  },
  "after-game": {
    briefDaysBefore: 56,
    startDaysBefore: 42,
    approvalDaysBefore: 21,
    lockDaysBefore: 14,
    note: "Both outcomes, MVP and recap templates are approved two weeks ahead; game night supplies only the confirmed result, names and photos.",
  },
};

export function productionMilestones(recipe: ProductionRecipe) {
  const milestones = PRODUCTION_MILESTONES[recipe.id];
  if (!milestones) throw new Error(`Missing production milestones for ${recipe.id}`);
  return milestones;
}

const shift = (iso: string, daysBefore: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - daysBefore);
  while (d.getUTCDay() === 0 || d.getUTCDay() === 6) d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
};

/** Dated plan for a game day, earliest brief first. */
export function productionSchedule(gameDay: string) {
  return STADIUM_PRODUCTION_RECIPES.map((recipe) => {
    const milestones = productionMilestones(recipe);
    return {
      recipe,
      ...milestones,
      brief: shift(gameDay, milestones.briefDaysBefore),
      start: shift(gameDay, milestones.startDaysBefore),
      approval: shift(gameDay, milestones.approvalDaysBefore),
      lock: shift(gameDay, milestones.lockDaysBefore),
    };
  }).sort((a, b) => b.briefDaysBefore - a.briefDaysBefore);
}

export const PRODUCTION_RECIPES_BY_PLAYBOOK: Record<string, ProductionRecipe[]> = {
  "stadium-bowl-game": STADIUM_PRODUCTION_RECIPES,
};
