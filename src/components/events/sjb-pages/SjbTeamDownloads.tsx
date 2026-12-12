import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/design-system/element';
import type { SjbSelectableAsset } from '@/lib/sjb-asset-selection';
import { AssetGroupSelect, AssetSelect, AssetSelectionProvider } from './AssetSelection';

/** Presentation-only shelves for the team downloads area; the files and their registry groups are unchanged. */
export const SJB_TEAM_DOWNLOAD_SHELVES = ['Player cards & banners', 'Player photos', 'Logos & helmet', 'Matchup & event pieces'] as const;
export type SjbTeamDownloadShelf = (typeof SJB_TEAM_DOWNLOAD_SHELVES)[number];
export function sjbTeamDownloadShelf(group: string): SjbTeamDownloadShelf {
  if (/player-card-templates|player-social-banners/i.test(group)) return 'Player cards & banners';
  if (/action/i.test(group)) return 'Player photos';
  if (/logo|helmet|social-matchup/i.test(group)) return 'Logos & helmet';
  return 'Matchup & event pieces';
}

export interface SjbTeamDownloadRow { asset: SjbSelectableAsset; sizeLabel: string }
export interface SjbTeamDownloadsProps { teamName: string; rows: readonly SjbTeamDownloadRow[] }

const FIRST = 8;
const format = (file: string) => (file.split('.').pop() ?? 'file').toUpperCase();

export function SjbTeamDownloads({ teamName, rows }: SjbTeamDownloadsProps) {
  const [shelf, setShelf] = useState<SjbTeamDownloadShelf | 'All'>('All');
  const [open, setOpen] = useState<readonly string[]>([]);
  const name = (label: string) => {
    const clean = label.replace(/SJB/g, 'San Juan Bowl');
    return clean.startsWith(`${teamName} · `) ? clean.slice(teamName.length + 3) : clean;
  };
  const shelves = SJB_TEAM_DOWNLOAD_SHELVES.map(title => ({ title, rows: rows.filter(r => sjbTeamDownloadShelf(r.asset.group) === title) })).filter(s => s.rows.length > 0);
  const shown = shelves.filter(s => shelf === 'All' || s.title === shelf);
  return <div className="sjb-team-downloads"><AssetSelectionProvider assets={rows.map(r => r.asset)}>
      <div role="group" aria-label="File type" className="sjb-team-player-filters mb-8 flex flex-wrap gap-2">
        {[{ title: 'All' as const, count: rows.length }, ...shelves.map(s => ({ title: s.title, count: s.rows.length }))].map(f =>
          <Button key={f.title} size="sm" variant="ghost" aria-pressed={shelf === f.title} onClick={() => setShelf(f.title)}>{f.title}<span className="sjb-team-download-count">{f.count}</span></Button>)}
      </div>
      <div className="space-y-10">{shown.map(s => {
        const expanded = shelf !== 'All' || open.includes(s.title) || s.rows.length <= FIRST;
        const visible = expanded ? s.rows : s.rows.slice(0, FIRST);
        return <section key={s.title} aria-label={s.title}>
          <div className="sjb-team-download-shelf mb-4 flex flex-wrap items-center justify-between gap-3 pb-3">
            <h3>{s.title} <span className="sjb-team-download-count">{s.rows.length}</span></h3>
            <AssetGroupSelect ids={s.rows.map(r => r.asset.id)} label={s.title} />
          </div>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{visible.map(({ asset, sizeLabel }) => {
            const title = name(asset.label);
            return <li key={asset.id} className="sjb-team-download flex min-w-0 flex-col overflow-hidden rounded-md">
              <div className="sjb-team-download-thumb relative aspect-[4/3] overflow-hidden p-3">
                {asset.preview ? <img src={asset.preview} alt="" loading="lazy" className="size-full object-contain" /> : <Download aria-hidden className="m-auto size-8" />}
                <span className="sjb-team-download-format absolute left-2 top-2">{format(asset.file)}</span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-3">
                <h4 className="break-words text-sm font-semibold leading-snug">{title}</h4>
                {!/not recorded/i.test(sizeLabel) && <p className="text-xs text-muted-foreground">{sizeLabel}</p>}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-1 [&>label]:mb-0">
                  <AssetSelect id={asset.id} label={title} />
                  <Button asChild size="sm" variant="outline"><a href={asset.url} download={asset.file} aria-label={`Download ${title}`}><Download aria-hidden />Download</a></Button>
                </div>
              </div>
            </li>;
          })}</ul>
          {!expanded && <Button variant="outline" className="mt-4" onClick={() => setOpen(o => [...o, s.title])}>Show all {s.rows.length}</Button>}
        </section>;
      })}</div>
  </AssetSelectionProvider></div>;
}
