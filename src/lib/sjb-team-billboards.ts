import a from "@/assets/sjb-team-billboards/team-billboard-1728x512-p1.png.asset.json";
import b from "@/assets/sjb-team-billboards/team-billboard-1728x512-p2.png.asset.json";
import c from "@/assets/sjb-team-billboards/team-billboard-840x400-p1.png.asset.json";
import d from "@/assets/sjb-team-billboards/team-billboard-840x400-p2.png.asset.json";
import e from "@/assets/sjb-team-billboards/team-billboard-1472x1280-p1.png.asset.json";
import f from "@/assets/sjb-team-billboards/team-billboard-840x720-p1.png.asset.json";
import g from "@/assets/sjb-team-billboards/team-billboard-840x720-p2.png.asset.json";

export interface SjbTeamBillboard {
  key: string;
  designId: string;
  page: number;
  lang: "en" | "es";
  w: number;
  h: number;
  image: string;
  download: string;
  edit: string;
}

/** "SJB 26 Teams1" digital billboards (Canva, edited 2026-12-08), exported pixels only with metadata removed.
 * Language is read from each page's visible wording. */
export const SJB_TEAM_BILLBOARDS: readonly SjbTeamBillboard[] = [
  { key: "1728x512-es", designId: "DAHdEleY2mA", page: 1, lang: "es", w: 1728, h: 512, image: a.url, download: "teams-billboard-1728x512-es.png", edit: "https://www.canva.com/d/SghenCXuhP8KnOG" },
  { key: "1728x512-en", designId: "DAHdEleY2mA", page: 2, lang: "en", w: 1728, h: 512, image: b.url, download: "teams-billboard-1728x512-en.png", edit: "https://www.canva.com/d/SghenCXuhP8KnOG" },
  { key: "840x400-es", designId: "DAHdEjBbADc", page: 1, lang: "es", w: 840, h: 400, image: c.url, download: "teams-billboard-840x400-es.png", edit: "https://www.canva.com/d/jgl6hXqGoY3NwCQ" },
  { key: "840x400-en", designId: "DAHdEjBbADc", page: 2, lang: "en", w: 840, h: 400, image: d.url, download: "teams-billboard-840x400-en.png", edit: "https://www.canva.com/d/jgl6hXqGoY3NwCQ" },
  { key: "1472x1280-en", designId: "DAHdEuzAOA0", page: 1, lang: "en", w: 1472, h: 1280, image: e.url, download: "teams-billboard-1472x1280-en.png", edit: "https://www.canva.com/d/RU66y-s5PVdd7a0" },
  { key: "840x720-es", designId: "DAHdEVakrxc", page: 1, lang: "es", w: 840, h: 720, image: f.url, download: "teams-billboard-840x720-es.png", edit: "https://www.canva.com/d/qiPxAsUVtcn6HR4" },
  { key: "840x720-en", designId: "DAHdEVakrxc", page: 2, lang: "en", w: 840, h: 720, image: g.url, download: "teams-billboard-840x720-en.png", edit: "https://www.canva.com/d/qiPxAsUVtcn6HR4" },
];
