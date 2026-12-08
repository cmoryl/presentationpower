import { useEffect, useRef, useState } from 'react';
import { Download, ArrowLeft, Search, Maximize2, X, ArrowRight } from 'lucide-react';
import { Button, Input } from '@/design-system/element';
import { SjbShell, SjbLink } from '../SjbShare';
import { SJB_MASTER_ASSET_ZIP, SJB_ILLUSTRATOR_PIECE_ZIP, SJB_ILLUSTRATOR_PIECES } from '@/lib/sjb-master-assets';
import { SJB_COMPONENTS, SJB_COMPONENT_PACK } from '@/lib/san-juan-logo-construction';
import { SJB_DEVELOPMENT_SETS } from '@/lib/sjb-development-imagery';
import { AssetSelectionProvider, AssetSelect, AssetGroupSelect } from './AssetSelection';
import { SJB_SELECTABLE_ASSETS, type SjbSelectableAsset } from '@/lib/sjb-asset-selection';

const originals = ['flags-artboard-1-v2', 'tailgate-artboard-1-v2', 'lanyards-artboard-1-v2', 'lettering-artboard-1-v2'];
const previews = new Map<string, string>([
  ...SJB_ILLUSTRATOR_PIECES.map(p => [p.id, p.image] as [string, string]),
  ...SJB_COMPONENTS.map(p => [`logo-${p.id}`, p.url] as [string, string]),
  ...SJB_DEVELOPMENT_SETS.flatMap(s => s.images.map(i => [`${s.id}/${i.file}`, i.preview] as [string, string])),
  ...SJB_SELECTABLE_ASSETS.filter(a => a.group === 'Illustrator-originals').map((a, i) => [a.id, SJB_ILLUSTRATOR_PIECES.find(p => p.id === originals[i])?.image ?? ''] as [string, string]),
]);
const groups = [
  { id: 'Illustrator-originals', name: 'Illustrator originals', note: 'The supplied live files', zip: '' },
  { id: 'Illustrator-extracts', name: 'Vectors & sign details', note: 'Flags, lettering & signage', zip: SJB_ILLUSTRATOR_PIECE_ZIP },
  { id: 'Logo-reference', name: 'Logo construction', note: 'Exact source shapes · reference', zip: SJB_COMPONENT_PACK },
  ...SJB_DEVELOPMENT_SETS.map(s => ({ id: `Social-${s.id}`, name: s.title, note: s.note, zip: s.zip })),
];
export function MasterAssetsPage() {
  const [group, setGroup] = useState('all');
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState('all');
  const [selected, setSelected] = useState<SjbSelectableAsset | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLElement>(null);
  useEffect(() => { if (selected) dialog.current?.showModal(); else dialog.current?.close(); }, [selected]);
  const visible = SJB_SELECTABLE_ASSETS.filter(a => (group === 'all' || a.group === group) && (format === 'all' || a.file.endsWith(`.${format}`)) && `${a.label} ${a.source} ${groups.find(g => g.id === a.group)?.name}`.toLowerCase().includes(search.toLowerCase().trim()));
  const current = groups.find(g => g.id === group);
  function choose(id: string) { setGroup(id); results.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  return <SjbShell><main className="mx-auto max-w-7xl px-5 py-6 text-foreground sm:px-8">
    <SjbLink page="kit" className="inline-flex items-center gap-2 text-sm"><ArrowLeft className="size-4" />Brand kit</SjbLink>
    <header className="my-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-bold sm:text-4xl">San Juan Bowl · Master assets</h1><p className="mt-2 text-sm text-muted-foreground">Original artwork. Reusable pieces. One collection.</p></div><Button asChild><a href={SJB_MASTER_ASSET_ZIP} download="san-juan-bowl-master-assets.zip"><Download />Master asset ZIP</a></Button></header>
    <nav aria-label="Visual asset collections" className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {groups.map(g => { const assets = SJB_SELECTABLE_ASSETS.filter(a => a.group === g.id); const cover = assets.find(a => /bowl logo|bowl shield|frame|complete artboard|badge and scene/i.test(a.label)) ?? assets.find(a => /badge-scene/i.test(a.id)) ?? assets[0]; return <Button key={g.id} variant="outline" onClick={() => choose(g.id)} aria-pressed={group === g.id} className={`group block h-auto min-w-0 overflow-hidden rounded-md p-0 text-left whitespace-normal ${group === g.id ? 'ring-2 ring-primary' : ''}`}>
        <span className="relative flex h-36 items-center justify-center overflow-hidden bg-muted p-3 sm:h-44">{cover && <img src={previews.get(cover.id)} alt={g.name} className="h-full max-w-full object-contain transition-transform group-hover:scale-105 motion-reduce:transition-none" loading="lazy" />}</span>
        <span className="flex items-center justify-between gap-2 p-3"><span className="min-w-0"><span className="block text-sm font-bold">{g.name}</span><span className="mt-1 block text-xs font-normal text-muted-foreground">{assets.length} assets</span></span><ArrowRight className="size-4 shrink-0" /></span>
      </Button>; })}
    </nav>
    <AssetSelectionProvider>
      <section ref={results} id="asset-gallery" className="scroll-mt-44" aria-labelledby="gallery-title">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="gallery-title" className="text-2xl font-bold">{current?.name ?? 'All assets'}</h2><p className="mt-1 text-xs text-muted-foreground">{visible.length} results · Original files, not print approval</p></div><div className="flex flex-wrap gap-2">{group !== 'all' && <Button variant="ghost" size="sm" onClick={() => setGroup('all')}>All collections</Button>}<AssetGroupSelect ids={visible.map(a => a.id)} label="visible assets" />{current?.zip && <Button asChild variant="outline" size="sm"><a href={current.zip} download={`${current.id}.zip`}><Download />Collection ZIP</a></Button>}</div></div>
        <div className="my-5 flex flex-wrap items-end gap-3"><div className="relative min-w-0 flex-1"><label htmlFor="asset-search" className="mb-1 block text-sm font-medium">Search artwork</label><Search className="absolute bottom-3 left-3 size-4 text-muted-foreground" /><Input id="asset-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Palms, frames, flags…" className="pl-9" /></div><label className="grid gap-1 text-sm font-medium" htmlFor="asset-format">File type<select id="asset-format" value={format} onChange={e => setFormat(e.target.value)} className="h-10 rounded-md border border-input bg-background px-3"><option value="all">All files</option><option value="svg">SVG vectors</option><option value="png">PNG imagery</option><option value="ai">Illustrator AI</option></select></label></div>
        {current && <details className="mb-5 text-sm text-muted-foreground"><summary className="cursor-pointer font-medium">Source & usage notes</summary><p className="mt-2">{current.note}</p></details>}
        {!visible.length && <div className="py-16 text-center"><p>No artwork matches this selection.</p><Button variant="link" onClick={() => { setSearch(''); setFormat('all'); setGroup('all'); }}>Reset filters</Button></div>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visible.map(a => <article key={a.id} className="min-w-0 overflow-hidden rounded-md border border-border bg-background">
          <Button variant="ghost" onClick={() => setSelected(a)} aria-label={`Preview ${a.label}`} className="relative flex h-56 w-full items-center justify-center rounded-none bg-muted p-4"><img src={previews.get(a.id)} alt={a.label} loading="lazy" className="max-h-full max-w-full object-contain" /><Maximize2 className="absolute right-3 bottom-3 size-4 text-foreground" /></Button>
          <div className="p-4"><AssetSelect id={a.id} label={a.label} /><h3 className="break-words text-sm font-bold">{a.label}</h3><p className="mt-1 text-xs text-muted-foreground">{a.file.split('.').pop()?.toUpperCase()} · {groups.find(g => g.id === a.group)?.name}</p><Button asChild variant="outline" size="sm" className="mt-3"><a href={a.url} download={a.file}><Download />Download file</a></Button></div>
        </article>)}</div>
      </section>
      <p className="my-8 border-t border-border pt-4 text-xs text-muted-foreground">Supplied originals remain unchanged. Fused artwork stays fused. Logo construction pieces are references, not permission to restyle logos. Restricted stock, artist originals, unstamped certificates and private records are excluded.</p>
      <dialog ref={dialog} onClose={() => setSelected(null)} onCancel={() => setSelected(null)} aria-labelledby="asset-preview-title" className="fixed inset-0 m-auto max-h-[92dvh] w-[min(1000px,94vw)] overflow-auto rounded-md border border-border bg-background p-5 text-foreground shadow-xl backdrop:bg-foreground/60">{selected && <><div className="mb-4 flex justify-between gap-3"><div><h2 id="asset-preview-title" className="text-xl font-bold">{selected.label}</h2><p className="mt-1 text-xs text-muted-foreground">{selected.source}</p></div><Button variant="ghost" size="icon" aria-label="Close artwork preview" onClick={() => setSelected(null)}><X /></Button></div><div className="flex h-[50dvh] items-center justify-center bg-muted p-4"><img src={selected.file.endsWith('.ai') ? previews.get(selected.id) : selected.url} alt={selected.label} className="max-h-full max-w-full object-contain" /></div><p className="my-4 text-sm text-muted-foreground">{selected.note}</p><AssetSelect id={selected.id} label={`preview · ${selected.label}`} /><Button asChild><a href={selected.url} download={selected.file}><Download />Download original file</a></Button></>}</dialog>
    </AssetSelectionProvider>
  </main></SjbShell>;
}
