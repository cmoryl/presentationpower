import {
  AI_ROLE_LABEL,
  PRODUCTION_BENCHMARK_SOURCE,
  productionSchedule,
  type ProductionRecipe,
} from "@/lib/event-production-recipes";

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const OUTPUT_LABEL: Record<ProductionRecipe["output"], string> = {
  print: "Print",
  digital: "Digital",
  live: "Game day",
};

/** Lead-time plan and layout recipes for a playbook, dated back from game day. */
export function ProductionPlan({ gameDay }: { gameDay: string }) {
  const plan = productionSchedule(gameDay);
  return (
    <div className="space-y-4">
      <div className="max-w-4xl space-y-2 text-sm text-black/60">
        <p>
          Practical deadlines worked back from {fmt(gameDay)}: briefing, design, two review rounds,
          approval and delivery are planned separately. Weekend deadlines move to the previous Friday;
          local holidays and earlier vendor or media-owner cutoffs still win.
        </p>
        <p>
          This example calendar is a planning proposal, not a measured vendor promise. Last season's
          figures come from the build record ({PRODUCTION_BENCHMARK_SOURCE.basis.toLowerCase()}). Not measured:{" "}
          {PRODUCTION_BENCHMARK_SOURCE.notMeasured.join("; ")}.
        </p>
      </div>
      <ul className="grid items-start gap-3 lg:grid-cols-2">
        {plan.map(({ recipe: r, brief, start, approval, lock, briefDaysBefore, startDaysBefore, approvalDaysBefore, lockDaysBefore, note }) => (
          <li key={r.id} className="rounded-2xl border border-black/10 bg-white/85 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-semibold text-[#03002C]">{r.piece}</h3>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-black/50">
                {OUTPUT_LABEL[r.output]}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              {(
                [
                  ["Brief by", brief, briefDaysBefore],
                  ["Design starts", start, startDaysBefore],
                  ["Approval by", approval, approvalDaysBefore],
                  ["Final files by", lock, lockDaysBefore],
                ] as const
              ).map(([label, date, days]) => (
                <div key={label}>
                  <dt className="text-xs uppercase tracking-widest text-black/50">{label}</dt>
                  <dd className="font-semibold text-[#03002C]">{fmt(date)}</dd>
                  <dd className="text-xs font-normal text-black/55">Target · {days} days out</dd>
                </div>
              ))}
              <div className="col-span-2 rounded-lg bg-black/[0.035] p-3 text-black/70">{note}</div>
              <div className="col-span-2">
                <dt className="text-xs uppercase tracking-widest text-black/50">Last season</dt>
                <dd className="text-black/70">
                  {r.measured.activeDays} working days, {r.measured.changes} changes, {r.measured.corrections}{" "}
                  corrections; started {r.measured.firstChangeDaysBefore} days out, last changed{" "}
                  {r.measured.lastChangeDaysBefore} days out.
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs uppercase tracking-widest text-black/50">Who builds</dt>
                <dd className="text-black/70">
                  <span className="font-semibold text-[#03002C]">{AI_ROLE_LABEL[r.aiRole]}.</span> {r.aiNote}
                </dd>
              </div>
            </dl>
            <details className="mt-3 text-sm">
              <summary className="cursor-pointer font-semibold text-[#003FC7]">Recipe and checks</summary>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ["Collect first", r.collect],
                    ["Steps", r.steps],
                    ["Check before release", r.checks],
                  ] as const
                ).map(([title, items]) => (
                  <div key={title}>
                    <div className="text-xs uppercase tracking-widest text-black/50">{title}</div>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-black/70">
                      {items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
