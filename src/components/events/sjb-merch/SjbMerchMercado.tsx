import { ExternalLink } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { ProductionVisuals } from '@/components/events/sjb-pages/ProductionVisuals';
import { SJB_MERCH_PRICE_COUNT, SJB_MERCH_PRICE_SECTIONS, SJB_MERCH_PRICING as MP } from '@/lib/sjb-merch-prices';

export interface SjbMerchMercadoProps { className?: string }

/** Merch Mercado price lists, item tags and the bilingual price table; shared by the Tailgate and merchandise pages. */
export function SjbMerchMercado({ className = '' }: SjbMerchMercadoProps) {
  return <div className={`sjb-merch-mercado ${className}`}>
    <p className="max-w-3xl text-sm text-muted-foreground">{MP.style}</p>
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <Button asChild><a href={MP.canva.url} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden />Live Canva file · Archivo en Canva</a></Button>
      <p className="text-xs text-muted-foreground">“{MP.canva.title}” · {MP.canva.pages} pages · Opens in a new tab</p>
    </div>
    <dl className="mt-4 grid gap-3 sm:grid-cols-2">{MP.pageMap.map(part => <div key={part.pages} className="sjb-merch-map rounded-md p-3">
      <dt className="text-sm font-semibold">Pages {part.pages} · {part.label}</dt>
      <dd className="mt-1 text-xs text-muted-foreground">{part.detail}</dd>
    </div>)}</dl>

    <h3 className="mt-8 text-lg font-semibold">Price lists · Listas de precios</h3>
    <ProductionVisuals visuals={MP.lists.map(list => ({ label: list.label, image: list.image, source: `Canva page ${list.page} · ${list.size} · English + Spanish`, download: list.file, downloadLabel: 'JPG preview' }))} />

    <h3 className="mt-8 text-lg font-semibold">Item price tags · Etiquetas de precio</h3>
    <ProductionVisuals layout="wide" visuals={[{ label: MP.tags.label, image: MP.tags.image, source: `Canva pages 5–${MP.canva.pages} · ${MP.tags.size} · Contact sheet of every tag; Visor and Mesh Bag are pages ${MP.newTagPages}`, download: MP.tags.file, downloadLabel: 'JPG contact sheet' }]} />

    <h3 className="mt-10 text-lg font-semibold">Prices · Precios <span className="font-normal text-muted-foreground">· USD · {SJB_MERCH_PRICE_COUNT} items</span></h3>
    <div className="mt-4 gap-5 md:columns-2">{SJB_MERCH_PRICE_SECTIONS.map(section => <table key={section.id} className="sjb-merch-table mb-5 w-full break-inside-avoid border-collapse overflow-hidden rounded-md text-left text-sm">
      <caption className="sjb-merch-caption px-4 py-3 text-left"><span className="sjb-merch-caption-en block">{section.en}</span><span lang="es" className="sjb-merch-caption-es block">{section.es}</span></caption>
      <thead className="sr-only"><tr><th scope="col">Item · Artículo</th><th scope="col">Price · Precio (USD)</th></tr></thead>
      <tbody>{section.items.map(item => <tr key={item.en}>
        <th scope="row" className="px-4 py-2.5 font-normal"><span className="flex flex-wrap items-center gap-2 font-semibold">{item.en}{item.isNew && <Badge variant="secondary">New · Nuevo</Badge>}</span><span lang="es" className="block text-xs text-muted-foreground">{item.es}</span></th>
        <td className="sjb-merch-price whitespace-nowrap px-4 py-2.5 text-right">${item.usd}</td>
      </tr>)}</tbody>
    </table>)}</div>

    <h3 className="mt-10 text-lg font-semibold">Pricing rules</h3>
    <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm text-muted-foreground">{MP.rules.map(rule => <li key={rule}>{rule}</li>)}</ul>
  </div>;
}
