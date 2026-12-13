// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { SjbEventAreas } from "./SjbEventAreas";

vi.mock("@/hooks/use-session-user", () => ({ useSessionUser: () => null }));
vi.mock("@tanstack/react-router", () => ({ Link: ({ to, hash, children, ...props }: { to: string; hash?: string; children: React.ReactNode }) => <a href={`${to}${hash ? `#${hash}` : ""}`} {...props}>{children}</a> }));

describe("Focused Bowl area browsing", () => {
  it("keeps signed-out coming-soon areas disabled and their destinations absent", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      act(() => root.render(<SjbEventAreas />));
      const staging = Array.from(container.querySelectorAll("button")).find(button => button.textContent?.includes("Staging & precinct"));
      expect(staging).toBeDefined();
      act(() => staging?.click());
      const creator = Array.from(container.querySelectorAll("button")).find(button => button.textContent?.includes("Creator Zone"));
      expect(creator).toBeUndefined();
      expect(container.textContent ?? "").not.toMatch(/creator zone/i);
      expect(container.querySelector('a[href*="creator-zone"]')).toBeNull();
      expect(container.querySelector('a[href*="main-stage"]')).toBeNull();
    } finally { act(() => root.unmount()); vi.unstubAllGlobals(); }
  });
});