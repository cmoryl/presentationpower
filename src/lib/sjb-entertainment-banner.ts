import p0 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1080x1080-en-v2.png.asset.json";
import p1 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1080x1350-en-v2.png.asset.json";
import p2 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1080x1920-en-v2.png.asset.json";
import p3 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1200x628-en-v2.png.asset.json";
import p4 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1728x512-en-v2.png.asset.json";
import p5 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-840x400-en-v2.png.asset.json";
import p6 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1080x1080-es-v2.png.asset.json";
import p7 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1080x1350-es-v2.png.asset.json";
import p8 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1080x1920-es.png.asset.json";
import p9 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1200x628-es-v2.png.asset.json";
import p10 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-1728x512-es-v2.png.asset.json";
import p11 from "@/assets/sjb-entertainment-banner/sjb-socials-entertainment-matchup-840x400-es-v2.png.asset.json";
import type { SjbTalentBannerSize } from "@/lib/sjb-talent-banner";

/** Still awaiting the owner's review of the new layouts. */
export const SJB_ENTERTAINMENT_BANNER_RELEASE = { status: "In progress", forRelease: false, label: "In progress · Not for release" } as const;

/** Canva folder holding every entertainment banner size in English and Spanish. */
export const SJB_ENTERTAINMENT_BANNER_FOLDER = "https://www.canva.com/folder/FAHdWJKvn2E";

/** The source design is TransPerfect's 720 × 720 "SJB Entertainment Banner" (DAHdRq2R57A, mixed EN/ES wording).
 * All 12 files below were adapted from it on December 10, 2026: elements moved and scaled proportionally, never
 * redrawn. English uses "DECEMBER 16, 2026 / HIRAM BITHORN STADIUM"; Spanish uses the source date/venue plus
 * "SHOW PRE-JUEGO / SHOW DE MEDIO TIEMPO". Metadata-clean PNGs. */
export const SJB_ENTERTAINMENT_SOURCE = { id: "DAHdRq2R57A", edit: "https://www.canva.com/d/JnmvQO8CUvlE8yP" } as const;

export const SJB_ENTERTAINMENT_BANNER: readonly SjbTalentBannerSize[] = [
  { id: "DAHdWACe-7k", label: "Square post · 1,080 × 1,080", kind: "social", lang: "en", w: 1080, h: 1080, image: p0.url, download: "sjb-socials-entertainment-matchup-1080x1080-en.png", edit: "https://www.canva.com/d/609JmVc08rOIgQS", original: false },
  { id: "DAHdWHkoIfw", label: "Feed post · 1,080 × 1,350", kind: "social", lang: "en", w: 1080, h: 1350, image: p1.url, download: "sjb-socials-entertainment-matchup-1080x1350-en.png", edit: "https://www.canva.com/d/eNMdRjmqFrc9fDz", original: false },
  { id: "DAHdWP7wfHE", label: "Story · 1,080 × 1,920", kind: "social", lang: "en", w: 1080, h: 1920, image: p2.url, download: "sjb-socials-entertainment-matchup-1080x1920-en.png", edit: "https://www.canva.com/d/6QB8q65bp78zCr9", original: false },
  { id: "DAHdWKo7SkY", label: "Link post · 1,200 × 628", kind: "social", lang: "en", w: 1200, h: 628, image: p3.url, download: "sjb-socials-entertainment-matchup-1200x628-en.png", edit: "https://www.canva.com/d/cG9kZDYB3gtQFR9", original: false },
  { id: "DAHdWJ7CPDw", label: "Wide billboard · 1,728 × 512", kind: "billboard", lang: "en", w: 1728, h: 512, image: p4.url, download: "sjb-socials-entertainment-matchup-1728x512-en.png", edit: "https://www.canva.com/d/6V5Usv3IwNaiEeA", original: false },
  { id: "DAHdWNrQ35s", label: "Compact billboard · 840 × 400", kind: "billboard", lang: "en", w: 840, h: 400, image: p5.url, download: "sjb-socials-entertainment-matchup-840x400-en.png", edit: "https://www.canva.com/d/EtlaSwxp3hFFDFL", original: false },
  { id: "DAHdWLgqgzo", label: "Square post · 1,080 × 1,080", kind: "social", lang: "es", w: 1080, h: 1080, image: p6.url, download: "sjb-socials-entertainment-matchup-1080x1080-es.png", edit: "https://www.canva.com/d/RfOZan_OiMhFHu6", original: false },
  { id: "DAHdWDSa7js", label: "Feed post · 1,080 × 1,350", kind: "social", lang: "es", w: 1080, h: 1350, image: p7.url, download: "sjb-socials-entertainment-matchup-1080x1350-es.png", edit: "https://www.canva.com/d/clbdiKwFZ_jv2Iy", original: false },
  { id: "DAHdWBHrrAo", label: "Story · 1,080 × 1,920", kind: "social", lang: "es", w: 1080, h: 1920, image: p8.url, download: "sjb-socials-entertainment-matchup-1080x1920-es.png", edit: "https://www.canva.com/d/bIuna9ocObNo2Ru", original: false },
  { id: "DAHdWBk7pJg", label: "Link post · 1,200 × 628", kind: "social", lang: "es", w: 1200, h: 628, image: p9.url, download: "sjb-socials-entertainment-matchup-1200x628-es.png", edit: "https://www.canva.com/d/IW-C_z3wa9wMEs_", original: false },
  { id: "DAHdWFf33Po", label: "Wide billboard · 1,728 × 512", kind: "billboard", lang: "es", w: 1728, h: 512, image: p10.url, download: "sjb-socials-entertainment-matchup-1728x512-es.png", edit: "https://www.canva.com/d/izCWGyTpg8gNZw_", original: false },
  { id: "DAHdWJLmZRI", label: "Compact billboard · 840 × 400", kind: "billboard", lang: "es", w: 840, h: 400, image: p11.url, download: "sjb-socials-entertainment-matchup-840x400-es.png", edit: "https://www.canva.com/d/aiBplUdsCHc0LU4", original: false },
];
