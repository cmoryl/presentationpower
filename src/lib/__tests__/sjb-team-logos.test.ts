import { describe, expect, it } from "vitest";
import { SJB_EVENT } from "../san-juan-bowl";
import fresno from "../../assets/sjb-team-brand/fresno-state-bulldogs.png.asset.json";
import jaguar from "../../assets/sjb-team-brand/south-alabama-jaguars.png.asset.json";

describe("Chris's supplied Bowl team logos", () => {
  it("assigns fs.png to the home/left Fresno State team", () => {
    expect(SJB_EVENT.home.name).toBe("Fresno State");
    expect(SJB_EVENT.home.logo.filename).toBe("fs.png");
    expect(SJB_EVENT.home.logo.url).toBe(fresno.url);
    expect(SJB_EVENT.home.logo.suppliedBy).toBe("Chris");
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
