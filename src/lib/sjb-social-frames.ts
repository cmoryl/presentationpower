/** Bowl social frame overlays — supplied PNGs saved unchanged. Canva links are public view-only for all users, /share included (Chris 2026-12-06). */
export interface SjbSocialFrame {
  id: string; name: string; nameEs: string; width: number; height: number;
  file: string; url: string; file2x: string; url2x: string; canvaUrl: string; madeBy: string; date: string;
}
const dir = "/downloads/sjb-social-frames";
export const SJB_SOCIAL_FRAMES: readonly SjbSocialFrame[] = [
  { id: "white-square", name: "White frame · Square", nameEs: "Marco blanco · Cuadrado", width: 1080, height: 1080,
    file: "SJB-Frame-White-1080x1080.png", url: `${dir}/SJB-Frame-White-1080x1080.png`,
    file2x: "SJB-Frame-White-1080x1080@2x.png", url2x: `${dir}/SJB-Frame-White-1080x1080@2x.png`,
    canvaUrl: "https://www.canva.com/d/y9p6u5ZR2HKZYtr", madeBy: "Chris", date: "2026-12-06" },
];
