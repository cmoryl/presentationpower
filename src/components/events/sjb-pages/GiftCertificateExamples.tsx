import { SJB_GIFT_EXAMPLES, SJB_GIFT_AVAILABILITY } from '@/lib/sjb-gift-examples';
import { sjbLanguageFirst, useSjbLang } from '@/lib/sjb-language';
export { SJB_GIFT_EXAMPLES } from '@/lib/sjb-gift-examples';

export function GiftCertificateExamples() {
  const siteLang = useSjbLang();
  return (
    <section id="gift-certificate-examples" aria-labelledby="gift-examples-title" className="mt-10 border-b border-border pb-10">
      <h2 id="gift-examples-title" className="text-2xl font-bold">Gift certificates · Bar giveaway</h2>
      <p className="mt-1 text-sm text-muted-foreground">Examples only — every picture here is stamped VOID and cannot be redeemed.</p>
      <p className="mt-2 text-sm text-muted-foreground">
        {SJB_GIFT_AVAILABILITY}
      </p>
      {SJB_GIFT_EXAMPLES.map((v) => (
        <div key={v.version} className="mt-6">
          <h3 className="font-semibold">{v.version}</h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {sjbLanguageFirst(v.images, siteLang, i => i.lang === 'Español' ? 'es' : 'en').map((i) => (
              <figure key={i.url} className="border border-border bg-muted p-3">
                <img src={i.url} alt={`VOID example gift certificate · ${v.version} · ${i.lang}`} loading="lazy" className="w-full" />
                <figcaption className="mt-2 text-sm font-medium">{i.lang} · VOID example</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
