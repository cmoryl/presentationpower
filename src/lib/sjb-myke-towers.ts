import mykeTowersPhoto from "@/assets/sjb/myke-towers-halftime.jpeg.asset.json";
import compactEn from "@/assets/sjb-myke-towers/myke-towers-halftime-840-en.png.asset.json";
import compactEs from "@/assets/sjb-myke-towers/myke-towers-halftime-840-es.png.asset.json";
import wideEn from "@/assets/sjb-myke-towers/myke-towers-halftime-1728-en.png.asset.json";
import wideEs from "@/assets/sjb-myke-towers/myke-towers-halftime-1728-es.png.asset.json";
import type { SjbProductionVisual } from "./sjb-production-visuals";

/** Chris supplied the performer identity and source photograph on 2026-12-08. */
export const SJB_MYKE_TOWERS = {
  artist: "Myke Towers",
  phase: "Halftime",
  contextSource: "Chris · 2026-12-08",
  startTime: null,
  duration: null,
  setList: null,
  approvalRecorded: false,
} as const;

/** Unchanged supplied original; no stock or generated performer substitute. */
export const SJB_MYKE_TOWERS_IMAGE = {
  label: "Myke Towers · Halftime source photograph",
  image: mykeTowersPhoto.url,
  download: "myke-towers-halftime-original.jpeg",
  width: 800,
  height: 1128,
  tier: 3,
  source: "Chris-supplied performer photograph · 800 × 1128 px · Unchanged JPEG · December 8, 2026 · No EXIF metadata; ICC profile retained",
} as const satisfies SjbProductionVisual & {
  width: number;
  height: number;
  tier: 3;
};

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

/** Four user-approved saved Canva designs, exported and metadata-cleaned December 8. */
export const SJB_MYKE_TOWERS_BILLBOARDS: readonly SjbMykeTowersBillboard[] = [
  { id: "DAHdJ1lu8Vs", label: "Halftime portrait · 840 × 400", lang: "en", w: 840, h: 400, image: compactEn.url, download: "myke-towers-halftime-840-en.png", edit: "https://www.canva.com/d/evBMZKFmcsDRTTo" },
  { id: "DAHdJ_KbvLQ", label: "Halftime portrait · 840 × 400", lang: "es", w: 840, h: 400, image: compactEs.url, download: "myke-towers-halftime-840-es.png", edit: "https://www.canva.com/d/WkJ_sT8Nj4D-mcF" },
  { id: "DAHdJ4dWv7E", label: "Halftime portrait · 1,728 × 512", lang: "en", w: 1728, h: 512, image: wideEn.url, download: "myke-towers-halftime-1728-en.png", edit: "https://www.canva.com/d/sDHWWqrKiwEBfiU" },
  { id: "DAHdJzoRI8g", label: "Halftime portrait · 1,728 × 512", lang: "es", w: 1728, h: 512, image: wideEs.url, download: "myke-towers-halftime-1728-es.png", edit: "https://www.canva.com/d/LMwgZJmxGXNZjk5" },
];
