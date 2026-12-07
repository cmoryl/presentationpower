import { describe, expect, it } from "vitest";
import { SJB_EVENT, SJB_FRESNO_DOG_LOGO } from "../san-juan-bowl";
import fresno from "../../assets/sjb-team-brand/fresno-state-bulldogs.png.asset.json";
import fresnoDog from "../../assets/sjb-team-brand/fresno-state-bulldogs-dog.png.asset.json";
import fresnoDogAi from "../../assets/sjb-team-brand/fresno-state-bulldogs.ai.asset.json";
import jaguar from "../../assets/sjb-team-brand/south-alabama-jaguars.png.asset.json";

describe("Chris's supplied Bowl team logos", () => {
  it("keeps fs.png as the primary home/left Fresno State logo", () => {
    expect(SJB_EVENT.home.name).toBe("Fresno State");
    expect(SJB_EVENT.home.logo.filename).toBe("fs.png");
    expect(SJB_EVENT.home.logo.url).toBe(fresno.url);
    expect(SJB_EVENT.home.logo.sha256).toBe("f894c93818d0b48b94adcb60a623195176e5bb1e2eef43bf426bb614294f347a");
    expect(SJB_EVENT.home.logo.suppliedBy).toBe("Chris");
    expect(SJB_EVENT.home.logoStatus).toContain("must always face left");
  });
  it("lists DOG separately as alternate artwork with its vector master", () => {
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
    expect(SJB_EVENT.home.logoStatus).toContain("not a replacement");
  });
  it("assigns ja.png to the away/right South Alabama team", () => {
    expect(SJB_EVENT.away.name).toBe("South Alabama");
    expect(SJB_EVENT.away.logo.filename).toBe("ja.png");
    expect(SJB_EVENT.away.logo.url).toBe(jaguar.url);
    expect(SJB_EVENT.away.logo.suppliedBy).toBe("Chris");
  });
  it("does not invent separate school approval", () => {
    expect(SJB_EVENT.home.logo.schoolApprovalRecorded).toBe(false);
    expect(SJB_EVENT.away.logo.schoolApprovalRecorded).toBe(false);
  });
});
