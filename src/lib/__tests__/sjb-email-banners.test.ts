import { describe, expect, it } from "vitest";
import {
  SJB_EMAIL_BANNERS,
  SJB_EMAIL_BANNER_CANVA_URL,
  SJB_EMAIL_BANNER_LOOKS,
  SJB_EMAIL_BANNER_SIZE,
} from "../sjb-email-banners";
import { SJB_EVENT_AREAS, builtInEvent } from "../event-registry";
import { SJB_RECENT_UPDATES } from "../sjb-recent-updates";

describe("Bowl email banners", () => {
  it("includes all twelve current Canva pages without inventing language counterparts", () => {
    expect(SJB_EMAIL_BANNERS).toHaveLength(12);
    expect(SJB_EMAIL_BANNERS.map((b) => b.page)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(SJB_EMAIL_BANNERS.filter((b) => b.language === "es").map((b) => b.page)).toEqual([6, 7, 9, 11]);
    expect(new Set(SJB_EMAIL_BANNERS.map((b) => b.id)).size).toBe(12);
    expect(SJB_EMAIL_BANNER_LOOKS).toHaveLength(9);
  });

  it("keeps every banner at the Canva artboard size with a CDN picture and a PNG name", () => {
    for (const b of SJB_EMAIL_BANNERS) {
      expect({ width: b.width, height: b.height }).toEqual(SJB_EMAIL_BANNER_SIZE);
      expect(b.image).toMatch(/^\/__l5e\/assets-v1\/[0-9a-f-]+\/email-dec04-page-[0-9]+\.png$/);
      expect(b.download).toBe(`san-juan-bowl-email-${b.id}.png`);
      expect(b.alt).toContain("sanjuanbowl.com");
    }
    expect(SJB_EMAIL_BANNER_CANVA_URL).toContain("/design/DAHb866XCIw/");
  });

  it("lists the banners in the Bowl event home areas and the brand tab", () => {
    const marketing = SJB_EVENT_AREAS.find((a) => a.id === "marketing");
    expect(marketing?.tools.map((t) => t.link.to)).toContain("/events/san-juan-bowl/email-banners");
    const bowl = builtInEvent("san-juan-bowl");
    const brand = bowl?.tabs.find((t) => t.id === "brand");
    expect(brand?.tools.map((t) => t.link.to)).toContain("/events/san-juan-bowl/email-banners");
  });

  it("keeps the email-banner card in Recent updates", () => {
    const first = SJB_RECENT_UPDATES.find((update) => update.title === "Email banners");
    expect(first?.title).toBe("Email banners");
    expect(first?.link?.to).toBe("/events/san-juan-bowl/email-banners");
  });
});
