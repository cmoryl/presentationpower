import { ChevronDown } from "lucide-react";
import { sjbIsSupersededNote } from "@/lib/sjb-workstreams";

export interface SjbWorkDetailsGroup { title: string; items: readonly string[] }
export interface SjbWorkDetailsProps { groups: readonly SjbWorkDetailsGroup[]; className?: string }

/** The long written lists of a Bowl workstream, folded away until someone asks for them. */
export function SjbWorkDetails({ groups, className }: SjbWorkDetailsProps) {
  // Superseded notes stay on record but never sit among current instructions.
  const earlier = groups.flatMap((group) => group.items.filter(sjbIsSupersededNote));
  const shown = groups.map((group) => ({ ...group, items: group.items.filter((item) => !sjbIsSupersededNote(item)) })).filter((group) => group.items.length > 0);
  if (!shown.length && !earlier.length) return null;
  return (
    <details data-sjb-work-details className={`group rounded-md border border-border bg-card ${className ?? ""}`}>
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-2 rounded-md px-4 py-3 text-sm font-semibold hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">View more details</span>
        <span className="hidden group-open:inline">Hide details</span>
        <span className="flex flex-wrap gap-2">
          {shown.map((group) => (
            <span key={group.title} className="rounded-sm bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {group.title} · {group.items.length}
            </span>
          ))}
        </span>
        <ChevronDown aria-hidden className="ml-auto size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className={`grid gap-6 border-t border-border px-4 py-4 ${shown.length >= 3 ? "md:grid-cols-3" : shown.length === 2 ? "md:grid-cols-2" : ""}`}>
        {shown.map((group) => (
          <div key={group.title}>
            <h4 className="text-sm font-semibold">{group.title}</h4>
            <ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">
              {group.items.map((item) => <li key={item} className="break-words">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
      {earlier.length > 0 && (
        <details data-sjb-earlier-history className="border-t border-border px-4 py-3">
          <summary className="cursor-pointer text-sm font-semibold text-muted-foreground">Earlier history · replaced by later decisions · {earlier.length}</summary>
          <ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">
            {earlier.map((item) => <li key={item} className="break-words">{item}</li>)}
          </ul>
        </details>
      )}
    </details>
  );
}
