import { describe, expect, it } from "vitest";
import { SJB_AREA_SCENES } from "./sjb-area-scenes";
import { SJB_NAV_PILLARS } from "./sjb-nav-pillars";

describe("Bowl event-area example scenes", () => {
  it("gives every event area on the home page one example picture", () => {
    const ids = SJB_NAV_PILLARS.flatMap(p => [...p.areas]);
    expect(ids).toHaveLength(14);
    for (const id of ids) expect(SJB_AREA_SCENES[id]?.image, id).toBeTruthy();
    expect(Object.keys(SJB_AREA_SCENES).sort()).toEqual([...ids].sort());
  });
  it("labels the Creator Zone and stadium pictures as not the real thing", () => {
    expect(SJB_AREA_SCENES["creator-zone"]?.caption).toContain("not a Creator Zone design");
    expect(SJB_AREA_SCENES["venue"]?.caption).toContain("not the stadium");
  });
});
