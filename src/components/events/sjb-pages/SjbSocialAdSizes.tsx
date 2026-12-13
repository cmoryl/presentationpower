import { Badge, Button } from '@/design-system/element';
import { SjbLink } from '../SjbShare';
import { SJB_SOCIAL_AD_SIZES } from '@/lib/sjb-social-ad-sizes';
import { selectedBillboardArtwork } from '@/lib/sjb-selected-billboards';
import { useCanvaSynced } from '@/lib/use-canva-sync';
import { ArrowUpRight } from 'lucide-react';
import { sjbLanguageFirst, useSjbLang } from '@/lib/sjb-language';

export interface SjbSocialAdSizesProps { className?: string }
export function SjbSocialAdSizes({ className }: SjbSocialAdSizesProps) {
  const siteLang = useSjbLang();
  const synced = useCanvaSynced(SJB_SOCIAL_AD_SIZES.flatMap(group => group.designs.map(design => design.id)));
  return <div className={className}>
    <div className="grid gap-6 md:grid-cols-2">
      {SJB_SOCIAL_AD_SIZES.map(group => {
        const designs = sjbLanguageFirst(group.designs, siteLang, board => board.lang);
        const cover = designs[0];
        return <article key={group.size} className="min-w-0 overflow-hidden rounded-md border border-border">
          {cover && <img src={synced(cover.id, selectedBillboardArtwork(cover.id))} alt={`${cover.label} · ${group.size}`} className="aspect-[3/1] w-full bg-muted object-contain" loading="lazy" />}
          <div className="space-y-3 p-4">
            <h3 className="text-lg font-semibold">{group.size.replace('×', ' × ')} px</h3>
            <div className="flex flex-wrap gap-2"><Badge variant="outline">{designs.length} selected designs</Badge>{[...new Set(designs.map(board => board.lang))].map(lang => <Badge key={lang} variant="secondary">{lang.toUpperCase()}</Badge>)}</div>
            <ul className="space-y-1 text-sm text-muted-foreground">{designs.map(board => <li key={board.id}>{board.label} · {board.lang.toUpperCase()}</li>)}</ul>
            <Button asChild variant="outline" size="sm"><SjbLink page="billboards" hash="bb-boards">Open selected billboards<ArrowUpRight aria-hidden /></SjbLink></Button>
          </div>
        </article>;
      })}
    </div>
  </div>;
}