import { useState } from 'react';
import { Download, ExternalLink, FolderOpen, Search } from 'lucide-react';
import { Button, Input } from '@/design-system/element';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbShare } from './SjbShare';
import nativePdf from '@/assets/sjb/illustrator-live-files.pdf.asset.json';
import masterPdf from '@/assets/sjb/master-designer-downloads-v12.pdf.asset.json';
import { filterSjbDesignerFiles, sjbDesignerFilesForAccess } from '@/lib/sjb-designer-files';

export function SjbDesignerLiveFiles() {
  const share = useSjbShare();
  const userId = useSessionUser();
  const [area, setArea] = useState('All files');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(12);
  const files = sjbDesignerFilesForAccess(share, userId);
  const internal = !share && Boolean(userId);
  if (!files.length) return null;
  const visible = filterSjbDesignerFiles(files, area, search);
  const areas = ['All files', ...new Set(files.map(file => file.area))];
  return (
    <section id="bowl-designer-live-files" className="scroll-mt-48 space-y-5 border-t border-border pt-6 text-foreground" aria-labelledby="designer-live-files-heading" data-export-ignore="true">
      <header>
        <p className="flex items-center gap-2 text-sm text-muted-foreground"><FolderOpen className="size-4" /> Designer handoff · {internal ? 'Live sources & public downloads' : 'Public source downloads'}</p>
        <h2 id="designer-live-files-heading" className="mt-2 text-2xl font-semibold">Designer files · {internal ? 'live sources' : 'source downloads'}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{internal
          ? 'Latest registered sources, original layered files and live Canva masters. Saved previews are snapshots, not a new Canva check. Duplicate the live master before adapting; preserve the original.'
          : 'No Canva access is needed. Import a PowerPoint (.pptx) into Canva to make your own editable copy. Illustrator packages contain editable SVG vector editions, not native AI files. Saved previews are snapshots; confirm current artwork, vendor specifications and approvals before use.'}</p>
        <p className="mt-2 text-sm text-muted-foreground">TransPerfect authors or signs off campaign expression. Supplied badge artwork stays unchanged; printer and artist approval remain separate. Always work from a copy and preserve the original.</p>
        <Button asChild variant="outline" className="mt-3"><a href={masterPdf.url} download><Download className="size-4" /> Master download PDF · previews + file links</a></Button>
        <Button asChild variant="outline" className="mt-3 ml-2"><a href={nativePdf.url} download><Download className="size-4" /> Illustrator live files PDF · agency list</a></Button>
      </header>
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" />
        <Input aria-label="Search designer files" placeholder="Search designs or file formats" className="pl-9" value={search} onChange={event => { setSearch(event.target.value); setLimit(12); }} />
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Designer file categories">
        {areas.map(value => <Button key={value} variant={area === value ? 'default' : 'outline'} size="sm" aria-pressed={area === value} onClick={() => { setArea(value); setLimit(12); }}>{value}</Button>)}
      </div>
      <p className="text-sm text-muted-foreground" role="status">{visible.length} source sets{area !== 'All files' ? ` · ${area}` : ''}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.slice(0, limit).map(file => (
          <article key={file.id} className="min-w-0 overflow-hidden rounded-md border border-border bg-background">
            <div className="flex aspect-[4/3] items-center justify-center border-b border-border bg-muted p-3">
              {file.image ? <img loading="lazy" src={file.image} alt={file.title} className="h-full w-full object-contain" /> : <FolderOpen className="size-12 text-muted-foreground" aria-hidden="true" />}
            </div>
            <div className="space-y-3 p-4">
              <p className="text-xs font-medium text-muted-foreground">{file.state}{file.updated && <> · <time dateTime={file.updated}>{file.updated}</time></>}</p>
              <h3 className="break-words text-base font-semibold">{file.title}</h3>
              <p className="text-sm text-muted-foreground">{file.note}</p>
              <details>
                <summary className="cursor-pointer text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">Sources &amp; downloads ({file.files.length})</summary>
                <ul className="mt-3 space-y-2">
                  {file.files.map(link => <li key={link.url}><Button asChild variant="outline" size="sm" className="h-auto min-h-9 w-full justify-start whitespace-normal py-2 text-left"><a href={link.url} target={link.kind === 'canva' ? '_blank' : undefined} rel="noreferrer" download={link.kind !== 'canva'}>{link.kind === 'canva' ? <ExternalLink className="size-4 shrink-0" /> : <Download className="size-4 shrink-0" />}<span className="min-w-0 break-words">{link.label}</span></a></Button></li>)}
                </ul>
              </details>
            </div>
          </article>
        ))}
      </div>
      {visible.length === 0 && <p className="py-6 text-sm text-muted-foreground">No source sets match this search.</p>}
      {visible.length > limit && <Button variant="outline" onClick={() => setLimit(visible.length)}>Show all {visible.length} source sets</Button>}
      {(search || area !== 'All files') && <Button variant="ghost" onClick={() => { setSearch(''); setArea('All files'); setLimit(12); }}>Clear filters</Button>}
    </section>
  );
}