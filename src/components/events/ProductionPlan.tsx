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
      <p className="max-w-3xl text-sm text-black/60">
        Measured figures are from last season's build record ({PRODUCTION_BENCHMARK_SOURCE.basis.toLowerCase()}).
        Start and lock dates are a proposal worked back from {fmt(gameDay)}. Not measured:{" "}
        {PRODUCTION_BENCHMARK_SOURCE.notMeasured.join("; ")}.
      </p>
      <ul className="grid items-start gap-3 lg:grid-cols-2">
        {plan.map(({ recipe: r, start, lock, startDaysBefore, lockDaysBefore }) => (
          <li key={r.id} className="rounded-2xl border border-black/10 bg-white/85 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-semibold text-[#03002C]">{r.piece}</h3>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-black/50">
                {OUTPUT_LABEL[r.output]}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-widest text-black/50">Start by</dt>
                <dd className="font-semibold text-[#03002C]">
                  {fmt(start)} <span className="font-normal text-black/55">· {startDaysBefore} days out</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-black/50">Lock by</dt>
                <dd className="font-semibold text-[#03002C]">
                  {fmt(lock)} <span className="font-normal text-black/55">· {lockDaysBefore} days out</span>
                </dd>
              </div>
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
