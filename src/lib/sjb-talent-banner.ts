import s1080 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1080-en.png.asset.json";
import s1350 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1350-en-v2.png.asset.json";
import s1920 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1920-en-v3.png.asset.json";
import s628 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1200x628-en-v2.png.asset.json";
import b1728 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1728x512-en-v2.png.asset.json";
import b840 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-840x400-en-v2.png.asset.json";
import es1080 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1080-es.png.asset.json";
import es1350 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1350-es-v2.png.asset.json";
import es1920 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1920-es-v3.png.asset.json";
import es628 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1200x628-es-v2.png.asset.json";
import es1728 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1728x512-es-v2.png.asset.json";
import es840 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-840x400-es-v2.png.asset.json";

/** Approved by the owner on December 10, 2026 — released. */
export const SJB_TALENT_BANNER_RELEASE = { status: "Released", forRelease: true, label: "Released · Approved December 10, 2026" } as const;

/** Canva folder holding every talent banner size in English and Spanish. */
export const SJB_TALENT_BANNER_FOLDER = "https://www.canva.com/folder/FAHdVr1zwbc";

export interface SjbTalentBannerSize {
  id: string;
  label: string;
  kind: "social" | "billboard" | "ticketera";
  lang: "en" | "es";
  w: number;
  h: number;
  image: string;
  download: string;
  edit: string;
  /** True only for TransPerfect's own square file; the other sizes were adapted from it. */
  original: boolean;
}

/** TransPerfect's "SJB Talent Banner · EGC + Myke Towers" square Canva file (December 10, 2026) and five
 * adapted Canva copies, plus Spanish copies; the three wide sizes were redesigned by TransPerfect in Spanish and the English wide files re-made from them (December 10) of all six (December 10): every element kept proportional, only moved and resized. Metadata-clean PNGs. */
export const SJB_TALENT_BANNER: readonly SjbTalentBannerSize[] = [
  { id: "DAHdVLVR-8k", label: "Square post · 1,080 × 1,080", kind: "social", lang: "en", w: 1080, h: 1080, image: s1080.url, download: "sjb-socials-talent-egc-myke-1080x1080-en.png", edit: "https://www.canva.com/d/CxddvlVBh8Al8IQ", original: true },
  { id: "DAHdVag9qEE", label: "Feed post · 1,080 × 1,350", kind: "social", lang: "en", w: 1080, h: 1350, image: s1350.url, download: "sjb-socials-talent-egc-myke-1080x1350-en.png", edit: "https://www.canva.com/d/oKdL_ha18DwHfBe", original: false },
  { id: "DAHdVWBROmw", label: "Story · 1,080 × 1,920", kind: "social", lang: "en", w: 1080, h: 1920, image: s1920.url, download: "sjb-socials-talent-egc-myke-1080x1920-en.png", edit: "https://www.canva.com/d/EBvQuQefcgbdfRB", original: false },
  { id: "DAHdVtQTduM", label: "Link post · 1,200 × 628", kind: "social", lang: "en", w: 1200, h: 628, image: s628.url, download: "sjb-socials-talent-egc-myke-1200x628-en.png", edit: "https://www.canva.com/d/5zb3rPLvznU7uoW", original: false },
  { id: "DAHdViWp3Ck", label: "Wide billboard · 1,728 × 512", kind: "billboard", lang: "en", w: 1728, h: 512, image: b1728.url, download: "sjb-socials-talent-egc-myke-1728x512-en.png", edit: "https://www.canva.com/d/uFkh87xVll31ncc", original: false },
  { id: "DAHdVj3RADM", label: "Compact billboard · 840 × 400", kind: "billboard", lang: "en", w: 840, h: 400, image: b840.url, download: "sjb-socials-talent-egc-myke-840x400-en.png", edit: "https://www.canva.com/d/_3nIbUVJ32_Ghe9", original: false },
  { id: "DAHdVm1K0lk", label: "Square post · 1,080 × 1,080", kind: "social", lang: "es", w: 1080, h: 1080, image: es1080.url, download: "sjb-socials-talent-egc-myke-1080x1080-es.png", edit: "https://www.canva.com/d/DK7e1Qlfwacz6Aa", original: false },
  { id: "DAHdViJ1ng0", label: "Feed post · 1,080 × 1,350", kind: "social", lang: "es", w: 1080, h: 1350, image: es1350.url, download: "sjb-socials-talent-egc-myke-1080x1350-es.png", edit: "https://www.canva.com/d/PBvh6P0DiBYbdIp", original: false },
  { id: "DAHdWHhHODo", label: "Story · 1,080 × 1,920", kind: "social", lang: "es", w: 1080, h: 1920, image: es1920.url, download: "sjb-socials-talent-egc-myke-1080x1920-es.png", edit: "https://www.canva.com/d/oD4Pdvwx3-MsmPE", original: false },
  { id: "DAHdVt_OltY", label: "Link post · 1,200 × 628", kind: "social", lang: "es", w: 1200, h: 628, image: es628.url, download: "sjb-socials-talent-egc-myke-1200x628-es.png", edit: "https://www.canva.com/d/51Zyhfc7yALGTVD", original: false },
  { id: "DAHdVh8L6r4", label: "Wide billboard · 1,728 × 512", kind: "billboard", lang: "es", w: 1728, h: 512, image: es1728.url, download: "sjb-socials-talent-egc-myke-1728x512-es.png", edit: "https://www.canva.com/d/wbD9tsA9VRzqb3M", original: false },
  { id: "DAHdVoLIPDc", label: "Compact billboard · 840 × 400", kind: "billboard", lang: "es", w: 840, h: 400, image: es840.url, download: "sjb-socials-talent-egc-myke-840x400-es.png", edit: "https://www.canva.com/d/TwwMeQtn-3EKjKL", original: false },
];
