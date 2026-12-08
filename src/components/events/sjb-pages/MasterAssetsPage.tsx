import { useEffect, useMemo, useRef, useState } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Download, ArrowLeft, Search, Maximize2, X, ArrowRight } from 'lucide-react';
import { Button, Input } from '@/design-system/element';
import { SjbShell, SjbLink } from '../SjbShare';
import { SJB_MASTER_ASSET_ZIP, SJB_ILLUSTRATOR_PIECE_ZIP } from '@/lib/sjb-master-assets';
import { SJB_COMPONENT_PACK } from '@/lib/san-juan-logo-construction';
import { SJB_DEVELOPMENT_SETS } from '@/lib/sjb-development-imagery';
import { SJB_RECENT_CANVA } from '@/lib/sjb-recent-canva';
import { SJB_SET5_PACKS } from '@/lib/sjb-set5-assets';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { SJB_VARSITY_ALL_PSD_URL } from '@/lib/sjb-social-varsity';
import { AssetSelectionProvider, AssetSelect, AssetGroupSelect } from './AssetSelection';
import { sjbMasterAssets, type SjbSelectableAsset } from '@/lib/sjb-asset-selection';

const groups = [
  { id: 'Illustrator-originals', name: 'Illustrator originals', note: 'The supplied live files', zip: '' },
  { id: 'Marketing-gift-sources', name: 'Giveaway cards · Editable sources', note: 'Six layered English and Spanish SVGs from the existing curated public handoff. Print PDFs, booth records and redemption logs are excluded.', zip: '' },
  { id: 'Marketing-varsity-sources', name: 'Varsity Print · Layered sources', note: 'The complete Cream PSD set and ten individual source packages. White has public Canva masters but no supplied PSD set.', zip: SJB_VARSITY_ALL_PSD_URL },
  { id: 'Marketing-set5', name: 'Set 5 · Reusable marketing artwork', note: `Finished designs, backgrounds, movable objects, motion effects and layered artwork. Persisted deletions stay excluded. Existing packs: ${SJB_SET5_PACKS.map(pack => pack.title).join('; ')}.`, zip: '' },
  { id: 'Marketing-selected-billboards', name: 'Selected digital billboards', note: 'The seven active screenshot-selected campaign designs. Cleaned PNG artwork only; no Canva edit links, roadside mockups or legacy placeholder designs.', zip: '' },
  { id: 'Marketing-email-banners', name: 'Email banners · Finished designs', note: 'Twelve current 800 × 350 px Canva page exports, preserving each page’s actual language and exact saved pixels.', zip: '' },
  ...SJB_RECENT_CANVA.map(design => ({ id: `Marketing-${design.id}`, name: design.title, note: `${design.kind} · ${design.size}. Saved metadata-clean PNG pages from the live design; flattened exports, not editable Canva masters or print approval.`, zip: '' })),
  { id: 'Illustrator-extracts', name: 'Vectors & sign details', note: 'Flags, lettering & signage', zip: SJB_ILLUSTRATOR_PIECE_ZIP },
  { id: 'Logo-reference', name: 'Logo construction', note: 'Exact source shapes · reference', zip: SJB_COMPONENT_PACK },
  ...SJB_DEVELOPMENT_SETS.map(set => ({ id: `Social-${set.id}`, name: set.title, note: set.note, zip: set.zip })),
];
const FORMAT_LABELS: Record<string, string> = { ai: 'Illustrator AI', jpg: 'JPG images', png: 'PNG images', svg: 'SVG vectors', webp: 'WebP images', zip: 'Source ZIPs' };

