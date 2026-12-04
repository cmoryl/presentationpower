import { describe, expect, it } from "vitest";
import { SJB_FEATHER_FLAGS, SJB_FEATHER_FLAG_ILLUSTRATOR } from "../sjb-feather-flags";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";

describe("Supplied Bowl feather flags", () => {
  it("preserves the three supplied designs and measured source page dimensions", () => {
    expect(SJB_FEATHER_FLAGS.map((flag) => [flag.id, flag.widthInches, flag.heightInches])).toEqual([
      ["flag-1", 24.5, 105.5], ["flag-2", 24.5, 105.5], ["flag-3", 24.5, 105.5],
    ]);
    expect(SJB_FEATHER_FLAG_ILLUSTRATOR.artboards).toBe(3);
    expect(SJB_FEATHER_FLAG_ILLUSTRATOR.filename).toBe("3_flags.ai");
  });
  it("attaches all three PDF originals and previews to the existing Tier 2 workstream", () => {
    const work = SJB_WORKSTREAMS.find((entry) => entry.id === "feather-flags");
    expect(work?.tier).toBe(2);
    expect(work?.previews?.map((preview) => preview.url)).toEqual(SJB_FEATHER_FLAGS.map((flag) => flag.image));
    expect(work?.links?.map((link) => link.url)).toEqual(SJB_FEATHER_FLAGS.map((flag) => flag.pdf));
    expect(new Set(SJB_FEATHER_FLAGS.map((flag) => flag.pdf)).size).toBe(3);
  });
});