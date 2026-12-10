import mykeTowersPhoto from "@/assets/sjb/myke-towers-halftime.jpeg.asset.json";
import mykeTowersPhoto20261209 from "@/assets/sjb/sjb-socials-myke-towers-source-photo-2026-12-09.jpeg.asset.json";
import t1080x1080en from "@/assets/sjb-myke-towers/myke-towers-template-1080x1080-en.png.asset.json";
import t1080x1080es from "@/assets/sjb-myke-towers/myke-towers-template-1080x1080-es.png.asset.json";
import t1080x1350en from "@/assets/sjb-myke-towers/myke-towers-template-1080x1350-en.png.asset.json";
import t1080x1350es from "@/assets/sjb-myke-towers/myke-towers-template-1080x1350-es.png.asset.json";
import t1080x1920en from "@/assets/sjb-myke-towers/myke-towers-template-1080x1920-en.png.asset.json";
import t1080x1920es from "@/assets/sjb-myke-towers/myke-towers-template-1080x1920-es.png.asset.json";
import t1920x1080en from "@/assets/sjb-myke-towers/myke-towers-template-1920x1080-en.png.asset.json";
import t1920x1080es from "@/assets/sjb-myke-towers/myke-towers-template-1920x1080-es.png.asset.json";
import t1728x512en from "@/assets/sjb-myke-towers/myke-towers-template-1728x512-en.png.asset.json";
import t1728x512es from "@/assets/sjb-myke-towers/myke-towers-template-1728x512-es.png.asset.json";
import t840x400en from "@/assets/sjb-myke-towers/myke-towers-template-840x400-en.png.asset.json";
import t840x400es from "@/assets/sjb-myke-towers/myke-towers-template-840x400-es.png.asset.json";
import type { SjbProductionVisual } from "./sjb-production-visuals";

export const SJB_MYKE_TOWERS_RELEASE = { status: "In progress", forRelease: false, label: "In progress · Not for release" } as const;

/** TransPerfect supplied the performer identity and source photograph on 2026-12-08. */
export const SJB_MYKE_TOWERS = {
  artist: "Myke Towers",
  phase: "Halftime",
  contextSource: "TransPerfect · 2026-12-08",
  startTime: null,
  duration: null,
  setList: null,
  approvalRecorded: false,
  release: SJB_MYKE_TOWERS_RELEASE,
} as const;

export interface SjbMykeTowersSourcePhoto extends SjbProductionVisual {
  download: string;
  width: number;
  height: number;
  tier: 3;
  /** Date TransPerfect supplied this photograph. */
  supplied: string;
}

const mykeTowersPhoto20261209Entry: SjbMykeTowersSourcePhoto = {
  label: "Myke Towers · Halftime source photograph · December 9, 2026",
  image: mykeTowersPhoto20261209.url,
  download: "sjb-socials-myke-towers-source-photo-2026-12-09.jpeg",
  width: 1280,
  height: 1920,
  tier: 3,
  supplied: "2026-12-09",
  source: "TransPerfect-supplied performer photograph · 1280 × 1920 px · Unchanged JPEG · December 9, 2026 · No EXIF, XMP or IPTC metadata",
};

const mykeTowersPhoto20261208Entry: SjbMykeTowersSourcePhoto = {
  label: "Myke Towers · Halftime source photograph · December 8, 2026",
  image: mykeTowersPhoto.url,
  download: "myke-towers-halftime-original.jpeg",
  width: 800,
  height: 1128,
  tier: 3,
  supplied: "2026-12-08",
  source: "TransPerfect-supplied performer photograph · 800 × 1128 px · Unchanged JPEG · December 8, 2026 · No EXIF metadata; ICC profile retained",
};

/** Unchanged supplied originals, newest first; no stock or generated performer substitute. */
export const SJB_MYKE_TOWERS_SOURCE_PHOTOS: readonly SjbMykeTowersSourcePhoto[] = [
  mykeTowersPhoto20261209Entry,
  mykeTowersPhoto20261208Entry,
];

/** The newest supplied photograph: every surface that shows one performer picture uses this one. */
export const SJB_MYKE_TOWERS_IMAGE = mykeTowersPhoto20261209Entry;

export const SJB_MYKE_TOWERS_COPY = {
  en: ["MYKE TOWERS", "HALFTIME SHOW", "SANJUANBOWL.COM"],
  es: ["MYKE TOWERS", "SHOW DE MEDIO TIEMPO", "SANJUANBOWL.COM"],
} as const;

