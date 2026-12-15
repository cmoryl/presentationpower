// Marketing benchmarks and reporting checklist for the stadium bowl game playbook.
//
// `reported` holds the figures exactly as the marketing agency reported them for
// last season's paid campaign (a four-day snapshot, not the whole campaign).
// Rates and unit costs are calculated here from those figures, never typed in.
// `aim` is a planning proposal for next season and is labelled as such.
// The report did not confirm ticket sales, so nothing here is a sales result.

export const MARKETING_BENCHMARK_SOURCE = {
  recordedOn: "2026-12-15",
  basis: "Marketing agency paid-media report, four days in the final week before the game",
  days: 4,
  adsWithResults: 8,
  adsTotal: 10,
  notMeasured: [
    "Ticket purchases, revenue and cost per ticket sold",
    "English ad results (two English ad groups returned nothing)",
    "Results per size, per layout and per language",
    "The weeks before the final four days, and anything after the game",
    "Unpaid (organic) posts",
  ],
} as const;

export type CampaignObjective = "awareness" | "traffic";

export const OBJECTIVE_LABEL: Record<CampaignObjective, string> = {
  awareness: "Awareness ads",
  traffic: "Website traffic ads",
};

/** Totals as reported, in US dollars. */
export const REPORTED_CAMPAIGNS = {
  awareness: { spend: 556.74, impressions: 932_142, linkClicks: 1_302 },
  traffic: { spend: 3_747.53, impressions: 1_762_657, linkClicks: 33_358, pageViews: 26_643 },
} as const;

/** Website traffic ads by subject, as reported. Reach overlaps and is never summed. */
export const REPORTED_TRAFFIC_GROUPS = [
  { id: "headline-artist", label: "Halftime artist", kind: "artist", spend: 1_769.38, pageViews: 13_387 },
  { id: "pre-game-artist", label: "Pre-game artist", kind: "artist", spend: 1_485.99, pageViews: 9_786 },
  { id: "matchup-b-es", label: "Matchup, second design (Spanish)", kind: "matchup", spend: 268.71, pageViews: 1_908 },
  { id: "matchup-a-es", label: "Matchup, first design (Spanish)", kind: "matchup", spend: 223.45, pageViews: 1_562 },
] as const;

const round = (n: number, places: number) => Number(n.toFixed(places));

const a = REPORTED_CAMPAIGNS.awareness;
const t = REPORTED_CAMPAIGNS.traffic;
const groupCosts = REPORTED_TRAFFIC_GROUPS.map((g) => g.spend / g.pageViews);
const sum = (kind: "artist" | "matchup", key: "spend" | "pageViews") =>
  REPORTED_TRAFFIC_GROUPS.filter((g) => g.kind === kind).reduce((n, g) => n + g[key], 0);

/** Share of website-traffic spend and page views that went to the artist ads. */
export const ARTIST_SHARE = {
  spendPct: round((sum("artist", "spend") / t.spend) * 100, 0),
  pageViewsPct: round((sum("artist", "pageViews") / t.pageViews) * 100, 0),
  artistCostPerPageView: round(sum("artist", "spend") / sum("artist", "pageViews"), 2),
  matchupCostPerPageView: round(sum("matchup", "spend") / sum("matchup", "pageViews"), 2),
} as const;

export type MarketingBenchmark = {
  id: string;
  objective: CampaignObjective;
  metric: string;
  /** Last season's value, calculated from the reported totals. */
  value: number;
  display: string;
  /** Which direction is better. */
  better: "lower" | "higher";
  /** Proposal for next season, not a promise. */
  aim: string;
  /** What this number does not tell us. */
  limit: string;
};

const usd = (n: number, places = 2) => `$${n.toFixed(places)}`;
const pct = (n: number, places = 2) => `${n.toFixed(places)}%`;

const bench = (
  b: Omit<MarketingBenchmark, "display"> & { format: (n: number) => string },
): MarketingBenchmark => {
  const { format, ...rest } = b;
  return { ...rest, display: format(b.value) };
};

