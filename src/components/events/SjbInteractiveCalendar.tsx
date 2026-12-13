// Interactive month calendar for the Bowl social calendar: month slider,
// phase/status filters, keyboard day navigation and a live detail panel.
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { sjbCalendarDesign, type SjbCalendarMode, type SjbCalendarPost } from "@/lib/sjb-social-calendar";
import { sjbCalendarCover } from "@/lib/sjb-calendar-demo";
import { SjbDemoChip } from "@/components/events/SjbDemoSequence";
import { useCanvaSynced } from "@/lib/use-canva-sync";
import type { SjbCalendarFormat } from "@/lib/sjb-calendar-formats";
import { useSjbLang } from "@/lib/sjb-language";

const MONTHS = [
  { y: 2026, m: 10, label: "November 2026" },
  { y: 2026, m: 11, label: "December 2026" },
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const GAME_DAY_ISO = new Date(`${SJB_EVENT.datesLabel} UTC`).toISOString().slice(0, 10);
const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const STATUS_DOT: Record<string, string> = { "Approved/Ready": "bg-primary", "Ready For Content": "bg-foreground", "Not Started": "bg-muted-foreground/50" };

export interface SjbInteractiveCalendarProps {
  mode: SjbCalendarMode;
  format: SjbCalendarFormat;
  onOpen: (itemId: string) => void;
  undated: SjbCalendarPost[];
  posts: SjbCalendarPost[];
}

export function SjbInteractiveCalendar({ mode, format, onOpen, undated, posts: allPosts }: SjbInteractiveCalendarProps) {
  const lang = useSjbLang();
  const es = lang === "es";
  const synced = useCanvaSynced(allPosts.map(post => sjbCalendarDesign(post.n, mode, "1350")?.id));
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setToday(new Date().toLocaleDateString("en-CA", { timeZone: "America/Puerto_Rico" }));
    tick();
    const t = window.setInterval(tick, 60000);
    return () => window.clearInterval(t);
  }, []);
  const [monthIdx, setMonthIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!today) return;
    const i = MONTHS.findIndex((mm) => today.startsWith(iso(mm.y, mm.m, 1).slice(0, 7)));
    if (i >= 0) setMonthIdx(i);
  }, [today]);

  const byDate = useMemo(() => {
    const m = new Map<string, SjbCalendarPost[]>();
    for (const p of allPosts) if (p.date) m.set(p.date, [...(m.get(p.date) ?? []), p]);
    return m;
  }, [allPosts]);

  const { y, m, label: englishLabel } = MONTHS[monthIdx] ?? { y: 2026, m: 11, label: "December 2026" };
  const label = es ? englishLabel.replace("November", "Noviembre").replace("December", "Diciembre") : englishLabel;
  const weekdays = es ? ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"] : WEEKDAYS;
  const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const monthCount = [...byDate.entries()].filter(([d]) => d.startsWith(iso(y, m, 1).slice(0, 7))).reduce((n, [, v]) => n + v.length, 0);

  const go = (i: number) => {
    if (i < 0 || i >= MONTHS.length || i === monthIdx) return;
    setMonthIdx(i);
  };

  const focusDay = (dIso: string) => requestAnimationFrame(() => gridRef.current?.querySelector<HTMLElement>(`[data-day="${dIso}"]`)?.focus());
  const onKey = (e: React.KeyboardEvent, d: number) => {
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    const nd = d + delta;
    if (nd >= 1 && nd <= days) focusDay(iso(y, m, nd));
    else if (nd > days && monthIdx < MONTHS.length - 1) { const next = MONTHS[monthIdx + 1]; if (!next) return; go(monthIdx + 1); setTimeout(() => focusDay(iso(next.y, next.m, nd - days)), 50); }
    else if (nd < 1 && monthIdx > 0) { const pm = MONTHS[monthIdx - 1]; if (!pm) return; const pd = new Date(Date.UTC(pm.y, pm.m + 1, 0)).getUTCDate(); go(monthIdx - 1); setTimeout(() => focusDay(iso(pm.y, pm.m, pd + nd)), 50); }
  };

  const selPosts = selected ? (selected === "undated" ? undated : byDate.get(selected) ?? []) : [];
  const preview = (p: SjbCalendarPost, h: number) => {
    const cover = sjbCalendarCover(p.n, mode, format);
    const design = format === "single" ? sjbCalendarDesign(p.n, mode, "1350") : null;
    const url = synced(design?.id, cover?.previewUrl ?? null);
    return url ? <img src={url} alt="" className="aspect-[4/5] w-full rounded-sm bg-muted object-contain" loading="lazy" /> : (
      <span className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-sm bg-muted"><SjbDemoChip post={p} mode={mode} format={format} displayHeight={h} /></span>
    );
  };

  return (
    <div className="sjb-cal mt-8">
      <div className="relative overflow-hidden rounded-t-md bg-foreground px-4 py-4 text-background">
        <div className="relative z-10 flex flex-wrap items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="Previous month" disabled={monthIdx === 0} onClick={() => go(monthIdx - 1)} className="text-background hover:bg-background/10 hover:text-background"><ChevronLeft /></Button>
          <h2 key={label} className="sjb-cal-title min-w-[12ch] text-2xl font-bold uppercase italic tracking-wide">{label}</h2>
          <Button variant="ghost" size="icon" aria-label="Next month" disabled={monthIdx === MONTHS.length - 1} onClick={() => go(monthIdx + 1)} className="text-background hover:bg-background/10 hover:text-background"><ChevronRight /></Button>
          <span className="rounded bg-white/10 px-2 py-1 text-xs font-medium">{monthCount} {es ? (monthCount === 1 ? "publicación" : "publicaciones") : `post${monthCount === 1 ? "" : "s"}`}</span>
          {today && today <= GAME_DAY_ISO && <span className="ml-auto text-sm"><b className="text-background">{daysBetween(today, GAME_DAY_ISO)}</b> {es ? "días para la patada inicial" : "days to kickoff"}</span>}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="overflow-x-auto rounded-b-md border border-t-0 border-border">
          <div ref={gridRef} key={label} role="grid" aria-label={label} className="sjb-cal-grid grid min-w-0 grid-cols-7">
            {weekdays.map((d) => <div key={d} role="columnheader" className="border-b border-border bg-muted px-2 py-1.5 text-xs font-semibold uppercase text-muted-foreground">{d}</div>)}
            {cells.map((d, i) => {
              if (!d) return <div key={i} className="min-h-20 border-b border-r border-border bg-muted/40 sm:min-h-32" />;
              const dIso = iso(y, m, d);
              const posts = byDate.get(dIso) ?? [];
              const game = dIso === GAME_DAY_ISO, isToday = dIso === today, past = !!today && dIso < today, sel = selected === dIso;
              return (
                <div key={i} role="gridcell" tabIndex={0} data-day={dIso} aria-selected={sel}
                  aria-label={es ? `${d} ${label}${game ? ", día del juego" : ""}${isToday ? ", hoy" : ""}, ${posts.length} ${posts.length === 1 ? "publicación" : "publicaciones"}` : `${d} ${label}${game ? ", game day" : ""}${isToday ? ", today" : ""}, ${posts.length} posts`}
                  onClick={() => setSelected(sel ? null : dIso)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelected(sel ? null : dIso); } else onKey(e, d); }}
                  className={`sjb-cal-cell group relative min-w-0 min-h-20 cursor-pointer border-b border-r border-border p-1 outline-none transition-colors focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:min-h-32 sm:p-2 ${past ? "bg-muted/20" : "bg-background"} ${sel ? "bg-primary/5 ring-2 ring-inset ring-primary" : "hover:bg-primary/[0.03]"} ${game ? "sjb-cal-game" : ""}`}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full font-semibold ${isToday ? "sjb-cal-today bg-primary text-primary-foreground" : past ? "text-muted-foreground" : "text-foreground"}`}>{d}</span>
                    {game ? <span className="hidden font-bold uppercase text-primary sm:block">Game day</span> : posts.length > 1 && <span className="text-muted-foreground">{posts.length}</span>}
                  </div>
                  <div className="space-y-1">
                    {posts.slice(0, 2).map((p) => (
                      <div key={p.itemId} className="sjb-cal-chip overflow-hidden rounded-sm border border-border bg-card p-1 text-[11px] leading-snug">
                        {preview(p, 120)}
                        <span className="mt-1 hidden items-start gap-1 sm:flex"><span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_DOT[p.status] ?? "bg-muted-foreground/50"}`} aria-hidden /><span className="line-clamp-2">{p.title}</span></span>
                      </div>
                    ))}
                    {posts.length > 2 && <span className="block text-[11px] font-medium text-primary">+{posts.length - 2} {es ? "más" : "more"}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside aria-live="polite" className="lg:sticky lg:top-24 lg:self-start">
          {selected ? (
            <div key={selected} className="sjb-cal-panel rounded-md border border-border bg-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold text-foreground">{selected === "undated" ? "No date yet" : new Date(`${selected}T12:00:00Z`).toLocaleDateString(es ? "es-PR" : "en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" })}</h3>
                <Button variant="ghost" size="icon" aria-label="Close day" onClick={() => setSelected(null)}><X /></Button>
              </div>
              {selPosts.length === 0 ? <p className="text-sm text-muted-foreground">No matching posts scheduled.</p> : (
                <ul className="space-y-4">
                  {selPosts.map((p) => (
                    <li key={p.itemId} className="space-y-2">
                      <Button variant="ghost" className="h-auto w-full p-0" onClick={() => onOpen(p.itemId)} aria-label={`${es ? "Revisar" : "Review"} ${p.title}`}><span className="block w-full">{preview(p, 160)}</span></Button>
                      <p className="text-sm font-semibold text-foreground">#{p.n} · {p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.phase} · {p.status} · {p.channel}</p>
                      <p className="text-xs text-foreground/80">{p.brief}</p>
                      {p.waitingOn && <p className="text-xs text-foreground">Waiting on: {p.waitingOn}</p>}
                      <Button size="sm" onClick={() => onOpen(p.itemId)}>Review artwork &amp; sizes</Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
              No day selected.
              {undated.length > 0 && <Button variant="outline" size="sm" className="mt-3 w-full" onClick={() => setSelected("undated")}>{undated.length} {es ? "publicaciones sin fecha" : "posts with no date yet"}</Button>}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
