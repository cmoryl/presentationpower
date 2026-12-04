import { ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { SJB_EXPRESSION_TIERS } from "@/lib/san-juan-bowl";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";
import { useSessionUser } from "@/hooks/use-session-user";

export function ProductionPage() {
  const userId = useSessionUser();
  if (!userId) return null;
  return (
    <SjbShell>
      <main className="mx-auto max-w-6xl px-6 py-10 text-foreground">
        <h1 className="text-3xl font-semibold">Production register</h1>
        <p className="mt-2 text-sm text-muted-foreground">Internal · Designer live files, standing direction and open production items.</p>
        {SJB_EXPRESSION_TIERS.map((tier) => (
          <section key={tier.tier} aria-labelledby={`production-tier-${tier.tier}`} className="mt-10">
            <h2 id={`production-tier-${tier.tier}`} className="border-b border-border pb-3 text-xl font-semibold">Tier {tier.tier} · {tier.name}</h2>
            <div className="divide-y divide-border">
              {SJB_WORKSTREAMS.filter((work) => work.tier === tier.tier).map((work) => (
                <article key={work.id} id={work.id} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">{work.name}</h3>
                    <p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">{work.status}</span> · <time dateTime={work.updated}>{work.updated}</time></p>
                  </div>
                  <p className="mt-2 break-words text-sm text-muted-foreground">{work.liveFile.label}</p>
                  {work.liveFile.url && <Button asChild variant="outline" size="sm" className="mt-2"><a href={work.liveFile.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live file</a></Button>}
                  <div className="mt-4 grid gap-5 md:grid-cols-3">
                    <WorkItems title="Specifications" items={work.specs} />
                    <WorkItems title="Designer direction" items={work.direction} />
                    <WorkItems title="Open items" items={work.open} />
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </SjbShell>
  );
}

function WorkItems({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return <div><h4 className="text-sm font-semibold">{title}</h4><ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">{items.map((item) => <li key={item} className="break-words">{item}</li>)}</ul></div>;
}