import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { Check, Copy, Download, LoaderCircle, X, CheckSquare } from 'lucide-react';
import { Button } from '@/design-system/element';
import { prepareBowlAssetZip, SJB_SELECTABLE_ASSETS, SJB_PUBLIC_MASTER_ASSET_LINK, type SjbSelectableAsset } from '@/lib/sjb-asset-selection';

interface AssetSelectionContext {
  selected: Set<string>; busy: boolean; toggle: (ids: readonly string[], checked: boolean) => void;
}
const SelectionContext = createContext<AssetSelectionContext | null>(null);
export interface AssetSelectProps { id: string; label: string; }
export function AssetSelect({ id, label }: AssetSelectProps) {
  const context = useContext(SelectionContext);
  if (!context) return null;
  return <label className="mb-3 flex cursor-pointer items-center gap-2 text-sm font-medium"><input type="checkbox" checked={context.selected.has(id)} disabled={context.busy} onChange={e => context.toggle([id], e.target.checked)} aria-label={`Select ${label}`} className="size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />Select asset</label>;
}
export interface AssetGroupSelectProps { ids: readonly string[]; label: string; }
export function AssetGroupSelect({ ids, label }: AssetGroupSelectProps) {
  const context = useContext(SelectionContext);
  if (!context) return null;
  const all = ids.length > 0 && ids.every(id => context.selected.has(id));
  return <Button variant="outline" size="sm" disabled={context.busy || !ids.length} onClick={() => context.toggle(ids, !all)} aria-label={`${all ? 'Deselect' : 'Select'} ${label}`}><CheckSquare />{all ? 'Deselect set' : 'Select set'}</Button>;
}
export interface AssetSelectionProviderProps { children: ReactNode; assets?: readonly SjbSelectableAsset[]; }
export function AssetSelectionProvider({ children, assets = SJB_SELECTABLE_ASSETS }: AssetSelectionProviderProps) {
  const [selected, setSelected] = useState(new Set<string>());
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState<Blob | null>(null);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (!copied) return; const timer = setTimeout(() => setCopied(false), 3000); return () => clearTimeout(timer); }, [copied]);
  function toggle(ids: readonly string[], checked: boolean) {
    if (busy) return;
    setReady(null); setError(''); setProgress('');
    setSelected(current => { const next = new Set(current); ids.forEach(id => checked ? next.add(id) : next.delete(id)); return next; });
  }
  async function prepare() {
    setBusy(true); setReady(null); setError('');
    try { setReady(await prepareBowlAssetZip([...selected], { assets, onProgress: (done, total) => setProgress(`${done} / ${total}`) })); }
    catch (e) { setError(e instanceof Error ? e.message : 'The selected ZIP could not be prepared.'); }
    finally { setBusy(false); }
  }
  async function save() {
    if (!ready) return;
    const file = new File([ready], 'san-juan-bowl-selected-assets.zip', { type: 'application/zip' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; }
      catch (e) { if (e instanceof DOMException && e.name === 'AbortError') return; }
    }
    const url = URL.createObjectURL(ready); const a = document.createElement('a');
    a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
  async function copyLink() {
    try { await navigator.clipboard.writeText(SJB_PUBLIC_MASTER_ASSET_LINK); setCopied(true); }
    catch { setError('The link could not be copied. Share the page address instead.'); }
  }
  return <SelectionContext.Provider value={{ selected, busy, toggle }}>
    <div className="sticky top-[var(--app-header-h,0px)] z-30 mb-6 border-y border-border bg-background/95 px-3 py-3 backdrop-blur" aria-label="Selected asset downloads">
      <div className="flex flex-wrap items-center gap-2"><span className="mr-auto text-sm font-semibold" role="status">{selected.size} assets selected{busy ? ` · ${progress || 'Preparing…'}` : ''}</span>
        <Button variant="outline" size="sm" disabled={busy} onClick={() => toggle(assets.map(asset => asset.id), true)}><CheckSquare />Select all</Button>
        <Button variant="ghost" size="sm" disabled={busy || !selected.size} onClick={() => toggle([...selected], false)}><X />Clear</Button>
        <Button size="sm" disabled={busy || !selected.size} onClick={() => ready ? void save() : void prepare()}>{busy ? <LoaderCircle className="animate-spin" /> : <Download />}{busy ? 'Preparing ZIP…' : ready ? `Download selected ZIP (${selected.size})` : 'Prepare selected ZIP'}</Button>
        <Button variant="outline" size="sm" onClick={() => void copyLink()}>{copied ? <Check /> : <Copy />}{copied ? 'Link copied' : 'Copy public link'}</Button>
      </div>{error && <p className="mt-2 text-sm text-destructive" role="alert">{error}</p>}
    </div>{children}
  </SelectionContext.Provider>;
}