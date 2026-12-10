import { Download, ExternalLink } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { SJB_SONESTA_SCREEN } from '@/lib/sjb-sonesta-screen';
import { SjbShell } from '../SjbShare';
import { PlanZoomFrame } from '../PlanZoomFrame';
import { SjbNotForRelease } from './SjbNotForRelease';

export function SonestaScreenPage() {
  const screen = SJB_SONESTA_SCREEN;
  return <SjbShell><main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <h1 className="text-3xl font-semibold">Sonesta hotel · Large screen</h1>
    <div className="mt-4 flex flex-wrap gap-2"><Badge variant="outline">3840 × 864 px</Badge><Badge variant="outline">Still artwork · English</Badge></div>
    <div className="mt-6"><SjbNotForRelease /></div>
    <section aria-label="Sonesta screen artwork" className="mt-6">
      <PlanZoomFrame label="Sonesta hotel large screen"><img src={screen.image} alt="Fresno State versus South Alabama screen: Bulldog logo and cardinal ground on the left, gold VS and Bowl badge in the centre, Jaguar logo and navy jaguar print on the right" width={screen.width} height={screen.height} className="h-auto w-full" /></PlanZoomFrame>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button asChild><a href={screen.image} download={`${screen.filename}.png`}><Download aria-hidden />Download PNG</a></Button>
        <Button asChild variant="outline"><a href={screen.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Live Canva file</a></Button>
        <Button asChild variant="outline"><a href={screen.previous.svg} download={`${screen.previous.filename}.svg`}><Download aria-hidden />Earlier welcome design · SVG</a></Button>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{screen.note}</p>
      <p className="mt-2 text-sm text-muted-foreground">The VS screen is a live Canva design. The earlier welcome design stays available as an outlined vector SVG. Released Sonesta elevator artwork is unchanged.</p>
    </section>
  </main></SjbShell>;
}