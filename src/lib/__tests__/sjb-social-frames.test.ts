import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { SJB_SOCIAL_FRAMES } from "@/lib/sjb-social-frames";

const SHA: Record<string, string> = {
  "SJB-Frame-White-1080x1080.png": "07d4ef01caddf780afa2c1f9832c30fa38680c9c2a445f942d78c64b43ff323d",
  "SJB-Frame-White-1080x1080@2x.png": "34eebab176c028a5c360486de8d611dfa39e7dc2e7e3102f9a9bb4176d2258b9",
};
describe("SJB social frame overlays", () => {
  it("white square frame files are the supplied bytes", () => {
    const f = SJB_SOCIAL_FRAMES.find((x) => x.id === "white-square");
    expect(f?.canvaUrl).toBe("https://www.canva.com/d/y9p6u5ZR2HKZYtr");
    if (!f) throw new Error('Missing supplied frame');
    for (const [file, url] of [[f.file, f.url], [f.file2x, f.url2x]] as const) {
      expect(createHash("sha256").update(readFileSync(`public${url}`)).digest("hex")).toBe(SHA[file]);
    }
  });
  it('provides all six social aspect ratios with separate standard and doubled PNGs', () => {
    expect(SJB_SOCIAL_FRAMES.map(f => [f.width, f.height])).toEqual([
      [1080, 1080], [1080, 1350], [1080, 1440], [1080, 1920], [1920, 1080], [1200, 628],
    ]);
    expect(new Set(SJB_SOCIAL_FRAMES.flatMap(f => [f.url, f.url2x])).size).toBe(12);
    expect(SJB_SOCIAL_FRAMES.filter(f => f.adapted)).toHaveLength(5);
    for (const f of SJB_SOCIAL_FRAMES) {
      expect(f.file).toBe(`SJB-Frame-White-${f.width}x${f.height}.png`);
      expect(f.file2x).toBe(`SJB-Frame-White-${f.width}x${f.height}@2x.png`);
    }
  });
});
