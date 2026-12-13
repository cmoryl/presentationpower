import { useEffect, useState } from 'react';
import { CalendarPlus, ExternalLink, MapPin, Ticket, Clock3 } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { SJB_EVENT } from '@/lib/san-juan-bowl';
import { SJB_FAN_TIMELINE } from '@/lib/sjb-game-day';
import { useSjbLang, type SjbLang } from '@/lib/sjb-language';

/** Home-campus time zones used only to convert the announced kickoff instant. */
export const SJB_TEAM_HOME_ZONE = {
  away: { zone: 'America/Chicago', label: 'Mobile, Alabama time' },
  home: { zone: 'America/Los_Angeles', label: 'Fresno, California time' },
} as const;

export function sjbKickoffIn(zone: string, lang: SjbLang = 'en'): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-PR' : 'en-US', { timeZone: zone, weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(new Date(SJB_EVENT.kickoffUtc));
}

function useCountdown(lang: SjbLang) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 60_000); return () => clearInterval(t); }, []);
  if (now === null) return null;
  const ms = new Date(SJB_EVENT.kickoffUtc).getTime() - now;
  if (ms <= 0) return { arrived: true as const };
  const d = Math.floor(ms / 86_400_000), h = Math.floor(ms / 3_600_000) % 24, m = Math.floor(ms / 60_000) % 60;
  const days = lang === 'es' ? (d === 1 ? 'día' : 'días') : (d === 1 ? 'day' : 'days');
  const label = lang === 'es' ? `${d} ${days} · ${h} h · ${m} min para la patada inicial` : `${d} ${days} · ${h} hr · ${m} min to kickoff`;
  return { arrived: false as const, parts: [[d, days], [h, lang === 'es' ? 'h' : 'hr'], [m, 'min']] as const, label };
}

export interface SjbTeamGameDayProps { side: 'away' | 'home'; teamName: string; className?: string }
export function SjbTeamGameDay({ side, teamName, className }: SjbTeamGameDayProps) {
  const lang = useSjbLang();
  const countdown = useCountdown(lang);
  const home = SJB_TEAM_HOME_ZONE[side];
  const times = [
    ['San Juan (stadium)', SJB_EVENT.localKickoffLabel.replace(' · San Juan time', '')],
    [home.label, sjbKickoffIn(home.zone, lang)],
    ['US Eastern', sjbKickoffIn('America/New_York', lang)],
  ] as const;
  return <section id="game-day" aria-labelledby="game-day-title" className={`sjb-team-gameday sjb-team-dark sjb-team-bleed ${className ?? ''}`}>
    <div className="flex flex-wrap items-start justify-between gap-4"><div><h2 id="game-day-title" className="text-2xl font-bold">Game day</h2><p className="mt-2 text-sm text-muted-foreground">{SJB_EVENT.datesLabel} · {SJB_EVENT.venue}, {SJB_EVENT.city}</p></div><div className="sjb-team-countdown" role="timer" aria-live="polite" aria-label={countdown ? (countdown.arrived ? 'Game day has arrived' : countdown.label) : 'Time to kickoff'}>
      <p className="sjb-team-eyebrow flex items-center gap-2"><Clock3 aria-hidden className="size-4 shrink-0" />{countdown?.arrived ? 'Game day has arrived' : 'To kickoff'}</p>
      {!countdown?.arrived && <div aria-hidden className="mt-2 flex gap-2">{(countdown?.parts ?? [['–', lang === 'es' ? 'días' : 'days'], ['–', lang === 'es' ? 'h' : 'hr'], ['–', 'min']] as const).map(([n, unit]) => <span key={unit} className="sjb-team-count"><span className="sjb-team-display">{n}</span><span>{unit}</span></span>)}</div>}
    </div></div>
    <div className="mt-5 grid gap-6 lg:grid-cols-2">
      <div>
        <h3 className="text-sm font-semibold uppercase text-muted-foreground">Kickoff for {teamName} fans</h3>
        <dl className="mt-3 grid gap-3">{times.map(([k, v], i) => <div key={k} className={`sjb-team-time flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-4 ${i === 0 ? "sjb-team-time-lead" : ""}`}><dt className="text-sm text-muted-foreground">{k}</dt><dd className="sjb-team-display text-2xl sm:text-3xl">{v}</dd></div>)}</dl>
      </div>
      <div>
        <h3 className="text-sm font-semibold uppercase text-muted-foreground">Fan timeline</h3>
        <ol className="sjb-team-timeline mt-3">{SJB_FAN_TIMELINE.map(e => <li key={e.id} data-status={e.status} className="flex flex-wrap items-center justify-between gap-2 py-4 pl-6"><span className="font-medium">{e.label}</span><span className="flex items-center gap-2 text-sm">{e.status === 'tbc' ? <Badge variant="outline">To be confirmed</Badge> : <span className="font-semibold">{e.timing}</span>}</span></li>)}</ol>
        <p className="mt-2 text-xs text-muted-foreground">Only kickoff is announced. Other times will be added once the organisers confirm them.</p>
      </div>
    </div>
    <div className="sjb-team-gameday-actions mt-6 grid gap-3 sm:flex sm:flex-wrap">
      <Button asChild><a href={SJB_EVENT.ticketsUrl} target="_blank" rel="noreferrer"><Ticket aria-hidden />Buy tickets</a></Button>
      <Button asChild variant="outline"><a href={SJB_EVENT.calendarUrl}><CalendarPlus aria-hidden />Add to calendar</a></Button>
      <Button asChild variant="outline"><a href={SJB_EVENT.directionsUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden />Directions</a></Button>
      <Button asChild variant="outline"><a href={SJB_EVENT.websiteUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Official website</a></Button>
    </div>
  </section>;
}
