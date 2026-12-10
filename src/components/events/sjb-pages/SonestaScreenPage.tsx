import { Download } from 'lucide-react';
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
      <PlanZoomFrame label="Sonesta hotel large screen"><img src={screen.image} alt="San Juan Bowl welcome screen with Fresno State on the left, the Bowl badge in the centre and South Alabama on the right" width={screen.width} height={screen.height} className="h-auto w-full" /></PlanZoomFrame>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button asChild><a href={screen.image} download={`${screen.filename}.png`}><Download aria-hidden />Download PNG</a></Button>
        <Button asChild variant="outline"><a href={screen.svg} download={`${screen.filename}.svg`}><Download aria-hidden />Editable vector SVG</a></Button>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{screen.note}</p>
      <p className="mt-2 text-sm text-muted-foreground">SVG artwork has separate named groups and outlined lettering. It is not a native Illustrator file or a saved Canva design. Released Sonesta elevator artwork is unchanged.</p>
    </section>
  </main></SjbShell>;
}