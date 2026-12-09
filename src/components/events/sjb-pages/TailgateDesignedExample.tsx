import { Download } from 'lucide-react';
import { Button } from '@/design-system/element';
import { SJB_TAILGATE_DESIGNED, SJB_TAILGATE_DESIGNED_PIECES } from '@/lib/sjb-tailgate-designed';
import { SJB_TAILGATE_STAGE_SOURCE } from '@/lib/sjb-tailgate-stage';
import { sjbStageIllustratorPiece } from '@/lib/sjb-stage-illustrator';
import { ProductionVisuals } from './ProductionVisuals';
import { SjbNotForRelease } from './SjbNotForRelease';

export interface TailgateDesignedExampleProps { className?: string }
export function TailgateDesignedExample({ className = '' }: TailgateDesignedExampleProps) {
  const example = SJB_TAILGATE_DESIGNED;
  return <section aria-label="Designed B alternative" className={`space-y-5 ${className}`}>
    <h4 className="text-xl font-semibold">{example.title}</h4>
    <SjbNotForRelease />
    <ProductionVisuals layout="wide" notForRelease={example.status} visuals={[{ label: example.title, image: example.image, source: 'Native B palm/football artwork with the continuous 32 × 5 ft front. South Alabama left and Fresno State right appear in this example only. Pennants reach the allowed bottom; no sizing marks. Schematic, not to scale or an installation photograph.', files: [{ label: 'Full example PNG', url: example.detail, download: 'sjb-tailgate-stage-b-designed-none-diagram-detail.png' }] }]} />
    <div className="flex flex-wrap gap-2">
      <Button asChild><a href={example.zip} download="sjb-tailgate-stage-b-designed-none-package.zip"><Download aria-hidden />Designed B · Source package</a></Button>
      <Button asChild variant="outline"><a href={example.combined} download="sjb-tailgate-stage-b-designed-none-combined.pdf"><Download aria-hidden />Matching eight-page PDF</a></Button>
      <Button asChild variant="outline"><a href={SJB_TAILGATE_STAGE_SOURCE.url} download="tailgate-start.ai"><Download aria-hidden />Supplied Illustrator baseline</a></Button>
    </div>
    <p className="text-sm text-muted-foreground">The original AI is a baseline, not a saved master of this alternative. Individual PDFs below match the eight-piece package; existing 1:10 templates retain ½-inch guides but do not include the example-only team additions. Native AI saving remains unverified. Rear panels and the upper decorative header in the photo reference have no confirmed sizes or matching live files.</p>
    {SJB_TAILGATE_DESIGNED_PIECES.map(piece => { const template = sjbStageIllustratorPiece('b', piece.id); return <ProductionVisuals key={piece.id} layout={piece.group === 'strips' || piece.group === 'pennants' ? 'portrait' : 'wide'} visuals={[{ label: piece.label, image: piece.image, source: `${piece.wIn} × ${piece.hIn} in · ${piece.note}`, files: [{ label: 'Matching piece PDF', url: piece.pdf, download: `${piece.id}-designed.pdf` }, ...(template ? [{ label: 'Illustrator working template · 1:10', url: template.pdf, download: template.file }] : [])] }]} />; })}
  </section>;
}