export function MasterAssetsPage() {
  const { data: removedSet5 } = useSuspenseQuery(set5RemovalsOptions);
  const assets = useMemo(() => sjbMasterAssets(removedSet5), [removedSet5]);
  const previews = useMemo(() => new Map(assets.map(asset => [asset.id, asset.preview])), [assets]);
  const availableGroups = useMemo(() => groups.filter(group => assets.some(asset => asset.group === group.id)), [assets]);
  const [group, setGroup] = useState('all');
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState('all');
  const [limit, setLimit] = useState(60);
  const [selected, setSelected] = useState<SjbSelectableAsset | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLElement>(null);
  useEffect(() => { if (selected) dialog.current?.showModal(); else dialog.current?.close(); }, [selected]);
  const visible = assets.filter(asset => (group === 'all' || asset.group === group) && (format === 'all' || asset.file.toLowerCase().endsWith(`.${format}`)) && `${asset.label} ${asset.source} ${availableGroups.find(item => item.id === asset.group)?.name}`.toLowerCase().includes(search.toLowerCase().trim()));
  const current = availableGroups.find(item => item.id === group);
  const formats = [...new Set(assets.map(asset => asset.file.split('.').pop()?.toLowerCase() ?? ''))].filter(Boolean).sort();
  const shown = visible.slice(0, limit);
  function choose(id: string) { setGroup(id); setFormat('all'); setLimit(60); results.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  return <SjbShell><main className="mx-auto max-w-7xl px-5 py-6 text-foreground sm:px-8">
    <SjbLink page="kit" className="inline-flex items-center gap-2 text-sm"><ArrowLeft className="size-4" />Brand kit</SjbLink>
    <header className="my-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-bold sm:text-4xl">San Juan Bowl · Master assets</h1><p className="mt-2 text-sm text-muted-foreground">Live sources, marketing designs and reusable artwork. One visual collection.</p></div><Button asChild><a href={SJB_MASTER_ASSET_ZIP} download="san-juan-bowl-master-assets.zip"><Download />Core asset ZIP</a></Button></header>
    <nav aria-label="Visual asset collections" className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {availableGroups.map(item => { const collection = assets.filter(asset => asset.group === item.id); const cover = collection.find(asset => /bowl logo|bowl shield|frame|complete artboard|badge and scene/i.test(asset.label)) ?? collection.find(asset => /badge-scene/i.test(asset.id)) ?? collection[0]; return <Button key={item.id} variant="outline" onClick={() => choose(item.id)} aria-pressed={group === item.id} className={`group block h-auto min-w-0 overflow-hidden rounded-md p-0 text-left whitespace-normal ${group === item.id ? 'ring-2 ring-primary' : ''}`}>
        <span className="relative flex h-36 items-center justify-center overflow-hidden bg-muted p-3 sm:h-44">{cover && <img src={previews.get(cover.id)} alt={item.name} className="h-full max-w-full object-contain transition-transform group-hover:scale-105 motion-reduce:transition-none" loading="lazy" />}</span>
        <span className="flex items-center justify-between gap-2 p-3"><span className="min-w-0"><span className="block text-sm font-bold">{item.name}</span><span className="mt-1 block text-xs font-normal text-muted-foreground">{collection.length} assets</span></span><ArrowRight className="size-4 shrink-0" /></span>
      </Button>; })}
    </nav>
    <AssetSelectionProvider assets={assets}>
      <section ref={results} id="asset-gallery" className="scroll-mt-44" aria-labelledby="gallery-title">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="gallery-title" className="text-2xl font-bold">{current?.name ?? 'All assets'}</h2><p className="mt-1 text-xs text-muted-foreground">{visible.length} results · Original files, not print approval</p></div><div className="flex flex-wrap gap-2">{group !== 'all' && <Button variant="ghost" size="sm" onClick={() => setGroup('all')}>All collections</Button>}<AssetGroupSelect ids={visible.map(asset => asset.id)} label="visible assets" />{current?.zip && <Button asChild variant="outline" size="sm"><a href={current.zip} download={`${current.id}.zip`}><Download />Collection ZIP</a></Button>}</div></div>
        <div className="my-5 flex flex-wrap items-end gap-3"><div className="relative min-w-0 flex-1"><label htmlFor="asset-search" className="mb-1 block text-sm font-medium">Search artwork</label><Search className="absolute bottom-3 left-3 size-4 text-muted-foreground" /><Input id="asset-search" value={search} onChange={event => { setSearch(event.target.value); setLimit(60); }} placeholder="Giveaway, posters, palms, frames…" className="pl-9" /></div><label className="grid gap-1 text-sm font-medium" htmlFor="asset-format">File type<select id="asset-format" value={format} onChange={event => { setFormat(event.target.value); setLimit(60); }} className="h-10 rounded-md border border-input bg-background px-3"><option value="all">All files</option>{formats.map(extension => <option key={extension} value={extension}>{FORMAT_LABELS[extension] ?? `${extension.toUpperCase()} files`}</option>)}</select></label></div>
        {current && <details className="mb-5 text-sm text-muted-foreground"><summary className="cursor-pointer font-medium">Source & usage notes</summary><p className="mt-2">{current.note}</p></details>}
        {!visible.length && <div className="py-16 text-center"><p>No artwork matches this selection.</p><Button variant="link" onClick={() => { setSearch(''); setFormat('all'); setGroup('all'); setLimit(60); }}>Reset filters</Button></div>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map(asset => <article key={asset.id} className="min-w-0 overflow-hidden rounded-md border border-border bg-background">
          <Button variant="ghost" onClick={() => setSelected(asset)} aria-label={`Preview ${asset.label}`} className="relative flex h-56 w-full items-center justify-center rounded-none bg-muted p-4"><img src={previews.get(asset.id)} alt={asset.label} loading="lazy" className="max-h-full max-w-full object-contain" /><Maximize2 className="absolute right-3 bottom-3 size-4 text-foreground" /></Button>
          <div className="p-4"><AssetSelect id={asset.id} label={asset.label} /><h3 className="break-words text-sm font-bold">{asset.label}</h3><p className="mt-1 text-xs text-muted-foreground">{asset.file.split('.').pop()?.toUpperCase()} · {availableGroups.find(item => item.id === asset.group)?.name}</p><Button asChild variant="outline" size="sm" className="mt-3"><a href={asset.url} download={asset.file}><Download />Download file</a></Button></div>
        </article>)}</div>
        {shown.length < visible.length && <div className="mt-6 text-center"><Button variant="outline" onClick={() => setLimit(currentLimit => currentLimit + 60)}>Show 60 more · {visible.length - shown.length} remaining</Button></div>}
      </section>
      <p className="my-8 border-t border-border pt-4 text-xs text-muted-foreground">Supplied originals remain unchanged. Fused artwork stays fused. Logo construction pieces are references, not permission to restyle logos. Restricted stock and artist originals, numbered certificate print PDFs, booth/redemption records and private Canva edit links are excluded. The core ZIP retains its issued contents; use Select all for a current custom pack.</p>
      <dialog ref={dialog} onClose={() => setSelected(null)} onCancel={() => setSelected(null)} aria-labelledby="asset-preview-title" className="fixed inset-0 m-auto max-h-[92dvh] w-[min(1000px,94vw)] overflow-auto rounded-md border border-border bg-background p-5 text-foreground shadow-xl backdrop:bg-foreground/60">{selected && <><div className="mb-4 flex justify-between gap-3"><div><h2 id="asset-preview-title" className="text-xl font-bold">{selected.label}</h2><p className="mt-1 text-xs text-muted-foreground">{selected.source}</p></div><Button variant="ghost" size="icon" aria-label="Close artwork preview" onClick={() => setSelected(null)}><X /></Button></div><div className="flex h-[50dvh] items-center justify-center bg-muted p-4"><img src={selected.preview} alt={selected.label} className="max-h-full max-w-full object-contain" /></div><p className="my-4 text-sm text-muted-foreground">{selected.note}</p><AssetSelect id={selected.id} label={`preview · ${selected.label}`} /><Button asChild><a href={selected.url} download={selected.file}><Download />Download original file</a></Button></>}</dialog>
    </AssetSelectionProvider>
  </main></SjbShell>;
}
