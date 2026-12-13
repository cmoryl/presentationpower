import { sjbLanguageFirst, useSjbLang } from '@/lib/sjb-language';
import { useLocation } from '@tanstack/react-router';
import { useSessionUser } from '@/hooks/use-session-user';
import { SJB_ASSET_INDEX, SJB_ASSET_AREAS, SJB_ASSET_STATUSES, SJB_ASSET_KINDS, indexedMasterAssets, filterBowlAssets } from '@/lib/sjb-asset-index';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Download, ArrowLeft, Search, Maximize2, X, ArrowRight, Files, RotateCcw } from 'lucide-react';
import { Button, Input, Badge } from '@/design-system/element';
import { SjbShell, SjbLink, useSjbShare } from '../SjbShare';
import { SJB_MASTER_ASSET_ZIP, SJB_ILLUSTRATOR_PIECE_ZIP } from '@/lib/sjb-master-assets';
import { SJB_COMPONENT_PACK } from '@/lib/san-juan-logo-construction';
import { SJB_DEVELOPMENT_SETS } from '@/lib/sjb-development-imagery';
import { SJB_RECENT_CANVA } from '@/lib/sjb-recent-canva';
import { SJB_SET5_PACKS } from '@/lib/sjb-set5-assets';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
import { updateMasterAssetRemovals } from '@/lib/sjb-master-asset-removals.functions';
import { useIsAdmin } from '@/hooks/use-is-admin';
import { SjbNotForRelease } from './SjbNotForRelease';
import { SJB_FRESNO_ACTION_ZIP, SJB_FRESNO_ACTION_PERMISSION } from '@/lib/sjb-fresno-action';
import { AssetSelectionProvider, AssetSelect, AssetGroupSelect } from './AssetSelection';
import { UnfiledAssets } from './UnfiledAssets';
import { AreaAssetStrip } from './AreaAssetStrip';
import { ComicBurstSet } from './ComicBurstSet';
import { groupSjbArtwork, sjbMasterAssets, type SjbArtworkGroup } from '@/lib/sjb-asset-selection';

