import { describe, expect, it } from "vitest";
import { SJB_EVENT_SIGNS, SJB_REGISTRATION_TABLE_WRAPS, SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER } from "./sjb-event-signs";
import { SJB_RETIRED_SIGN_SLUGS, sjbSignRetired } from "./sjb-retired-announcements";

const sign = (slug: string) => SJB_EVENT_SIGNS.find((s) => s.slug === slug);

describe("White Tailgate banner source preservation", () => {
  it("keeps the original 72 × 12.25 in artboard and separate original file", () => {
    expect(SJB_TAILGATE_WHITE_BANNER.wIn).toBe(72);
    expect(SJB_TAILGATE_WHITE_BANNER.hIn).toBe(12.25);
    expect(SJB_TAILGATE_WHITE_BANNER.pdf).toContain("tailgate-banner-white-wrap-review.pdf");
    expect(SJB_TAILGATE_LIVE_FILE.ai).toContain("tailgate_start2.ai");
    expect(SJB_TAILGATE_WHITE_BANNER.png).not.toBe(SJB_TAILGATE_LIVE_FILE.png);
  });
});

describe("Withdrawn WELCOME table wraps (TransPerfect, December 11)", () => {
  const WITHDRAWN = ["table-wrap-main-front", "table-wrap-side-cube"] as const;

  it("keeps both withdrawn table wraps out of the active sign listing", () => {
    for (const slug of WITHDRAWN) {
      expect(sjbSignRetired(slug)).toBe(true);
      expect(sign(slug)).toBeUndefined();
    }
  });

  it("keeps the withdrawn rows and their supplied sizes recoverable in the source manifest", async () => {
    const manifest = (await import("./sjb-event-signs-tailgate.json")).default as { slug: string; wIn: number; hIn: number }[];
    for (const slug of WITHDRAWN) expect(manifest.some((p) => p.slug === slug)).toBe(true);
    const front = manifest.find((p) => p.slug === "table-wrap-main-front");
    expect([front?.wIn, front?.hIn]).toEqual([72, 30]);
  });

  it("every sign still active serves TransPerfect's supplied file", () => {
    for (const s of SJB_EVENT_SIGNS) {
      const look = s.look("dark", false);
      expect("supplied" in look && look.supplied).toBe(true);
    }
  });
});

describe("Retired VIP arches and wayfinding arrows", () => {
  it("keeps all four retired signs out of the active listing", () => {
    for (const slug of SJB_RETIRED_SIGN_SLUGS) expect(sign(slug)).toBeUndefined();
  });

  it("keeps the retired rows recoverable in the source manifest", async () => {
    const manifest = (await import("./sjb-event-signs-tailgate.json")).default as { slug: string }[];
    for (const slug of SJB_RETIRED_SIGN_SLUGS) {
      expect(sjbSignRetired(slug)).toBe(true);
      expect(manifest.some((p) => p.slug === slug)).toBe(true);
    }
  });

  it("leaves no generated or withdrawn sign in the active listing", () => {
    expect(SJB_EVENT_SIGNS).toEqual([]);
  });
});

describe("TransPerfect's football wayfinding signs", () => {
  it("uses the December 8 updated live files for all three colours", async () => {
    const { SJB_FOOTBALL_WAYFINDING } = await import("./sjb-event-signs");
    expect(SJB_FOOTBALL_WAYFINDING.map((w) => w.file)).toEqual([
      "football-wayfinding-sky-updated-20261208-v3",
      "football-wayfinding-dark-updated-20261208-v3",
      "football-wayfinding-gold-updated-20261208-v3",
    ]);
    for (const w of SJB_FOOTBALL_WAYFINDING) {
      expect(w.pdf).not.toBe("");
      expect(w.png).not.toBe("");
    }
  });
  it("replace the generated sign with three supplied 36 x 48 in colourways", async () => {
    const { SJB_FOOTBALL_WAYFINDING } = await import("./sjb-event-signs");
    expect(sign("football-wayfinding-sky")).toBeUndefined();
    expect(SJB_FOOTBALL_WAYFINDING.map((w) => w.colour)).toEqual(["sky", "dark", "gold"]);
    for (const w of SJB_FOOTBALL_WAYFINDING) { expect([w.wIn, w.hIn]).toEqual([36, 48]); expect(w.pdf).toContain(`${w.file}.pdf`); expect(w.png).toContain(`${w.file}.png`); }
  });
});

describe("Registration table faces and cubes", () => {
  it("lists three supplied faces plus the two released diagonal cubes, all 30 × 30 in with PDF and PNG", () => {
    expect(SJB_REGISTRATION_TABLE_WRAPS.filter((w) => w.supplied).map((w) => w.colour)).toEqual(["white", "sky", "gold"]);
    expect(SJB_REGISTRATION_TABLE_WRAPS.filter((w) => !w.supplied).map((w) => w.colour)).toEqual(["sky", "gold"]);
    for (const w of SJB_REGISTRATION_TABLE_WRAPS) {
      expect([w.wIn, w.hIn]).toEqual([30, 30]);
      expect(w.pdf).toContain("/__l5e/assets-v1/");
      expect(w.png).toContain("/__l5e/assets-v1/");
    }
  });
});
