import { describe, expect, it } from "vitest";
import { SJB_EVENT_SIGNS, SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER } from "./sjb-event-signs";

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

describe("Chris's supplied table-wrap files", () => {
  for (const slug of ["table-wrap-main-front", "table-wrap-side-cube"]) {
    it(`${slug} serves Chris's file for every ground and footer option`, () => {
      const s = sign(slug);
      expect(s).toBeDefined();
      const pdfs = new Set<string>();
      const pngs = new Set<string>();
      for (const [ground, footer] of LOOKS) {
        const look = s!.look(ground, footer);
        expect("supplied" in look && look.supplied).toBe(true);
        expect(look.file).toBe(`${slug}-supplied`);
        expect(look.pdf).toContain(`${slug}-supplied.pdf`);
        expect(look.png).toContain(`${slug}-supplied.png`);
        expect(look.svg).toBe("");
        pdfs.add(look.pdf);
        pngs.add(look.png);
      }
      // One file for all four looks: the ground/footer switches must not swap Chris's artwork.
      expect(pdfs.size).toBe(1);
      expect(pngs.size).toBe(1);
    });
  }

  it("the main front wrap keeps the 72 × 30 in size of the file Chris supplied", () => {
    const s = sign("table-wrap-main-front");
    expect(s?.wIn).toBe(72);
    expect(s?.hIn).toBe(30);
    expect(s?.title).toBe("Table wrap · Main table front (Chris’s updated file)");
  });

  it("generated signs still change with the ground and footer options", () => {
    const s = sign("vip-entrance-arch");
    expect(s).toBeDefined();
    const dark = s!.look("dark", false);
    const lightFooter = s!.look("light", true);
    expect("supplied" in dark && dark.supplied).toBe(false);
    expect(dark.pdf).toContain("vip-entrance-arch--dark.pdf");
    expect(lightFooter.pdf).toContain("vip-entrance-arch--light-footer.pdf");
  });
});

describe("Feather-flag look on tailgate and VIP signs", () => {
  const generated = ["vip-entrance-arch", "vip-exit-arch", "wayfinding-arrow-vip-entrance", "wayfinding-arrow-exit"];
  for (const slug of generated) {
    it(`${slug} has flag files with and without the footer`, () => {
      for (const footer of [false, true]) {
        const look = sign(slug)!.look("flag", footer);
        const v = `${slug}--flag${footer ? "-footer" : ""}`;
        expect(look.png).toContain(`${v}.png`);
        expect(look.pdf).toContain(`${v}.pdf`);
      }
    });
  }
  it("Chris's supplied table wraps stay unchanged under the flag look", () => {
    expect(sign("table-wrap-main-front")!.look("flag", false).file).toBe("table-wrap-main-front-supplied");
  });
  it("offers both VIP arches in the white table-wrap look with vector downloads", async () => {
    const { SJB_VIP_WHITE_ARCHES } = await import("./sjb-event-signs");
    expect(SJB_VIP_WHITE_ARCHES.map((a) => a.file)).toEqual(["vip-entrance-arch-white-wrap-review", "vip-exit-arch-white-wrap-review"]);
    for (const a of SJB_VIP_WHITE_ARCHES) { expect(a.pdf).toContain(`${a.file}.pdf`); expect(a.svg).toContain(`${a.file}.svg`); }
  });
});

describe("Chris's football wayfinding signs", () => {
  it("replace the generated sign with three supplied 36 x 48 in colourways", async () => {
    const { SJB_FOOTBALL_WAYFINDING } = await import("./sjb-event-signs");
    expect(sign("football-wayfinding-sky")).toBeUndefined();
    expect(SJB_FOOTBALL_WAYFINDING.map((w) => w.colour)).toEqual(["sky", "dark", "gold"]);
    for (const w of SJB_FOOTBALL_WAYFINDING) { expect([w.wIn, w.hIn]).toEqual([36, 48]); expect(w.pdf).toContain(`${w.file}.pdf`); expect(w.png).toContain(`${w.file}.png`); }
  });
});