const groups = [
  { id: 'Sonesta-screen', name: 'Sonesta hotel · Large screen', note: '3840 × 864 still artwork and editable vector review. In progress · Not for release. Separate from released elevator panels.', zip: '' },
  { id: 'App-backgrounds', name: 'App · Cover & splash backgrounds', note: 'Updated live Canva artwork, refreshed December 10: exact 800 × 512 cover and 430 × 932 splash PNGs.', zip: '' },
  { id: 'Brand-burst', name: 'Comic burst · Reusable graphic device', note: 'Editable vector with a transparent background plus flattened PNG previews. A graphic device, not a logo: approved marks, clear space and colour rules are unchanged.', zip: '' },
  { id: 'Team-announcements', name: 'Team announcement · Current posts', note: 'The three current 1080 × 1080 Canva announcement pages, refreshed December 9. The same cleaned PNGs appear in Socials and downloads.', zip: '' },
  { id: 'Team-fresno-action', name: 'Fresno State · Player action photos', note: SJB_FRESNO_ACTION_PERMISSION.note, zip: SJB_FRESNO_ACTION_ZIP },
  { id: 'Tailgate-entry-final', name: 'Tailgate entry areas · Final print files', note: 'Final December 12 files: VIP entrance header, barricade cover, the ENTRADA entrance portal in two versions and the photo-op wall, with the proof sheet and print notes. Portal version, finishing and the wall\'s printed face are still to be confirmed with the vendor.', zip: '' },
  { id: 'Tailgate-stage-final', name: 'Tailgate stage · Final print files', note: 'Final December 12 files: four strips, two team pennants, lower front and top badge, with the proof sheet and print notes. Bleed and pennant/front sizes are still to be confirmed with the vendor.', zip: '' },
  { id: 'Signage-current', name: 'Signage · Current banners, flags & wayfinding', note: 'Current supplied banner, December 8 football wayfinding PDFs, feather flags and bus-window proofs/package. Original files are unchanged; no new print approval implied.', zip: '' },
  { id: 'Table-wraps', name: 'Signage · Tables & registration', note: 'Current supplied main/side table wraps and five registration styles: three supplied originals plus two released diagonal styles with editable SVGs. Original PDFs unchanged.', zip: '' },
  { id: 'Signage-review', name: 'Signage · White banner review', note: 'Separate test adaptation; not approved production artwork. Enable Show tests, superseded and archive to inspect it.', zip: '' },
  { id: 'Team-helmets', name: 'Team helmets · Cut-outs', note: 'Transparent Fresno State and South Alabama helmet PNGs supplied December 8, plus a two-helmet pair. Illustrative artwork; no separate school approval is recorded.', zip: '' },
  { id: 'Team-logo-sources', name: 'Team logos · Current & alternates', note: 'TransPerfect’s December 8 primary Fresno State Bulldog and full South Alabama Jaguars lockup, editable vectors, supplied alternates and clearly labelled earlier originals. No separate school approval is recorded.', zip: '' },
  { id: 'Illustrator-originals', name: 'Illustrator originals', note: 'The supplied live files', zip: '' },
  { id: 'Marketing-gift-examples', name: 'Giveaway cards · VOID examples', note: 'Examples only — not redeemable. Live files are not available on request. Editable sources, print PDFs, booth records and redemption logs are excluded.', zip: '' },
  { id: 'Marketing-set5', name: 'Set 5 · Reusable marketing artwork', note: `Finished designs, backgrounds, movable objects, motion effects and layered artwork. Persisted deletions stay excluded. Existing packs: ${SJB_SET5_PACKS.map(pack => pack.title).join('; ')}.`, zip: '' },
  { id: 'Marketing-myke-towers', name: 'Myke Towers · In progress · Not for release', note: 'In progress · Not for release. Source photograph and twelve halftime adaptations are review assets, not released campaign artwork.', zip: '' },
  { id: 'Marketing-selected-billboards', name: 'Selected digital billboards', note: 'The seven active screenshot-selected campaign designs. Cleaned PNG artwork only; no Canva edit links, roadside mockups or legacy placeholder designs.', zip: '' },
  { id: 'Marketing-email-banners', name: 'Email banners · Finished designs', note: 'Twelve current 800 × 350 px Canva page exports, preserving each page’s actual language and exact saved pixels.', zip: '' },
  ...SJB_RECENT_CANVA.map(design => ({ id: `Marketing-${design.id}`, name: design.title, note: `${design.kind} · ${design.size}. Saved metadata-clean PNG pages from the live design; flattened exports, not editable Canva masters or print approval.`, zip: '' })),
  { id: 'Illustrator-extracts', name: 'Vectors & sign details', note: 'Flags, lettering & signage', zip: SJB_ILLUSTRATOR_PIECE_ZIP },
  { id: 'Logo-reference', name: 'Logo construction', note: 'Exact source shapes · reference', zip: SJB_COMPONENT_PACK },
  ...SJB_DEVELOPMENT_SETS.map(set => ({ id: `Social-${set.id}`, name: set.title, note: set.note, zip: set.zip })),
];
const FORMAT_LABELS: Record<string, string> = { ai: 'Illustrator AI', jpg: 'JPG images', pdf: 'PDF documents', png: 'PNG images', svg: 'SVG vectors', webp: 'WebP images', zip: 'Source ZIPs' };
const extension = (file: string) => file.split('.').pop()?.toUpperCase() ?? 'FILE';

