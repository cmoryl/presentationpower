import { describe, expect, it } from "vitest";
import { SJB_CREATOR_ZONE_DEMOS } from "../sjb-creator-zone-demos";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";

describe("Creator Zone saved demo references", () => {
  it("keeps six interactive demos and five backdrop/scene pages from existing Canva files", () => {
    expect(SJB_CREATOR_ZONE_DEMOS.map((group) => group.visuals.length)).toEqual([6, 5]);
    expect(SJB_CREATOR_ZONE_DEMOS.flatMap((group) => group.visuals).map((visual) => visual.sourceUrl)).toEqual([
      "https://www.canva.com/design/DAHcnLd-JU0/edit", "https://www.canva.com/design/DAHcnNLUZ9I/edit",
      "https://www.canva.com/design/DAHcnA2RMu4/edit", "https://www.canva.com/design/DAHcnE3PA48/edit",
      "https://www.canva.com/design/DAHcnHglirU/edit", "https://www.canva.com/design/DAHcnPfLwK4/edit",
      "https://www.canva.com/design/DAHcnMQiZLM/edit", ...Array.from({ length: 4 }, () => "https://www.canva.com/design/DAHcnI4Vu9c/edit"),
    ]);
  });
  it("does not overwrite the two existing live-file backdrop previews or concept status", () => {
    const work = SJB_WORKSTREAMS.find((entry) => entry.id === "creator-zone");
    expect(work?.previews).toHaveLength(2);
    expect(work?.status).toBe("concept");
    const demos = SJB_CREATOR_ZONE_DEMOS.flatMap((group) => group.visuals);
    expect(new Set(demos.map((visual) => visual.image)).size).toBe(11);
    expect(demos.every((visual) => visual.image.startsWith("private:sjb-comps/"))).toBe(true);
  });
});