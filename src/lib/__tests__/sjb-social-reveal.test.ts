import { describe, expect, it } from "vitest";
import { SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN, SJB_REVEAL_MATCHUP, SJB_REVEAL_STATUS } from "../sjb-social-reveal";

describe("Team reveal social set", () => {
  it("keeps the 7 Georgia Southern posts archived", () => expect(SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN).toHaveLength(7));
  it("archived posts keep EN and ES file, url and Canva link", () => {
    for (const p of SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN) for (const l of [p.en, p.es]) {
      expect(l.url).toBe(`/downloads/sjb-social-reveal/${l.file}`);
      expect(l.canvaUrl.startsWith("https://www.canva.com/")).toBe(true);
    }
  });
  it("shows the Teams Announced VS template with the supplied Canva links", () => {
    expect(SJB_REVEAL_MATCHUP.flatMap((s) => [s.en.canvaUrl, s.es.canvaUrl])).toEqual([
      "https://www.canva.com/d/BD0yuYrBxzhNlDK", "https://www.canva.com/d/H9UnTz6BUNkmIzb",
      "https://www.canva.com/d/OEgLpFsorcMNbL5", "https://www.canva.com/d/ALmcAdLahaar2wU",
    ]);
    expect(SJB_REVEAL_STATUS).toBe("Full reveal set in production — waiting on official team logos from Fresno State and South Alabama.");
  });
});
