import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_B_REFERENCE, SJB_TAILGATE_B_REFERENCE_PIECES } from "../sjb-tailgate-b-reference";
import { SJB_TAILGATE_STAGE_LOOKS } from "../sjb-tailgate-stage-looks";

describe("Separate Look B reference review", () => {
  it("keeps the reference review unapproved and A alone current", () => {
    expect(SJB_TAILGATE_B_REFERENCE.status).toBe("Test look, not approved");
    expect(SJB_TAILGATE_STAGE_LOOKS.filter(look => look.status === "Current").map(look => look.id)).toEqual(["a"]);
  });
  it("has eight separately registered review PDFs without replacing original B", () => {
    const pdfs = SJB_TAILGATE_B_REFERENCE_PIECES.filter(piece => piece.pdf);
    expect(pdfs).toHaveLength(8);
    expect(new Set(SJB_TAILGATE_B_REFERENCE_PIECES.map(piece => piece.id)).size).toBe(10);
    const original = SJB_TAILGATE_STAGE_LOOKS.find(look => look.id === "b");
    expect(original?.pieces).toHaveLength(8);
    expect(pdfs.every(piece => original?.pieces.every(old => old.pdf !== piece.pdf))).toBe(true);
  });
  it("preserves the registered pennant size and explicitly raster-limited ground dimensions", () => {
    const pennants = SJB_TAILGATE_B_REFERENCE_PIECES.filter(piece => piece.id.startsWith("pennant"));
    expect(pennants).toHaveLength(2);
    for (const piece of pennants) {
      expect([piece.widthIn, piece.heightIn]).toEqual([84, 240]);
      expect(piece.pixels).toEqual([2400, 6857]);
      expect(piece.kind).toBe("Raster ground + original vector badge");
    }
  });
  it("never assigns invented finished sizes to the two new header studies", () => {
    const headers = SJB_TAILGATE_B_REFERENCE_PIECES.filter(piece => piece.id.startsWith("header"));
    expect(headers).toHaveLength(2);
    for (const piece of headers) {
      expect(piece.widthIn).toBeUndefined();
      expect(piece.heightIn).toBeUndefined();
      expect(piece.pdf).toBeUndefined();
    }
  });
});