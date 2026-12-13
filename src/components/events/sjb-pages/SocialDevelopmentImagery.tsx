import { useFollowSjbLang } from '@/lib/sjb-language';
import { forwardRef, useState, type HTMLAttributes } from 'react';
import { Download, FolderOpen, LoaderCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/design-system/element';
import { SJB_DEVELOPMENT_SETS, type SjbDevelopmentSet } from '@/lib/sjb-development-imagery';
import { fetchCleanSjbSocialImage } from '@/lib/sjb-clean-social-image';
import { SjbLink } from '../SjbShare';
import { AssetSelect, AssetGroupSelect } from './AssetSelection';

function deliver(blob: Blob, file: string) {
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = file; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
function SetDownloads({ set }: { set: SjbDevelopmentSet }) {
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState<Blob | null>(null);
  async function prepare() {
    setBusy(true);
    try {
      const { default: JSZip } = await import('jszip'); const zip = new JSZip();
      for (const image of set.images) zip.file(image.file, await fetchCleanSjbSocialImage(image.url));
      zip.file('README.txt', set.note); setReady(await zip.generateAsync({ type: 'blob', compression: 'STORE' }));
    } catch (e) { toast.error(e instanceof Error ? e.message : 'The imagery set could not be prepared.'); }
    finally { setBusy(false); }
  }
  if (set.zip) return <Button asChild variant="outline" size="sm"><a href={set.zip} download={`${set.id}-imagery.zip`}><Download />Download full set · ZIP</a></Button>;
  return <Button variant="outline" size="sm" disabled={busy || !set.images.length} onClick={() => ready ? deliver(ready, `${set.id}-imagery.zip`) : void prepare()}>{busy ? <LoaderCircle className="animate-spin" /> : <Download />}{busy ? 'Preparing…' : ready ? 'Download full set · ZIP' : 'Prepare full set · ZIP'}</Button>;
}
export interface SocialDevelopmentImageryProps extends HTMLAttributes<HTMLElement> {}
export const SocialDevelopmentImagery = forwardRef<HTMLElement, SocialDevelopmentImageryProps>(function SocialDevelopmentImagery({ className = '', ...props }, ref) {
  const [lang, setLang] = useState<'en' | 'es'>('en');
  useFollowSjbLang(setLang);
  return <section ref={ref} {...props} className={`min-w-0 ${className}`} aria-labelledby="development-imagery-title">
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="development-imagery-title" className="text-2xl font-bold">{lang === 'en' ? 'Development imagery · By social set' : 'Imágenes de desarrollo · Por colección'}</h2><div className="flex gap-1" aria-label="Imagery language"><Button size="sm" variant={lang === 'en' ? 'default' : 'outline'} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</Button><Button size="sm" variant={lang === 'es' ? 'default' : 'outline'} aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</Button></div></div>
    <p className="mt-2 text-sm text-muted-foreground">{lang === 'en' ? 'Native-size extracted imagery · Metadata-clean downloads · Source snapshots, not print approval' : 'Imágenes extraídas a tamaño original · Descargas sin metadatos · No implica aprobación de impresión'}</p>
    <Button asChild variant="outline" className="mt-3"><SjbLink page="assets"><FolderOpen />{lang === 'en' ? 'Master assets · Illustrator and social sources' : 'Recursos maestros · Illustrator e imágenes sociales'}</SjbLink></Button>
    <nav aria-label="Imagery sets" className="my-5 flex flex-wrap gap-2">{SJB_DEVELOPMENT_SETS.map(set => <Button asChild key={set.id} size="sm" variant="outline" className="h-auto max-w-full whitespace-normal text-left"><a href={`#imagery-${set.id}`}><FolderOpen className="shrink-0" />{set.title}</a></Button>)}</nav>
    {SJB_DEVELOPMENT_SETS.map(set => <details id={`imagery-${set.id}`} key={set.id} className="scroll-mt-40 border-t border-border py-5">
      <summary className="cursor-pointer text-lg font-bold">{set.title} <span className="text-sm font-normal text-muted-foreground">· {set.images.length} {lang === 'en' ? 'pieces' : 'elementos'}</span></summary>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4"><p className="max-w-3xl text-sm text-muted-foreground">{set.note}</p><div className="flex flex-wrap gap-2"><AssetGroupSelect ids={set.images.map(image => `${set.id}/${image.file}`)} label={set.title} /><SetDownloads set={set} /></div></div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{set.images.map(image => <figure key={image.file} className="min-w-0 overflow-hidden rounded-md border border-border">
        <a href={image.url} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${image.label}`} className="flex h-44 items-center justify-center bg-muted p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><img src={image.preview} alt={image.label} loading="lazy" className="max-h-full max-w-full object-contain" /></a>
        <figcaption className="p-3"><AssetSelect id={`${set.id}/${image.file}`} label={`${set.title} · ${image.label}`} /><h3 className="break-words text-sm font-semibold">{image.label}</h3><p className="mt-1 text-xs text-muted-foreground">{image.width && image.height ? `${image.width} × ${image.height} px` : 'Supplied original'}</p><p className="mt-1 break-words text-xs text-muted-foreground">{image.source}</p><Button asChild variant="outline" size="sm" className="mt-3"><a href={image.url} download={image.file}><Download />{lang === 'en' ? 'Download image' : 'Descargar imagen'}</a></Button></figcaption>
      </figure>)}</div>
    </details>)}
    <p className="border-t border-border pt-4 text-sm text-muted-foreground">{lang === 'en' ? 'Gift-certificate unstamped artwork and restricted artist/stock originals remain in the signed-in designer sources; they are not included in these public imagery packs. Fused details are not invented as separate layers.' : 'Los originales restringidos y certificados sin sello permanecen en las fuentes privadas. Los detalles fusionados no se recrean como capas originales.'}</p>
  </section>;
});