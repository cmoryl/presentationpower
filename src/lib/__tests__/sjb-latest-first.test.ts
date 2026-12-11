import { describe, expect, it } from "vitest";
import { sjbLatestFirst, SJB_BILLBOARD_SECTION_DATES } from "@/lib/sjb-latest-first";
const order = (o: Record<string, string>) => sjbLatestFirst(Object.entries(o).map(([id, updated]) => ({ id, updated }))).map((s) => s.id);
describe("newest-first Bowl sections", () => {
  it("puts the newest billboards on top", () => {
    expect(order(SJB_BILLBOARD_SECTION_DATES)).toEqual(["matchup", "entertainment", "talent", "team", "selected", "banners"]);
  });
});
