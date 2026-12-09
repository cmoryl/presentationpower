import { describe, expect, it } from "vitest";
import { SJB_EVENT_SIGNS, SJB_REGISTRATION_TABLE_WRAPS, SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER } from "./sjb-event-signs";
import { SJB_RETIRED_SIGN_SLUGS, sjbSignRetired } from "./sjb-retired-announcements";

const sign = (slug: string) => SJB_EVENT_SIGNS.find((s) => s.slug === slug);
const LOOKS = [["dark", false], ["dark", true], ["light", false], ["light", true]] as const;

describe("White Tailgate banner source preservation", () => {
  it("keeps the original 72 × 12.25 in artboard and separate original file", () => {
    expect(SJB_TAILGATE_WHITE_BANNER.wIn).toBe(72);
    expect(SJB_TAILGATE_WHITE_BANNER.hIn).toBe(12.25);
    expect(SJB_TAILGATE_WHITE_BANNER.pdf).toContain("tailgate-banner-white-wrap-review.pdf");
    expect(SJB_TAILGATE_LIVE_FILE.ai).toContain("tailgate_start2.ai");
    expect(SJB_TAILGATE_WHITE_BANNER.png).not.toBe(SJB_TAILGATE_LIVE_FILE.png);
  });
});

describe("TransPerfect's supplied table-wrap files", () => {
  for (const slug of ["table-wrap-main-front", "table-wrap-side-cube"]) {
    it(`${slug} serves TransPerfect's file for every ground and footer option`, () => {
      const s = sign(slug);
      expect(s).toBeDefined();
      const pdfs = new Set<string>();
      const pngs = new Set<string>();
      for (const [ground, footer] of LOOKS) {
        if (!s) throw new Error(`Missing supplied sign: ${slug}`);
        const look = s.look(ground, footer);
        expect("supplied" in look && look.supplied).toBe(true);
        expect(look.file).toBe(`${slug}-supplied`);
        expect(look.pdf).toContain(`${slug}-supplied.pdf`);
        expect(look.png).toContain(`${slug}-supplied.png`);
        expect(look.svg).toBe("");
        pdfs.add(look.pdf);
        pngs.add(look.png);
      }
      // One file for all four looks: the ground/footer switches must not swap TransPerfect's artwork.
      expect(pdfs.size).toBe(1);
      expect(pngs.size).toBe(1);
    });
  }

  it("the main front wrap keeps the 72 × 30 in size of the file TransPerfect supplied", () => {
    const s = sign("table-wrap-main-front");
    expect(s?.wIn).toBe(72);
    expect(s?.hIn).toBe(30);
    expect(s?.title).toBe("Table wrap · Main table front (TransPerfect’s updated file)");
  });

  it("every active sign serves TransPerfect's supplied file", () => {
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

  it("leaves only the two supplied table wraps active", () => {
    expect(SJB_EVENT_SIGNS.map((s) => s.slug)).toEqual(["table-wrap-main-front", "table-wrap-side-cube"]);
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

describe("Registration table faces", () => {
  it("lists three supplied 30 × 30 in versions with PDF and PNG", () => {
    expect(SJB_REGISTRATION_TABLE_WRAPS.map((w) => w.colour)).toEqual(["white", "sky", "gold"]);
    for (const w of SJB_REGISTRATION_TABLE_WRAPS) {
      expect([w.wIn, w.hIn]).toEqual([30, 30]);
      expect(w.pdf).toContain("/__l5e/assets-v1/");
      expect(w.png).toContain("/__l5e/assets-v1/");
    }
  });
});