export function MasterAssetsPage() {
  const { data: removedSet5 } = useSuspenseQuery(set5RemovalsOptions);
  const { data: removedMaster } = useSuspenseQuery(masterAssetRemovalsOptions);
  const isAdmin = useIsAdmin();
  const queryClient = useQueryClient();
  const updateRemovals = useServerFn(updateMasterAssetRemovals);
  const [restoreBusy, setRestoreBusy] = useState(false);
  const [restoreError, setRestoreError] = useState('');
  const location = useLocation();
  const [area, setArea] = useState(() => new URLSearchParams(location.searchStr).get('area') ?? 'all');
  useEffect(() => { setArea(new URLSearchParams(location.searchStr).get('area') ?? 'all'); }, [location.searchStr]);
  const [status, setStatus] = useState('all');
  const [kind, setKind] = useState('all');
  const [language, setLanguage] = useState('all');
  const [showArchive, setShowArchive] = useState(false);
  const [showUnfiled, setShowUnfiled] = useState(false);
  const user = useSessionUser(); const share = useSjbShare();
  const catalogue = useMemo(() => sjbMasterAssets(removedSet5, removedMaster), [removedSet5, removedMaster]);
  const rows = indexedMasterAssets(catalogue, Boolean(user), share, isAdmin).filter(asset => !removedMaster.includes(asset.id));
  const indexed = new Map(SJB_ASSET_INDEX.map(asset => [asset.url, asset]));
  const assets = rows.map(asset => asset.original);
  const removedAssets = useMemo(() => {
    const removed = new Set(removedMaster);
    return sjbMasterAssets(removedSet5).filter(asset => removed.has(asset.id));
  }, [removedSet5, removedMaster]);
  const siteLang = useSjbLang();
  const filteredAssets = sjbLanguageFirst(assets.filter(asset => { const row = indexed.get(asset.url); return !row || filterBowlAssets([row], { area, status, kind, language, showArchive }).length > 0; }), siteLang, asset => { const declared = indexed.get(asset.url)?.language; return declared === 'ES' ? 'es' : declared === 'EN' ? 'en' : null; });
  const artwork = groupSjbArtwork(filteredAssets);
  const extraGroups = [...new Set(assets.map(asset => asset.group))].filter(id => !groups.some(group => group.id === id)).map(id => ({ id, name: id.replace(/^Area-/, ''), note: 'Existing area registry · Original files and release restrictions unchanged.', zip: '' }));
  const availableGroups = [...groups, ...extraGroups].filter(group => filteredAssets.some(asset => asset.group === group.id));
  const [group, setGroup] = useState('all');
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState('all');
  const [limit, setLimit] = useState(60);
  const [selected, setSelected] = useState<SjbArtworkGroup | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLElement>(null);
  useEffect(() => { if (selected) dialog.current?.showModal(); else dialog.current?.close(); }, [selected]);
  const visible = artwork.filter(item => group === 'all' || item.assets.some(asset => asset.group === group)).filter(item => {
    const text = item.assets.flatMap(asset => [asset.label, asset.source, availableGroups.find(entry => entry.id === asset.group)?.name ?? '']).join(' ').toLowerCase();
    return text.includes(search.toLowerCase().trim());
  }).flatMap(item => {
    const matches = format === 'all' ? item.assets : item.assets.filter(asset => asset.file.toLowerCase().endsWith(`.${format}`));
    const primary = matches[0];
    return primary ? [{ ...item, primary, assets: matches }] : [];
  });
  const visibleFiles = visible.flatMap(item => item.assets);
  const current = availableGroups.find(item => item.id === group);
  const formats = [...new Set(assets.map(asset => asset.file.split('.').pop()?.toLowerCase() ?? ''))].filter(Boolean).sort();
  const shown = visible.slice(0, limit);
  const usedCovers = new Set<string>();
  const collectionCards = availableGroups.map(item => {
    const collection = filteredAssets.filter(asset => asset.group === item.id);
    const preferred = (siteLang === 'es' ? collection.find(asset => indexed.get(asset.url)?.language === 'ES' && /complete artboard|badge and scene|frame/i.test(asset.label)) : undefined) ?? collection.find(asset => /complete artboard|badge and scene|frame/i.test(asset.label)) ?? collection[0];
    const cover = collection.find(asset => !usedCovers.has(asset.preview)) ?? preferred;
    if (cover) usedCovers.add(cover.preview);
    return { item, collection, cover, uniqueArtwork: groupSjbArtwork(collection).length };
  });
  async function changeRemovals(ids: readonly string[], action: 'remove' | 'restore') {
    await updateRemovals({ data: { assetIds: [...ids], action } });
    await queryClient.invalidateQueries({ queryKey: masterAssetRemovalsOptions.queryKey });
    setSelected(null);
  }
  async function restore(ids: readonly string[]) {
    setRestoreBusy(true); setRestoreError('');
    try { await changeRemovals(ids, 'restore'); }
    catch (error) { setRestoreError(error instanceof Error ? error.message : 'The assets could not be restored.'); }
    finally { setRestoreBusy(false); }
  }
  function choose(id: string) { setGroup(id); setFormat('all'); setLimit(60); results.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  return <SjbShell><main className="mx-auto max-w-7xl px-5 py-6 text-foreground sm:px-8">
    <SjbLink page="kit" className="inline-flex items-center gap-2 text-sm"><ArrowLeft className="size-4" />Brand kit</SjbLink>
    <header className="my-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-bold sm:text-4xl">San Juan Bowl · Master assets</h1><p className="mt-2 text-sm text-muted-foreground">Matching pictures are grouped; every source, format and resolution stays available.</p></div><Button asChild><a href={SJB_MASTER_ASSET_ZIP} download="san-juan-bowl-master-assets.zip"><Download />Core asset ZIP</a></Button></header>
    {user && !share && <ComicBurstSet />}
    {SJB_ASSET_AREAS.some(value => value === area) && <AreaAssetStrip area={area as typeof SJB_ASSET_AREAS[number]} />}
    <div className="mb-5 flex flex-wrap gap-3" aria-label="Asset filters">{([['Area', area, setArea, SJB_ASSET_AREAS], ['Status', status, setStatus, SJB_ASSET_STATUSES], ['Kind', kind, setKind, SJB_ASSET_KINDS], ['Language', language, setLanguage, ['EN', 'ES', 'Bilingual', 'none']]] as const).map(([label, value, setter, choices]) => <label key={label} className="grid gap-1 text-sm">{label}<select value={value} onChange={event => setter(event.target.value)} className="max-w-full rounded-md border border-input bg-background p-2"><option value="all">{siteLang === 'es' ? ({ Area: 'Todas las áreas', Status: 'Todos los estados', Kind: 'Todos los tipos', Language: 'Todos los idiomas' } as const)[label] : `All ${label.toLowerCase()}`}</option>{choices.map(choice => <option key={choice}>{choice}</option>)}</select></label>)}<label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={showArchive} onChange={event => setShowArchive(event.target.checked)} />Show tests, superseded and archive</label></div>
    {isAdmin && user && !share && <label className="mb-4 grid w-fit gap-1 text-sm">Filing<select className="rounded-md border border-input bg-background p-2" value={showUnfiled ? 'unfiled' : 'filed'} onChange={event => setShowUnfiled(event.target.value === 'unfiled')}><option value="filed">Filed assets</option><option value="unfiled">Unfiled · Internal review</option></select></label>}
    {showUnfiled && isAdmin && user && !share && <UnfiledAssets area={area} />}
    {!showUnfiled && <><nav aria-label="Visual asset collections" className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {collectionCards.map(({ item, collection, cover, uniqueArtwork }) => <Button key={item.id} variant="outline" onClick={() => choose(item.id)} aria-pressed={group === item.id} className={`group block h-auto min-w-0 overflow-hidden rounded-md p-0 text-left whitespace-normal ${group === item.id ? 'ring-2 ring-primary' : ''}`}>
        <span className="relative flex h-36 items-center justify-center overflow-hidden bg-muted p-3 sm:h-44">{cover && <img src={cover.preview} alt={item.name} className="h-full max-w-full object-contain transition-transform group-hover:scale-105 motion-reduce:transition-none" loading="lazy" />}{collection.some(asset => indexed.get(asset.url)?.status === "In progress") && <SjbNotForRelease variant="overlay" />}</span>
        <span className="flex items-center justify-between gap-2 p-3"><span className="min-w-0"><span className="block text-sm font-bold">{item.name}</span><span className="mt-1 block text-xs font-normal text-muted-foreground">{uniqueArtwork} artwork · {collection.length} files</span></span><ArrowRight className="size-4 shrink-0" /></span>
      </Button>)}
    </nav>
    <AssetSelectionProvider assets={assets} onRemove={isAdmin ? ids => changeRemovals(ids, 'remove') : undefined}>
      <section ref={results} id="asset-gallery" className="scroll-mt-44" aria-labelledby="gallery-title">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="gallery-title" className="text-2xl font-bold">{current?.name ?? 'All assets'}</h2><p className="mt-1 text-xs text-muted-foreground">{visible.length} artwork · {visibleFiles.length} files · Original files, not print approval</p></div><div className="flex flex-wrap gap-2">{group !== 'all' && <Button variant="ghost" size="sm" onClick={() => setGroup('all')}>All collections</Button>}<AssetGroupSelect ids={visibleFiles.map(asset => asset.id)} label="visible files" />{current?.zip && <Button asChild variant="outline" size="sm"><a href={current.zip} download={`${current.id}.zip`}><Download />Collection ZIP</a></Button>}</div></div>
        <div className="my-5 flex flex-wrap items-end gap-3"><div className="relative min-w-0 flex-1"><label htmlFor="asset-search" className="mb-1 block text-sm font-medium">Search artwork</label><Search className="absolute bottom-3 left-3 size-4 text-muted-foreground" /><Input id="asset-search" value={search} onChange={event => { setSearch(event.target.value); setLimit(60); }} placeholder="Giveaway, posters, palms, frames…" className="pl-9" /></div><label className="grid gap-1 text-sm font-medium" htmlFor="asset-format">File type<select id="asset-format" value={format} onChange={event => { setFormat(event.target.value); setLimit(60); }} className="h-10 rounded-md border border-input bg-background px-3"><option value="all">All files</option>{formats.map(extensionName => <option key={extensionName} value={extensionName}>{FORMAT_LABELS[extensionName] ?? `${extensionName.toUpperCase()} files`}</option>)}</select></label></div>
        {group === 'Marketing-gift-examples' && <p className="mb-4 text-sm font-semibold">Examples only · VOID · Live files are not available on request.</p>}
        {group === 'Marketing-myke-towers' && <SjbNotForRelease className="mb-4" />}{current && <details className="mb-5 text-sm text-muted-foreground"><summary className="cursor-pointer font-medium">Source & usage notes</summary><p className="mt-2">{current.note}</p></details>}
        {!visible.length && <div className="py-16 text-center"><p>No artwork matches this selection.</p><Button variant="link" onClick={() => { setSearch(''); setFormat('all'); setGroup('all'); setLimit(60); }}>Reset filters</Button></div>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map(item => { const asset = item.primary; return <article key={item.key} className="min-w-0 overflow-hidden rounded-md border border-border bg-background">
          <Button variant="ghost" onClick={() => setSelected(item)} aria-label={`Preview ${asset.label}`} className="relative flex h-56 w-full items-center justify-center rounded-none bg-muted p-4"><img src={asset.preview} alt={asset.label} loading="lazy" className="max-h-full max-w-full object-contain" />{indexed.get(asset.url)?.status === "In progress" && <SjbNotForRelease variant="overlay" />}{item.assets.length > 1 && <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-sm bg-background px-2 py-1 text-xs font-semibold text-foreground shadow-sm"><Files className="size-3" />{item.assets.length} files</span>}<Maximize2 className="absolute right-3 bottom-3 size-4 text-foreground" /></Button>
          <div className="p-4">{item.assets.length === 1 ? <AssetSelect id={asset.id} label={asset.label} /> : <AssetGroupSelect ids={item.assets.map(file => file.id)} label={`${asset.label} files`} />}<Badge variant="outline">{indexed.get(asset.url)?.status ?? "Unlabeled"}</Badge><h3 className="break-words text-sm font-bold">{asset.label}</h3><p className="mt-1 text-xs text-muted-foreground">{extension(asset.file)} · {availableGroups.find(entry => entry.id === asset.group)?.name}</p><div className="mt-3 flex flex-wrap gap-2"><Button asChild variant="outline" size="sm"><a href={asset.url} download={asset.file}><Download />Download {extension(asset.file)}</a></Button>{item.assets.length > 1 && <Button variant="ghost" size="sm" onClick={() => setSelected(item)}>{siteLang === 'es' ? `Los ${item.assets.length} archivos` : `All ${item.assets.length} files`}</Button>}</div></div>
        </article>; })}</div>
        {shown.length < visible.length && <div className="mt-6 text-center"><Button variant="outline" onClick={() => setLimit(currentLimit => currentLimit + 60)}>Show 60 more · {visible.length - shown.length} artwork remaining</Button></div>}
      </section>
      <p className="my-8 border-t border-border pt-4 text-xs text-muted-foreground">Supplied originals remain unchanged. Fused artwork stays fused. Logo construction pieces are references, not permission to restyle logos. Restricted stock and other artist originals, numbered certificate print PDFs, booth/redemption records, private Canva edit links and the general South Alabama university guide are excluded; the Myke Towers source is included under TransPerfect’s explicit public-download approval. The core ZIP retains its issued contents; use Select all for a current custom pack.</p>
      <dialog ref={dialog} onClose={() => setSelected(null)} onCancel={() => setSelected(null)} aria-labelledby="asset-preview-title" className="fixed inset-0 m-auto max-h-[92dvh] w-[min(1000px,94vw)] overflow-auto rounded-md border border-border bg-background p-5 text-foreground shadow-xl backdrop:bg-foreground/60">{selected && <><div className="mb-4 flex justify-between gap-3"><div><h2 id="asset-preview-title" className="text-xl font-bold">{selected.primary.label}</h2><p className="mt-1 text-xs text-muted-foreground">{siteLang === 'es' ? `${selected.assets.length} ${selected.assets.length === 1 ? 'archivo descargable' : 'archivos descargables'} · vista previa coincidente` : `${selected.assets.length} downloadable ${selected.assets.length === 1 ? 'file' : 'files'} · matching preview`}</p></div><Button variant="ghost" size="icon" aria-label="Close artwork preview" onClick={() => setSelected(null)}><X /></Button></div>{indexed.get(selected.primary.url)?.status === "In progress" && <SjbNotForRelease className="mb-4" />}<div className="flex h-[50dvh] items-center justify-center bg-muted p-4"><img src={selected.primary.preview} alt={selected.primary.label} className="max-h-full max-w-full object-contain" /></div><div className="my-4 space-y-3">{selected.assets.map(asset => <section key={asset.id} className="rounded-md border border-border p-4"><h3 className="text-sm font-bold">{asset.label}</h3><p className="mt-1 text-xs text-muted-foreground">{asset.file} · {asset.source}</p><p className="my-3 text-sm text-muted-foreground">{asset.note}</p><div className="flex flex-wrap items-center justify-between gap-3"><AssetSelect id={asset.id} label={`preview · ${asset.label}`} /><Button asChild size="sm"><a href={asset.url} download={asset.file}><Download />Download {extension(asset.file)}</a></Button></div></section>)}</div></>}</dialog>
    </AssetSelectionProvider></>}
    {isAdmin && <details className="mb-8 rounded-md border border-border bg-muted p-4"><summary className="cursor-pointer text-sm font-bold">Admin · Removed assets ({removedAssets.length})</summary><p className="mt-2 text-xs text-muted-foreground">Removed items are hidden on both gallery links. Their original files and source registrations are preserved.</p>{removedAssets.length > 0 && <><div className="my-3"><Button variant="outline" size="sm" disabled={restoreBusy} onClick={() => void restore(removedAssets.map(asset => asset.id))}><RotateCcw />Restore all removed</Button></div><ul className="space-y-2">{removedAssets.map(asset => <li key={asset.id} className="flex flex-wrap items-center justify-between gap-3 rounded-sm bg-background p-3 text-sm"><span className="min-w-0"><strong className="block break-words">{asset.label}</strong><span className="text-xs text-muted-foreground">{asset.file}</span></span><Button variant="outline" size="sm" disabled={restoreBusy} onClick={() => void restore([asset.id])}><RotateCcw />Restore</Button></li>)}</ul></>}{restoreError && <p className="mt-3 text-sm text-destructive" role="alert">{restoreError}</p>}</details>}
  </main></SjbShell>;
}
