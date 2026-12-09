// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { ProductionVisuals } from "./ProductionVisuals";

describe("Unfinished creative visibility", () => {
  it("marks every unfinished preview with the review-only label", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      act(() => root.render(<ProductionVisuals notForRelease="In progress · Not for release" visuals={[{ label: "A", image: "/a.png", source: "A" }, { label: "B", image: "/b.png", source: "B" }]} />));
      const marks = [...container.querySelectorAll("[data-not-for-release]")];
      expect(marks).toHaveLength(2);
      expect(marks.every(mark => mark.textContent === "In progress · Not for release")).toBe(true);
    } finally { act(() => root.unmount()); vi.unstubAllGlobals(); }
  });
});
