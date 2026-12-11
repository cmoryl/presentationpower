import { describe, it, expect } from "vitest";
import { SJB_MOBILE_TICKET_BANNER, SJB_MOBILE_TICKET_BANNER_RELEASE, SJB_TICKETERA_RELEASE } from "@/lib/sjb-ticketera-sizes";
import { SJB_ASSET_INDEX } from "@/lib/sjb-asset-index";

describe("mobile ticket banner", () => {
  it("is approved while other Ticketera sets stay in progress", () => {
    expect(SJB_MOBILE_TICKET_BANNER_RELEASE.forRelease).toBe(true);
    expect(SJB_TICKETERA_RELEASE.forRelease).toBe(false);
  });
  it("has Google 1032×336 and Apple 640×172 in EN and ES", () => {
    const keys = SJB_MOBILE_TICKET_BANNER.map(i => `${i.w}x${i.h}-${i.lang}`).sort();
    expect(keys).toEqual(["1032x336-en", "1032x336-es", "640x172-en", "640x172-es"]);
  });
  it("is registered as Current Ticketing and signed-in only", () => {
    const row = SJB_ASSET_INDEX.find(r => r.url === SJB_MOBILE_TICKET_BANNER[0]?.image);
    expect(row?.status).toBe("Current");
    expect(row?.area).toBe("Ticketing");
    expect(row?.public).toBe(false);
  });
});

describe("mobile ticket banner files", () => {
  it("each card's PNG, @2x and SVG match its own size and language", () => {
    for (const i of SJB_MOBILE_TICKET_BANNER) {
      const key = `${i.w}x${i.h}-${i.lang}`;
      expect(i.image).toContain(`${key}.png`);
      expect(i.image2x).toContain(`${key}@2x.png`);
      expect(i.svg).toContain(`${key}.svg`);
    }
  });
});
