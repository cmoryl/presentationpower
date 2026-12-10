import { ArrowUpRight, Download } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { useSessionUser } from '@/hooks/use-session-user';
import { SjbShell, useSjbShare } from '../SjbShare';
import { PlanZoomFrame } from '../PlanZoomFrame';
import { SJB_APP_BACKGROUNDS, SJB_APP_CANVA_SAVED } from '@/lib/sjb-app-backgrounds';

export function AppBackgroundsPage() {
  const user = useSessionUser();
  const share = useSjbShare();
  return <SjbShell><main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <h1 className="text-3xl font-semibold">App backgrounds</h1>
    <div className="mt-6"><Badge variant="outline">Approved · Saved in Canva</Badge></div>
    <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
      {SJB_APP_BACKGROUNDS.map(output => <article key={output.id} id={output.id} className="min-w-0 scroll-mt-40 overflow-hidden rounded-md border border-border">
        <div className="flex min-h-80 items-center justify-center bg-muted p-4">
          <div className={output.id === 'splash-screen' ? 'w-full max-w-56' : 'w-full'}>
            <PlanZoomFrame label={output.title}><img src={output.image} alt={`San Juan Bowl ${output.title.toLowerCase()} · Burst with supplied badge`} width={output.width} height={output.height} className="h-auto w-full" /></PlanZoomFrame>
          </div>
        </div>
        <div className="space-y-4 p-5">
          <h2 className="text-xl font-semibold">{output.title}</h2>
          <div className="flex flex-wrap gap-2"><Badge variant="outline">{output.width} × {output.height} px</Badge><Badge variant="outline">PNG · {(output.bytes / 1000).toFixed(1)} KB</Badge></div>
          {output.maxBytes !== null && <p className="text-sm text-muted-foreground">JPG or PNG · Smaller than {output.maxBytes / 1000} KB</p>}
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="outline"><a href={output.image} download={output.file}><Download aria-hidden className="size-4" />Download PNG</a></Button>
            {user && !share && SJB_APP_CANVA_SAVED && <Button asChild variant="outline"><a href={output.canvaUrl} target="_blank" rel="noopener noreferrer">Live Canva file<ArrowUpRight aria-hidden className="size-4" /></a></Button>}
          </div>
          <p className="text-sm text-muted-foreground">{SJB_APP_CANVA_SAVED ? 'Saved Canva artwork · Page 1. Outside-team Canva copy link pending.' : 'Canva draft awaiting preview approval and saving.'}</p>
        </div>
      </article>)}
    </div>
  </main></SjbShell>;
}