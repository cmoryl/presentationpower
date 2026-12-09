// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SjbAreaPage, SjbAreaChecklist, areaInitialOpen, type SjbAreaSection } from "./SjbAreaPage";

const route = vi.hoisted(() => ({ hash: "" }));
vi.mock("@tanstack/react-router", () => ({ useLocation: () => route }));
vi.mock("@/components/events/SjbShare", () => ({ SjbShell: ({ children }: { children: React.ReactNode }) => <>{children}</> }));
vi.mock("@/components/events/PlanZoomFrame", () => ({ PlanZoomFrame: ({ children }: { children: React.ReactNode }) => <>{children}</> }));

const sections: SjbAreaSection[] = [
  { id: "stage", title: "Stage", icon: "stadium", status: "Current", sentence: "Existing stage.", content: <p>Stage files</p> },
  { id: "live-files", title: "Live files", icon: "production", status: "Test", sentence: "Existing sources.", content: <a href="/source.ai">Designer source</a> },
  { id: "open-items", title: "Open items", icon: "production", status: "Waiting", sentence: "Recorded decisions.", content: <SjbAreaChecklist items={["Vendor sizes needed."]} /> },
];
let container: HTMLDivElement;
let root: Root;
beforeEach(() => {
  route.hash = "";
  vi.useFakeTimers();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.spyOn(window, "scrollBy").mockImplementation(() => {});
  container = document.createElement("div"); document.body.append(container); root = createRoot(container);
});
afterEach(() => { act(() => root.unmount()); container.remove(); vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
function render() { act(() => root.render(<SjbAreaPage title="Tailgate" caption="Existing stage" sections={sections} />)); }

describe("Shared area section behavior", () => {
  it("opens only the first section by default", () => {
    render();
    expect([...container.querySelectorAll("details[open]")].map(item => item.id)).toEqual(["stage"]);
  });
  it("opens and focuses a section selected from the strip", () => {
    render();
    const link = container.querySelector<HTMLAnchorElement>('nav a[href="#live-files"]');
    expect(link).not.toBeNull();
    act(() => link?.click());
    act(() => vi.advanceTimersByTime(300));
    expect(container.querySelector<HTMLDetailsElement>("#live-files")?.open).toBe(true);
    expect(document.activeElement?.id).toBe("live-files");
    expect(container.querySelector<HTMLDetailsElement>("#open-items")?.open).toBe(false);
  });
  it("honors an incoming anchor without opening unrelated sections", () => {
    route.hash = "open-items"; render();
    act(() => vi.advanceTimersByTime(300));
    expect([...container.querySelectorAll("details[open]")].map(item => item.id)).toEqual(["stage", "open-items"]);
    expect(document.activeElement?.id).toBe("open-items");
  });
  it("ignores a missing anchor and retains the first section", () => {
    expect([...areaInitialOpen("stage", "unknown", sections.map(section => section.id))]).toEqual(["stage"]);
  });
});