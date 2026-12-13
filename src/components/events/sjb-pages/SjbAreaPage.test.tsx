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
function render(navPreviews?: Readonly<Record<string, string>>) { act(() => root.render(<SjbAreaPage title="Tailgate" caption="Existing stage" sections={sections} navPreviews={navPreviews} />)); }

describe("Shared area section behavior", () => {
  it("keeps every content section open independently of the navigation chooser", () => {
    render();
    expect(container.querySelectorAll("[data-area-section] details").length).toBe(0);
    expect(container.querySelector("select")).toBeNull();
    expect([...container.querySelectorAll("[data-area-section]")].map(item => item.id)).toEqual(["stage", "live-files", "open-items"]);
  });
  it("focuses and marks a section selected from the tabs", () => {
    render();
    const chooser = container.querySelector("nav details");
    if (!(chooser instanceof HTMLDetailsElement)) throw new Error("Missing section chooser");
    chooser.open = true;
    const link = container.querySelector<HTMLAnchorElement>('nav a[href="#live-files"]');
    act(() => link?.click());
    act(() => vi.advanceTimersByTime(300));
    expect(document.activeElement?.id).toBe("live-files");
    expect(link?.getAttribute("aria-current")).toBe("location");
    expect(chooser.open).toBe(false);
  });
  it("honors an incoming anchor", () => {
    route.hash = "open-items"; render();
    act(() => vi.advanceTimersByTime(300));
    expect(document.activeElement?.id).toBe("open-items");
  });
  it("glides to a chosen section without changing reduced-motion preferences", () => {
    render();
    act(() => container.querySelector<HTMLAnchorElement>('nav a[href="#live-files"]')?.click());
    expect(window.scrollBy).toHaveBeenCalledWith(expect.objectContaining({ behavior: "smooth" }));
  });
  it("uses an instant section jump when reduced motion is requested", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
    render();
    act(() => container.querySelector<HTMLAnchorElement>('nav a[href="#live-files"]')?.click());
    expect(window.scrollBy).toHaveBeenCalledWith(expect.objectContaining({ behavior: "instant" }));
  });
  it("keeps active navigation in its own scroll container without scrolling the whole page", () => {
    const scrollIntoView = vi.fn();
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: scrollIntoView });
    render();
    const link = container.querySelector<HTMLAnchorElement>('nav a[href="#live-files"]');
    act(() => link?.click());
    expect(document.activeElement?.id).toBe("live-files");
    expect(scrollIntoView).not.toHaveBeenCalled();
    delete (HTMLElement.prototype as Partial<HTMLElement>).scrollIntoView;
  });
  it("uses visual cards as direct links to the same open sections", () => {
    render({ stage: "/stage-preview.jpg" });
    const browse = container.querySelector("#area-browse")?.closest("section");
    expect(browse?.querySelector('img[src="/stage-preview.jpg"]')?.className).toContain("object-contain");
    const link = browse?.querySelector<HTMLAnchorElement>('a[href="#live-files"]');
    expect(link?.textContent).toContain("Open section");
    act(() => link?.click());
    act(() => vi.advanceTimersByTime(300));
    expect(document.activeElement?.id).toBe("live-files");
    expect(container.querySelector('nav a[href="#live-files"]')?.getAttribute("aria-current")).toBe("location");
  });
  it("ignores a missing anchor and retains the first section", () => {
    expect([...areaInitialOpen("stage", "unknown", sections.map(section => section.id))]).toEqual(["stage"]);
  });
});