export const STADIUM_MARKETING_BENCHMARKS: MarketingBenchmark[] = [
  bench({
    id: "awareness-cost-per-thousand",
    objective: "awareness",
    metric: "Cost per 1,000 times shown",
    value: round((a.spend / a.impressions) * 1000, 2),
    format: (n) => usd(n),
    better: "lower",
    aim: "Hold at or below last season's cost while running for more weeks.",
    limit: "Counts times shown, not different people; one person can see an ad many times.",
  }),
  bench({
    id: "awareness-click-rate",
    objective: "awareness",
    metric: "Click rate",
    value: round((a.linkClicks / a.impressions) * 100, 2),
    format: (n) => pct(n),
    better: "higher",
    aim: "Report it, but do not judge awareness ads on clicks; they are bought to be seen.",
    limit: "Low by design; not comparable with the website traffic ads.",
  }),
  bench({
    id: "traffic-cost-per-page-view",
    objective: "traffic",
    metric: "Cost per website visit that loaded",
    value: round(t.spend / t.pageViews, 2),
    format: (n) => usd(n),
    better: "lower",
    aim: "Hold at or below last season's cost; add cost per ticket sold beside it.",
    limit: "A visit is not a ticket sale. The report did not confirm purchases.",
  }),
  bench({
    id: "traffic-cost-per-page-view-range",
    objective: "traffic",
    metric: "Cost per visit, cheapest to dearest ad group",
    value: round(Math.max(...groupCosts) - Math.min(...groupCosts), 3),
    format: () => `${usd(Math.min(...groupCosts), 3)}–${usd(Math.max(...groupCosts), 3)}`,
    better: "lower",
    aim: "Treat a gap this small as a tie; pick winners only from a fair test.",
    limit: "Budgets, audiences and sizes differed between groups, so this is not a fair comparison.",
  }),
  bench({
    id: "traffic-click-rate",
    objective: "traffic",
    metric: "Click rate",
    value: round((t.linkClicks / t.impressions) * 100, 2),
    format: (n) => pct(n),
    better: "higher",
    aim: "Match last season's rate across the longer run, in English as well as Spanish.",
    limit: "Sizes and languages were reported together, so no single design can take the credit.",
  }),
  bench({
    id: "traffic-clicks-that-loaded",
    objective: "traffic",
    metric: "Clicks that reached the loaded page",
    value: round((t.pageViews / t.linkClicks) * 100, 1),
    format: (n) => pct(n, 1),
    better: "higher",
    aim: "Test the ticket page on phones before launch and aim to lose fewer than one click in five.",
    limit: "The report does not say why about one click in five never loaded the page.",
  }),
  bench({
    id: "traffic-cost-per-thousand",
    objective: "traffic",
    metric: "Cost per 1,000 times shown",
    value: round((t.spend / t.impressions) * 1000, 2),
    format: (n) => usd(n),
    better: "lower",
    aim: "Track week by week; expect it to rise close to the game when more advertisers compete.",
    limit: "Measured in the final week only.",
  }),
];

/** Results next season must capture because last season's report could not show them. */
export const MARKETING_BENCHMARKS_TO_SET = [
  "Tickets sold and revenue from ads, with the cost per ticket sold",
  "English and Spanish results side by side for the same design",
  "Results per size (feed, square, story, billboard)",
  "How many different people were reached, and how often each saw an ad",
  "Week-by-week results from the first announcement to game day",
  "Unpaid post results beside paid results",
  "Days from brief to live ad for each design, and how many review rounds it took",
] as const;

export type ReportingStage = {
  id: "before-launch" | "every-report" | "after-game";
  title: string;
  when: string;
  items: string[];
};

export const MARKETING_REPORTING_CHECKLIST: ReportingStage[] = [
  {
    id: "before-launch",
    title: "Agree before any ad runs",
    when: "With the social and advertising brief",
    items: [
      "One goal per campaign: being seen, website visits or ticket sales",
      "A tracked link for every ad, and ticket-sale tracking confirmed with the ticket seller",
      "One fixed ID per design that names the ad, language, size and the design file version",
      "English and Spanish versions of each design launched together, both reviewed by a native speaker",
      "A fair test plan: same budget, audience, placement and dates for the designs being compared",
      "Report dates, the agency's last day to receive artwork, and who receives each report",
      "The ticket page checked on a phone from an ad click",
    ],
  },
  {
    id: "every-report",
    title: "Ask for in every agency report",
    when: "Each week, and daily in game week",
    items: [
      "Dates covered, and the full data export alongside the summary",
      "Spend, times shown, people reached, how often each person saw an ad, clicks and loaded visits, per ad",
      "The same figures split by language and by size",
      "Tickets sold, revenue and cost per ticket sold, with the counting window stated",
      "Any ad with no results explained: not delivered, rejected or paused",
      "Audiences and placements used, and any change since the last report",
      "Spend to date against the agreed budget",
    ],
  },
  {
    id: "after-game",
    title: "Close out after the game",
    when: "Within two weeks of game day",
    items: [
      "A whole-campaign report from first announcement to game day, not only the final week",
      "Ticket sales matched to ads, with refunds shown separately",
      "Results of each fair test, and which design won on what measure",
      "After-game posts (final score, champions, standout players) reported separately",
      "Design time, review rounds and approval waits recorded for each piece",
      "Lessons added to the event playbook and the benchmarks above updated",
    ],
  },
];

export const MARKETING_BENCHMARKS_BY_PLAYBOOK: Record<string, MarketingBenchmark[]> = {
  "stadium-bowl-game": STADIUM_MARKETING_BENCHMARKS,
};
