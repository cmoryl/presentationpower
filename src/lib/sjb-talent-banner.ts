import s1080 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1080-en.png.asset.json";
import s1350 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1350-en.png.asset.json";
import s1920 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1080x1920-en.png.asset.json";
import s628 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1200x628-en.png.asset.json";
import b1728 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-1728x512-en.png.asset.json";
import b840 from "@/assets/sjb-talent-banner/sjb-socials-talent-egc-myke-840x400-en.png.asset.json";

export const SJB_TALENT_BANNER_RELEASE = { status: "In progress", forRelease: false, label: "In progress · Not for release" } as const;

export interface SjbTalentBannerSize {
  id: string;
  label: string;
  kind: "social" | "billboard";
  lang: "en";
  w: number;
  h: number;
  image: string;
  download: string;
  edit: string;
  /** True only for TransPerfect's own square file; the other sizes were adapted from it. */
  original: boolean;
}

/** TransPerfect's "SJB Talent Banner · EGC + Myke Towers" square Canva file (December 10, 2026) and five
 * adapted Canva copies: every element kept proportional, only moved and resized. Metadata-clean PNGs. */
export const SJB_TALENT_BANNER: readonly SjbTalentBannerSize[] = [
  { id: "DAHdVLVR-8k", label: "Square post · 1,080 × 1,080", kind: "social", lang: "en", w: 1080, h: 1080, image: s1080.url, download: "sjb-socials-talent-egc-myke-1080x1080-en.png", edit: "https://www.canva.com/d/CxddvlVBh8Al8IQ", original: true },
  { id: "DAHdVag9qEE", label: "Feed post · 1,080 × 1,350", kind: "social", lang: "en", w: 1080, h: 1350, image: s1350.url, download: "sjb-socials-talent-egc-myke-1080x1350-en.png", edit: "https://www.canva.com/d/oKdL_ha18DwHfBe", original: false },
  { id: "DAHdVWBROmw", label: "Story · 1,080 × 1,920", kind: "social", lang: "en", w: 1080, h: 1920, image: s1920.url, download: "sjb-socials-talent-egc-myke-1080x1920-en.png", edit: "https://www.canva.com/d/EBvQuQefcgbdfRB", original: false },
  { id: "DAHdVmJ6GD0", label: "Link post · 1,200 × 628", kind: "social", lang: "en", w: 1200, h: 628, image: s628.url, download: "sjb-socials-talent-egc-myke-1200x628-en.png", edit: "https://www.canva.com/d/R29BWX2gohouQB-", original: false },
  { id: "DAHdVkz4qFs", label: "Wide billboard · 1,728 × 512", kind: "billboard", lang: "en", w: 1728, h: 512, image: b1728.url, download: "sjb-socials-talent-egc-myke-1728x512-en.png", edit: "https://www.canva.com/d/tGE31D7A_5Xochi", original: false },
  { id: "DAHdVk3vQus", label: "Compact billboard · 840 × 400", kind: "billboard", lang: "en", w: 840, h: 400, image: b840.url, download: "sjb-socials-talent-egc-myke-840x400-en.png", edit: "https://www.canva.com/d/bi5RU0JnqCDbz1g", original: false },
];
