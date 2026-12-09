import { forwardRef, type HTMLAttributes } from 'react';
import { Button } from '@/design-system/element';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { SJB_FRESNO_ACTION_PHOTOS, SJB_FRESNO_ACTION_PERMISSION, SJB_FRESNO_ACTION_ZIP } from '@/lib/sjb-fresno-action';
import { Download, Maximize2 } from 'lucide-react';

export interface FresnoActionPhotosProps extends HTMLAttributes<HTMLElement> {}
export const FresnoActionPhotos = forwardRef<HTMLElement, FresnoActionPhotosProps>(function FresnoActionPhotos({ className = '', ...props }, ref) {
  return <section ref={ref} id="fresno-action-photos" {...props} className={`mt-8 space-y-5 ${className}`}>
    <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-semibold">Fresno State · Player action photos</h3><Button asChild variant="outline" size="sm"><a href={SJB_FRESNO_ACTION_ZIP} download="sjb-socials-fresno-action-originals-none-4000x2667.zip"><Download aria-hidden />All 14 originals · ZIP</a></Button></div>
    <p className="text-sm text-muted-foreground">{SJB_FRESNO_ACTION_PERMISSION.note}</p>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SJB_FRESNO_ACTION_PHOTOS.map(photo => <article key={photo.id} className="min-w-0 overflow-hidden rounded-md border border-border">
      <Dialog><DialogTrigger asChild><Button variant="ghost" className="relative block h-auto w-full rounded-none p-0" aria-label={`Enlarge ${photo.label}`}><img src={photo.preview} alt={photo.label} className="aspect-[3/2] w-full object-contain" loading="lazy" /><Maximize2 className="absolute bottom-2 right-2 size-5 bg-background" aria-hidden /></Button></DialogTrigger><DialogContent className="max-w-[min(96vw,1400px)]"><DialogTitle>{photo.label} · {photo.width} × {photo.height}</DialogTitle><img src={photo.preview} alt={photo.label} className="max-h-[75vh] w-full object-contain" /><Button asChild variant="outline"><a href={photo.image} download={photo.file}><Download aria-hidden />Original JPG</a></Button></DialogContent></Dialog>
      <div className="space-y-2 p-3"><h4 className="text-sm font-semibold">{photo.label}</h4><p className="break-words text-xs text-muted-foreground">{photo.file}<br />{photo.width} × {photo.height} px · Original JPG</p><Button asChild variant="outline" size="sm"><a href={photo.image} download={photo.file}><Download aria-hidden />Original JPG</a></Button></div>
    </article>)}</div>
  </section>;
});