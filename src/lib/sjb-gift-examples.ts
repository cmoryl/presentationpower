/** Non-redeemable examples shared by the galleries; originals stay separate. */
export const SJB_GIFT_AVAILABILITY = 'Live files are not available on request.';
export const SJB_GIFT_EXAMPLES = [
  { version: '1 official item', en: 'EN', es: 'ES' },
  { version: '$50 gift value', en: 'EN-50', es: 'ES-50' },
  { version: '$25 gift value', en: 'EN-25', es: 'ES-25' },
].map(v => ({
  version: v.version,
  images: [v.en, v.es].map(k => ({ lang: k.startsWith('EN') ? 'English' : 'Español', url: `/downloads/sjb-gift-certificate/examples/SJB-Gift-Certificate-${k}-VOID-Example.jpg` })),
}));