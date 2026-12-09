// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { SjbBadgesPage } from "./SjbMerchPages";
import { SJB_CREDENTIAL_FILE_KEYS } from "@/lib/sjb-credential-badges";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";

vi.mock("@/components/events/SjbPrivateAssets", () => ({ useSjbIsAdmin: () => true }));
vi.mock("@/lib/sjb-credential-files.functions", () => ({ getSjbCredentialFiles: vi.fn() }));
vi.mock("@tanstack/react-query", () => ({ useQuery: () => ({ data: { urls: Object.fromEntries(SJB_CREDENTIAL_FILE_KEYS.map(key => [key, `/admin-proof/${key}`])) } }) }));
vi.mock("./SjbShirtPhotos", () => ({ SjbShirtPhotos: () => null }));
vi.mock("@/components/events/SjbLanyards", () => ({ SjbLanyards: () => null }));

describe("Badge and credential live sources withheld", () => {
  it("keeps live-file URLs out of the credential workstream while preserving the record", () => {
    const credentials = SJB_WORKSTREAMS.find(work => work.id === "credentials");
    expect(credentials).toBeDefined();
    expect(credentials?.liveFile.url).toBeUndefined();
    expect(credentials?.status).toBe("live");
  });
  it("offers no live-source links even to admins, retaining all private proof downloads", () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    const root = createRoot(container);
    try {
      act(() => root.render(<SjbBadgesPage />));
      const links = [...container.querySelectorAll<HTMLAnchorElement>("a")];
      expect(links.length).toBe(15); // PNG + JPG badge, printer ZIP and twelve credential PNGs.
      expect(links.some(link => /canva\.com|canva\.link/i.test(link.href))).toBe(false);
      expect(links.every(link => link.hasAttribute("download"))).toBe(true);
    } finally { act(() => root.unmount()); vi.unstubAllGlobals(); }
  });
});