export interface SjbMykeTowersBillboard {
  id: string;
  label: string;
  lang: "en" | "es";
  w: number;
  h: number;
  image: string;
  download: string;
  edit: string;
}

/** TransPerfect's "MT 1080x1080" Canva template look (2026-12-08), adapted into six sizes × English/Spanish; metadata-cleaned exports.
 * The earlier four portrait billboards stay archived as unreferenced asset pointers. */
/** Retired December 10, 2026 at TransPerfect's instruction: kept for the record (Canva files and pictures unchanged), listed nowhere. */
export const SJB_MYKE_TOWERS_BILLBOARDS_RETIRED: readonly SjbMykeTowersBillboard[] = [
  { id: "DAHdKQUr9hs", label: "Square post · 1,080 × 1,080", lang: "en", w: 1080, h: 1080, image: t1080x1080en.url, download: "myke-towers-halftime-1080x1080-en.png", edit: "https://www.canva.com/d/ErAZUvcBfyw_S3I" },
  { id: "DAHdLzKyrsI", label: "Square post · 1,080 × 1,080", lang: "es", w: 1080, h: 1080, image: t1080x1080es.url, download: "myke-towers-halftime-1080x1080-es.png", edit: "https://www.canva.com/d/LUfgUJpEEBNfgDW" },
  { id: "DAHdL-wOhdA", label: "Feed post · 1,080 × 1,350", lang: "en", w: 1080, h: 1350, image: t1080x1350en.url, download: "myke-towers-halftime-1080x1350-en.png", edit: "https://www.canva.com/d/ZzmLubJHoGcvY24" },
  { id: "DAHdL0OfcGw", label: "Feed post · 1,080 × 1,350", lang: "es", w: 1080, h: 1350, image: t1080x1350es.url, download: "myke-towers-halftime-1080x1350-es.png", edit: "https://www.canva.com/d/4Qz2nS_AoCTnITs" },
  { id: "DAHdL6LXOU8", label: "Story · 1,080 × 1,920", lang: "en", w: 1080, h: 1920, image: t1080x1920en.url, download: "myke-towers-halftime-1080x1920-en.png", edit: "https://www.canva.com/d/phbyrv8Wf_J4SHC" },
  { id: "DAHdLynN9q0", label: "Story · 1,080 × 1,920", lang: "es", w: 1080, h: 1920, image: t1080x1920es.url, download: "myke-towers-halftime-1080x1920-es.png", edit: "https://www.canva.com/d/247u73qxjYoPAq6" },
  { id: "DAHdL8RoXZo", label: "Widescreen · 1,920 × 1,080", lang: "en", w: 1920, h: 1080, image: t1920x1080en.url, download: "myke-towers-halftime-1920x1080-en.png", edit: "https://www.canva.com/d/3YBL9Topy1-ZrzQ" },
  { id: "DAHdL1GNliI", label: "Widescreen · 1,920 × 1,080", lang: "es", w: 1920, h: 1080, image: t1920x1080es.url, download: "myke-towers-halftime-1920x1080-es.png", edit: "https://www.canva.com/d/zt46Q5fiE0YZF5V" },
  { id: "DAHdLyR18YA", label: "Wide billboard · 1,728 × 512", lang: "en", w: 1728, h: 512, image: t1728x512en.url, download: "myke-towers-halftime-1728x512-en.png", edit: "https://www.canva.com/d/0-I0dnN2w69rmmM" },
  { id: "DAHdL94OE6Y", label: "Wide billboard · 1,728 × 512", lang: "es", w: 1728, h: 512, image: t1728x512es.url, download: "myke-towers-halftime-1728x512-es.png", edit: "https://www.canva.com/d/K-Imf_GDWLmYBhr" },
  { id: "DAHdL2Ij0Wg", label: "Compact billboard · 840 × 400", lang: "en", w: 840, h: 400, image: t840x400en.url, download: "myke-towers-halftime-840x400-en.png", edit: "https://www.canva.com/d/ezJr4i0jez3mSIi" },
  { id: "DAHdL9w7Xb8", label: "Compact billboard · 840 × 400", lang: "es", w: 840, h: 400, image: t840x400es.url, download: "myke-towers-halftime-840x400-es.png", edit: "https://www.canva.com/d/xHrHMrIRrySjzRG" },
];

/** Active "MT 1080x1080" halftime adaptations — none since the December 10 retirement. */
export const SJB_MYKE_TOWERS_BILLBOARDS: readonly SjbMykeTowersBillboard[] = [];
