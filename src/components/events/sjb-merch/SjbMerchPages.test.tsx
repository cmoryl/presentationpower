// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { SjbBadgesPage, SjbShirtsPage } from "./SjbMerchPages";
import { SJB_SHIRT_MOCKUPS } from "@/lib/sjb-shirt-mockups";
import { SJB_CREDENTIAL_FILE_KEYS } from "@/lib/sjb-credential-badges";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";

const access = vi.hoisted(() => ({ admin: true }));
vi.mock("@/components/events/SjbPrivateAssets", () => ({ useSjbIsAdmin: () => access.admin }));
vi.mock("@/components/events/PlanZoomFrame", () => ({ PlanZoomFrame: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock("@/lib/sjb-credential-files.functions", () => ({ getSjbCredentialFiles: vi.fn() }));
vi.mock("@tanstack/react-query", () => ({ useQuery: () => ({ data: { urls: Object.fromEntries(SJB_CREDENTIAL_FILE_KEYS.map(key => [key, `/admin-proof/${key}`])) } }) }));
vi.mock("./SjbShirtPhotos", () => ({ SjbShirtPhotos: () => null }));
vi.mock("@/components/events/SjbLanyards", () => ({ SjbLanyards: () => null }));

describe("Badge and credential live sources withheld", () => {
  it("keeps navy and mid-gray shirt comps private and absent for non-admins", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    access.admin = false;
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      act(() => root.render(<SjbShirtsPage />));
      expect(container.querySelector('#shirt-mockups')).toBeNull();
      expect(SJB_SHIRT_MOCKUPS).toHaveLength(4);
      expect(SJB_SHIRT_MOCKUPS.filter(mockup => mockup.colour === 'Mid gray').map(mockup => mockup.id)).toEqual(['studio-mid-gray', 'hanger-mid-gray']);
      for (const mockup of SJB_SHIRT_MOCKUPS) {
        expect(mockup.image.startsWith('private:sjb-comps/sjb-shirt-audit/')).toBe(true);
        expect(container.querySelector(`img[src="${mockup.image}"]`)).toBeNull();
      }
    } finally { access.admin = true; act(() => root.unmount()); vi.unstubAllGlobals(); }
  });
  it("offers admins all four shirt review images but no comp downloads", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      act(() => root.render(<SjbShirtsPage />));
      const section = container.querySelector('#shirt-mockups');
      expect(section?.querySelectorAll('img')).toHaveLength(4);
      expect(section?.querySelectorAll('[download]')).toHaveLength(0);
      const work = SJB_WORKSTREAMS.find(w => w.id === 'matchup-tee-photographic-comps');
      expect(work?.adminOnly).toBe(true);
      expect(work?.status).toBe('in review');
    } finally { act(() => root.unmount()); vi.unstubAllGlobals(); }
  });
  it("keeps live-file URLs out of the credential workstream while preserving the record", () => {
    const credentials = SJB_WORKSTREAMS.find(work => work.id === "credentials");
    expect(credentials).toBeDefined();
    expect(credentials?.liveFile.url).toBeUndefined();
    expect(credentials?.status).toBe("live");
  });
  it("offers no download or live-source links even to admins", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      act(() => root.render(<SjbBadgesPage />));
      const links = [...container.querySelectorAll<HTMLAnchorElement>("a")];
      expect(links.length).toBe(0);
      expect(links.some(link => /canva\.com|canva\.link/i.test(link.href))).toBe(false);
      expect(container.querySelectorAll("[download]").length).toBe(0);
    } finally { act(() => root.unmount()); vi.unstubAllGlobals(); }
  });
});