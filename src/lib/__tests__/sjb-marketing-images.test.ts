import { describe, expect, it } from "vitest";
import { SJB_MARKETING_IMAGES } from "../sjb-marketing-images";
import { sjbEventAreas } from "../event-registry";

describe("Bowl supplied marketing images", () => {
  it("preserves the six supplied stock identifiers and original sizes", () => {
    expect(SJB_MARKETING_IMAGES.map((image) => [image.stockId, image.width, image.height])).toEqual([
      ["626425451", 1280, 1920], ["626425613", 1920, 1280], ["626425616", 1920, 1280],
      ["2088424402", 1920, 861], ["609512696", 1920, 1280], ["2728018009", 1920, 1094],
    ]);
    expect(SJB_MARKETING_IMAGES.map((image) => image.download)).toEqual(SJB_MARKETING_IMAGES.map((image) => `shutterstock_${image.stockId}.jpg`));
  });
  it("records the user's marketing licence confirmation for each image", () => {
    expect(SJB_MARKETING_IMAGES.map((image) => image.licensing)).toEqual(Array(6).fill("user-confirmed"));
    expect(SJB_MARKETING_IMAGES.map((image) => image.tier)).toEqual(Array(6).fill(3));
  });
  it("keeps designer image navigation signed-in only", () => {
    expect(sjbEventAreas(true).flatMap((area) => area.tools).some((tool) => tool.link?.hash === "bowl-marketing-images")).toBe(true);
    expect(sjbEventAreas(false).flatMap((area) => area.tools).some((tool) => tool.link?.hash === "bowl-marketing-images")).toBe(false);
  });
});