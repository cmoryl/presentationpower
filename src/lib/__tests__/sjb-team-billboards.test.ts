import { describe, expect, it } from "vitest";
import { SJB_TEAM_BILLBOARDS } from "../sjb-team-billboards";

describe("teams announcement billboards", () => {
  it("lists seven Canva pages with live links", () => {
    expect(SJB_TEAM_BILLBOARDS).toHaveLength(7);
    for (const b of SJB_TEAM_BILLBOARDS) expect(b.edit).toMatch(/^https:\/\/www\.canva\.com\/d\//);
  });
});
