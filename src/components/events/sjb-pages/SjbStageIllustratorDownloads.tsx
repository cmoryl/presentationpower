import { Download, FileText } from 'lucide-react';
import { Button } from '@/design-system/element';
import { sjbStageIllustratorSet, type SjbStageIllustratorSetId } from '@/lib/sjb-stage-illustrator';

export interface SjbStageIllustratorDownloadsProps { setId: SjbStageIllustratorSetId; className?: string }
export function SjbStageIllustratorDownloads({ setId, className = '' }: SjbStageIllustratorDownloadsProps) {
  const set = sjbStageIllustratorSet(setId);
  if (!set) return null;
  return <section aria-label="Illustrator working templates" className={`mt-6 border-y border-border py-5 ${className}`}>
    <h4 className="text-lg font-semibold">Illustrator working templates · {set.id === 'b-review' ? 'B reference review' : set.id.toUpperCase()}</h4>
    <p className="mt-2 text-sm font-semibold">8 individual pieces + one master · Working scale 1:10</p>
    <p className="mt-2 text-sm text-muted-foreground">½-inch bleed allowance on every edge · Separate trim and bleed guides. Vector-editable PDFs and native-save helper; native .ai saving is unverified. Bleed artwork extension and pennant/badge cut contours remain unfinished. Not for print release.</p>
    <div className="mt-3 flex flex-wrap gap-2">
      <Button asChild size="sm"><a href={set.zip} download={`sjb-tailgate-stage-${set.id}-none-illustrator-templates.zip`}><Download aria-hidden />Individual + master package · {(set.bytes / 1_000_000).toFixed(1)} MB</a></Button>
      <Button asChild variant="outline" size="sm"><a href={set.master} download={`sjb-tailgate-stage-${set.id}-none-master-template.pdf`}><Download aria-hidden />Master template PDF · 8 pages</a></Button>
      <Button asChild variant="outline" size="sm"><a href={set.readme} download={`sjb-tailgate-stage-${set.id}-none-template-notes.txt`}><FileText aria-hidden />Designer handoff notes</a></Button>
    </div>
  </section>;
}