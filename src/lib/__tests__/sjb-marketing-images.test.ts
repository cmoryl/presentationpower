import { describe, expect, it } from "vitest";
import { SJB_MARKETING_IMAGES, SJB_MARKETING_STADIUM } from "../sjb-marketing-images";
import { sjbEventAreas } from "../event-registry";

describe("Bowl supplied marketing images", () => {
  it("keeps the stadium at native pixel size with a 300 DPI print copy and unchanged original", () => {
    expect([SJB_MARKETING_STADIUM.width, SJB_MARKETING_STADIUM.height, SJB_MARKETING_STADIUM.dpi]).toEqual([1440, 1920, 300]);
    expect(SJB_MARKETING_STADIUM.printWidthInches).toBe(SJB_MARKETING_STADIUM.width / 300);
    expect(SJB_MARKETING_STADIUM.printHeightInches).toBe(SJB_MARKETING_STADIUM.height / 300);
    expect(SJB_MARKETING_STADIUM.original).not.toBe(SJB_MARKETING_STADIUM.image);
    expect(SJB_MARKETING_STADIUM.originalDownload).toBe("Stadium_original.webp");
  });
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
  it("removes the retired Production image section from navigation for staff and visitors", () => {
    expect(sjbEventAreas(true).flatMap((area) => area.tools).some((tool) => tool.link?.hash === "bowl-marketing-images")).toBe(false);
    expect(sjbEventAreas(false).flatMap((area) => area.tools).some((tool) => tool.link?.hash === "bowl-marketing-images")).toBe(false);
  });
});