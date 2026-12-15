import {
  ARTIST_SHARE,
  MARKETING_BENCHMARK_SOURCE,
  MARKETING_BENCHMARKS_TO_SET,
  MARKETING_REPORTING_CHECKLIST,
  OBJECTIVE_LABEL,
  type CampaignObjective,
  type MarketingBenchmark,
} from "@/lib/event-marketing-benchmarks";

const OBJECTIVES: CampaignObjective[] = ["awareness", "traffic"];

/** Last season's reported advertising figures as baselines, plus what to ask for in every report. */
export function MarketingBenchmarks({ benchmarks }: { benchmarks: MarketingBenchmark[] }) {
  const src = MARKETING_BENCHMARK_SOURCE;
  return (
    <div className="space-y-6">
      <div className="max-w-4xl space-y-2 text-sm text-black/60">
        <p>
          Baselines come from last season's {src.basis.toLowerCase()} ({src.adsWithResults} of {src.adsTotal} ads
          returned results). They are a starting point to measure against, not targets the agency has agreed. Not
          measured: {src.notMeasured.join("; ")}.
        </p>
        <p>
          Artist ads received {ARTIST_SHARE.spendPct}% of the website-traffic budget and produced{" "}
          {ARTIST_SHARE.pageViewsPct}% of the visits, at ${ARTIST_SHARE.artistCostPerPageView.toFixed(2)} a visit
          against ${ARTIST_SHARE.matchupCostPerPageView.toFixed(2)} for matchup ads. More budget brought more visits;
          it does not show which design works better.
        </p>
      </div>

      {OBJECTIVES.map((objective) => {
        const rows = benchmarks.filter((b) => b.objective === objective);
        if (!rows.length) return null;
        return (
          <div key={objective}>
            <h3 className="text-base font-semibold text-[#03002C]">{OBJECTIVE_LABEL[objective]}</h3>
            <ul className="mt-3 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map((b) => (
                <li key={b.id} className="rounded-2xl border border-black/10 bg-white/85 p-4 text-sm">
                  <div className="text-xs uppercase tracking-widest text-black/50">{b.metric}</div>
                  <div className="mt-1 text-2xl font-semibold text-[#03002C]">{b.display}</div>
                  <div className="text-xs text-black/55">
                    Last season · {b.better === "lower" ? "lower is better" : "higher is better"}
                  </div>
                  <p className="mt-3 text-black/70">
                    <span className="font-semibold text-[#03002C]">Next season: </span>
                    {b.aim}
                  </p>
                  <p className="mt-2 text-black/55">{b.limit}</p>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <div>
        <h3 className="text-base font-semibold text-[#03002C]">Benchmarks still to set</h3>
        <p className="mt-1 max-w-4xl text-sm text-black/60">
          Last season's report could not show these. Next season's first full report becomes the baseline.
        </p>
        <ul className="mt-2 grid list-disc gap-x-8 gap-y-1 pl-5 text-sm text-black/70 sm:grid-cols-2">
          {MARKETING_BENCHMARKS_TO_SET.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>

      <div id="reporting-checklist">
        <h3 className="text-base font-semibold text-[#03002C]">Reporting checklist</h3>
        <ul className="mt-3 grid items-start gap-3 lg:grid-cols-3">
          {MARKETING_REPORTING_CHECKLIST.map((stage) => (
            <li key={stage.id} className="rounded-2xl border border-black/10 bg-white/85 p-4 text-sm">
              <div className="font-semibold text-[#03002C]">{stage.title}</div>
              <div className="text-xs uppercase tracking-widest text-black/50">{stage.when}</div>
              <ul className="mt-3 space-y-2 text-black/70">
                {stage.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden className="mt-1 size-3.5 shrink-0 rounded-sm border border-black/30" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
