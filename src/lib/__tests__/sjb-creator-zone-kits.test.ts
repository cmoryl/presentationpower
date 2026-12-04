import { describe, expect, it } from "vitest";
import { SJB_CREATOR_ZONE_KITS, SJB_CREATOR_ZONE_KIT_OVERVIEWS } from "../sjb-creator-zone-kits";

describe("Supplied Creator Zone test kits", () => {
  it("retains all twelve supplied kits and both overview boards", () => {
    expect(SJB_CREATOR_ZONE_KITS.map((kit) => kit.title)).toEqual(["Tunnel Run", "Go Long", "Touchdown", "Under The Lights", "Starring You", "Gameday Cover", "Take It To The Streets", "Deep Route", "Catch The Moon", "Loudest Fan", "Surf And Turf", "Big Game Energy"]);
    expect(SJB_CREATOR_ZONE_KIT_OVERVIEWS).toHaveLength(2);
  });
  it("matches five supplied previews and a distinct source pack to every kit", () => {
    expect(SJB_CREATOR_ZONE_KITS.map((kit) => kit.pieces.length)).toEqual(Array(12).fill(5));
    expect(new Set(SJB_CREATOR_ZONE_KITS.map((kit) => kit.sourcePack)).size).toBe(12);
    for (const kit of SJB_CREATOR_ZONE_KITS) {
      expect(kit.sourcePack).toMatch(/^\/__l5e\/assets-v1\/.+\.zip$/);
      expect(kit.pieces.map((piece) => piece.download?.split("-").slice(-1)[0])).toEqual(["33x80in.jpg", "33x80in.jpg", "48in.jpg", "sheet.jpg", "40x30in.jpg"]);
      expect(kit.pieces.every((piece) => piece.download?.includes(kit.board.download?.replace("-KitBoard.jpg", "") ?? "missing"))).toBe(true);
    }
  });
});