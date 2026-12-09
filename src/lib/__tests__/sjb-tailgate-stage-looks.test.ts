import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_STAGE_LOOKS, stageLookFromSearch } from "../sjb-tailgate-stage-looks";
import { SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_PIECES } from "../sjb-tailgate-stage";
import { SJB_SELECTABLE_ASSETS } from "../sjb-asset-selection";
import { SJB_DESIGNER_FILES } from "../sjb-designer-files";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";

describe("Tailgate comparison without changing current artwork", () => {
  it("defaults to A and opens B or C only when explicitly requested", () => {
    expect(stageLookFromSearch("")).toBe("a");
    expect(stageLookFromSearch("?stageLook=b")).toBe("b");
    expect(stageLookFromSearch("?stageLook=c")).toBe("c");
    expect(stageLookFromSearch("?stageLook=unknown")).toBe("a");
  });
  it("keeps A's exact piece list, files and current state", () => {
    const a = SJB_TAILGATE_STAGE_LOOKS.find(look => look.id === "a");
    expect(a?.pieces).toBe(SJB_TAILGATE_STAGE_PIECES);
    expect(a?.elevation).toBe(SJB_TAILGATE_STAGE_PACKAGE.elevation);
    expect(a?.combinedPdf).toBe(SJB_TAILGATE_STAGE_PACKAGE.combinedPdf);
    expect(a?.zip).toBe(SJB_TAILGATE_STAGE_PACKAGE.zip);
    expect(SJB_TAILGATE_STAGE_LOOKS.filter(look => look.status === "Current").map(look => look.id)).toEqual(["a"]);
    expect(SJB_WORKSTREAMS.find(work => work.id === "tailgate-dimensions")?.status).toBe("built from designer's file · awaiting TransPerfect's review");
  });
  for (const id of ["b", "c"] as const) {
    it(`${id.toUpperCase()} has four strips, two pennants, front and badge at supplied sizes`, () => {
      const look = SJB_TAILGATE_STAGE_LOOKS.find(item => item.id === id);
      expect(look?.pieces).toHaveLength(8);
      expect(look?.pieces.filter(piece => piece.group === "strips").map(piece => [piece.wIn, piece.hIn])).toEqual([[20, 240], [20, 240], [20, 240], [20, 240]]);
      expect(look?.pieces.filter(piece => piece.group === "pennants").map(piece => [piece.wIn, piece.hIn])).toEqual([[84, 240], [84, 240]]);
      expect(look?.pieces.find(piece => piece.group === "front")).toMatchObject({ wIn: 384, hIn: 60 });
      expect(look?.pieces.find(piece => piece.group === "badge")).toMatchObject({ wIn: 86.33, hIn: 84 });
      expect(look?.pieces.every(piece => piece.id.endsWith(`-${id}`))).toBe(true);
    });
    it(`${id.toUpperCase()} remains a test and never enters current Master Assets or Designer files`, () => {
      const look = SJB_TAILGATE_STAGE_LOOKS.find(item => item.id === id);
      expect(look?.status).toBe("Test look, not approved");
      for (const piece of look?.pieces.filter(piece => piece.group !== 'badge') ?? []) {
        expect(SJB_SELECTABLE_ASSETS.some(asset => asset.url === piece.pdf)).toBe(false);
        expect(SJB_DESIGNER_FILES.some(set => set.files.some(file => file.url === piece.pdf))).toBe(false);
      }
      expect(SJB_WORKSTREAMS.find(work => work.id === "tailgate-dimensions")?.links?.some(link => link.url === look?.zip)).toBe(true);
    });
  }
});