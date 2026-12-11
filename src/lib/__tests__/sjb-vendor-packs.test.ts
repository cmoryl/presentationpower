import { describe, expect, it } from "vitest";
import { SJB_VENDOR_ALL, SJB_VENDOR_PACKS } from "../sjb-vendor-packs";

describe("outside vendor artwork folders", () => {
  it("contains only the two supplied artwork families and every size created for them", () => {
    expect(SJB_VENDOR_PACKS.map(pack => [pack.id, pack.items.length])).toEqual([["team-vs", 1], ["el-gran-combo", 8]]);
    expect(SJB_VENDOR_PACKS[0]?.items.map(item => [item.lang, item.width, item.height])).toEqual([["en", 1080, 1080]]);
    expect(SJB_VENDOR_PACKS[1]?.items.map(item => `${item.lang}:${item.width}x${item.height}`)).toEqual([
      "en:1080x1080", "es:1080x1080", "en:840x720", "es:840x720",
      "en:1472x1280", "es:1472x1280", "es:1280x200", "es:3840x960",
    ]);
    expect(SJB_VENDOR_ALL.files).toBe(9);
  });

  it("provides unique folder paths, current public PNGs and downloadable ZIPs", () => {
    const paths = SJB_VENDOR_PACKS.flatMap(pack => pack.items.map(item => item.archive));
    expect(new Set(paths).size).toBe(9);
    for (const pack of SJB_VENDOR_PACKS) {
      expect(pack.zip).toMatch(/^\/__l5e\/assets-v1\/.+\.zip$/);
      expect(pack.zipDownload).toMatch(/\.zip$/);
      for (const item of pack.items) {
        expect(item.image).toMatch(/^\/__l5e\/assets-v1\/.+\.png$/);
        expect(item.file).toMatch(/^sjb-[a-z]+-[a-z-]+-[a-z-]+-(en|es)-\d+x\d+\.png$/);
        expect(item.archive).toBe(`${pack.folder}/${item.lang === "en" ? "English" : "Espanol"}/${item.group}/${item.file}`);
      }
    }
  });

  it("keeps public availability separate from El Gran Combo release approval", () => {
    const artist = SJB_VENDOR_PACKS.find(pack => pack.id === "el-gran-combo");
    expect(artist?.status).toBe("Artist approval not recorded · Not for release");
    expect(artist?.releaseNote).toContain("Public vendor access is not approval to publish");
    expect(artist?.releaseNote).toContain("EGC, Corp. approval");
    for (const item of artist?.items ?? []) {
      expect(item.archive).not.toMatch(/originals|instructions|\.psd|\.ttf|\.otf/i);
    }
  });

  it("labels the large-screen file as a static reference, not a video", () => {
    const screen = SJB_VENDOR_PACKS[1]?.items.find(item => item.width === 3840);
    expect(screen?.height).toBe(960);
    expect(screen?.label).toContain("static reference");
    expect(screen?.note).toContain("not an animation or video");
  });
});
