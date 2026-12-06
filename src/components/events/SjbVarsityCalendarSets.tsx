import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { useSessionUser } from "@/hooks/use-session-user";
import { sjbVarsityCalendarSets } from "@/lib/sjb-varsity-calendar";

export function SjbVarsityCalendarSets() {
  const userId = useSessionUser();
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Puerto_Rico", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? "";
    setToday(`${part("year")}-${part("month")}-${part("day")}`);
  }, []);
  if (!userId || !today || window.location.pathname.startsWith("/share")) return null;
  const sets = sjbVarsityCalendarSets(today);
  return <section id="varsity-calendar-sets" className="mt-8 border-y border-border py-6" aria-labelledby="varsity-calendar-title">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="varsity-calendar-title" className="text-xl font-bold">Varsity Print · upcoming post sets</h2>
      <a href="#varsity-print" className="text-sm font-semibold underline">All frames and layered downloads</a>
    </div>
    <p className="mt-2 text-sm text-muted-foreground">Scheduled set plans · artwork not yet created. Template previews contain example content, not these posts.</p>
    {sets.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">No upcoming posts are dated in the current schedule.</p> : <ul className="mt-4 divide-y divide-border">
      {sets.map(({ post, templates, status }) => <li key={post.itemId} className="py-4">
        <details>
          <summary className="cursor-pointer text-foreground"><span className="font-semibold">{post.date} · {post.title}</span><span className="ml-2 text-xs text-muted-foreground">{status} · {templates.length} formats</span></summary>
          <div className="mt-3 space-y-3">
            <p className="font-semibold">{post.headline.join(" / ")}</p>
            <p className="max-w-3xl text-sm text-muted-foreground">{post.brief}</p>
            {post.waitingOn && <p className="text-sm font-medium">Waiting on: {post.waitingOn}</p>}
            <ul className="flex flex-wrap gap-2">{templates.map((template) => <li key={template.file}><Button asChild size="sm" variant="outline"><a href={template.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink />{template.name} · master</a></Button></li>)}</ul>
          </div>
        </details>
      </li>)}
    </ul>}
  </section>;
}