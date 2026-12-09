import { describe, expect, it } from "vitest";
import { SJB_EVENT, SJB_FRESNO_DOG_LOGO, SJB_SOUTH_ALABAMA_JAGUAR_LOGO } from "../san-juan-bowl";
import fresno from "../../assets/sjb-team-brand/2026-12-08/fresno-state-bulldogs-primary.png.asset.json";
import fresnoSvg from "../../assets/sjb-team-brand/2026-12-08/fresno-state-bulldogs-primary.svg.asset.json";
import fresnoDog from "../../assets/sjb-team-brand/fresno-state-bulldogs-dog.png.asset.json";
import fresnoDogAi from "../../assets/sjb-team-brand/fresno-state-bulldogs.ai.asset.json";
import jaguar from "../../assets/sjb-team-brand/2026-12-08/south-alabama-jaguars-primary.png.asset.json";
import jaguarHead from "../../assets/sjb-team-brand/2026-12-08/south-alabama-jaguar-head.png.asset.json";

describe("TransPerfect's supplied Bowl team logos", () => {
  it("uses the December 8 full Fresno State Bulldog as primary home/left artwork", () => {
    expect(SJB_EVENT.home.name).toBe("Fresno State");
    expect(SJB_EVENT.home.logo.filename).toBe("fresno-state-bulldogs.png");
    expect(SJB_EVENT.home.logo.url).toBe(fresno.url);
    expect(SJB_EVENT.home.logo.sha256).toBe("e999c14ba465815b7ce55a957810e1faeb640b980bbebf8157af028eee101145");
    expect(SJB_EVENT.home.logo.vectorUrl).toBe(fresnoSvg.url);
    expect([SJB_EVENT.home.logo.width, SJB_EVENT.home.logo.height]).toEqual([2500, 1807]);
    expect(SJB_EVENT.home.logo.suppliedBy).toBe("TransPerfect");
    expect(SJB_EVENT.home.logoStatus).toContain("must always face left");
  });
  it("retains DOG separately as alternate artwork with its vector master", () => {
    const alternate = SJB_FRESNO_DOG_LOGO;
    expect(SJB_EVENT.home.alternateLogos).toEqual([SJB_FRESNO_DOG_LOGO]);
    expect(alternate.filename).toBe("DOG.png");
    expect(alternate.url).toBe(fresnoDog.url);
    expect(alternate.width).toBe(1920);
    expect(alternate.height).toBe(1327);
    expect(alternate.sha256).toBe("4c3bfe8b8539951e2fa3c899e530c09f7e7ba3a0e6e5d152cef5c5a07b9b2016");
    expect(alternate.suppliedOriginalSha256).toBe("248f4f3670e16402c4fee5d7ae585f55110103e4954e2599e3088bf0f08c1841");
    expect(alternate.vectorFilename).toBe("DOG.ai");
    expect(alternate.vectorUrl).toBe(fresnoDogAi.url);
    expect(alternate.vectorSha256).toBe("55d236f8ca0976b99c4087bb1f434b11d392e2fd6140b7f2b10045b37843a615");
    expect(alternate.schoolApprovalRecorded).toBe(false);
  });
  it("uses the December 8 full South Alabama Jaguars lockup as primary away/right artwork", () => {
    expect(SJB_EVENT.away.name).toBe("South Alabama");
    expect(SJB_EVENT.away.logo.filename).toBe("south-alabama-jaguars.png");
    expect(SJB_EVENT.away.logo.url).toBe(jaguar.url);
    expect(SJB_EVENT.away.logo.sha256).toBe("80fd3f22c0dbfc4068ac1a4fe2f7f10adb6e885059b2ae3a63d45fdf8f0c030a");
    expect([SJB_EVENT.away.logo.width, SJB_EVENT.away.logo.height]).toEqual([2000, 1584]);
    expect(SJB_EVENT.away.logo.suppliedBy).toBe("TransPerfect");
  });
  it("keeps the supplied Jaguar-only mark as an editable alternate", () => {
    expect(SJB_EVENT.away.alternateLogos).toEqual([SJB_SOUTH_ALABAMA_JAGUAR_LOGO]);
    expect(SJB_SOUTH_ALABAMA_JAGUAR_LOGO.url).toBe(jaguarHead.url);
    expect(SJB_SOUTH_ALABAMA_JAGUAR_LOGO.filename).toBe("south-alabama-jaguars-only.png");
    expect(SJB_SOUTH_ALABAMA_JAGUAR_LOGO.vectorFilename).toBe("south-alabama-jaguars only.svg");
  });
  it("does not invent separate school approval", () => {
    expect(SJB_EVENT.home.logo.schoolApprovalRecorded).toBe(false);
    expect(SJB_EVENT.away.logo.schoolApprovalRecorded).toBe(false);
    expect(SJB_SOUTH_ALABAMA_JAGUAR_LOGO.schoolApprovalRecorded).toBe(false);
  });
});
