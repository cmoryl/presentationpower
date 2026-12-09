// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { SjbComingSoon } from "./SjbComingSoon";

const session = vi.hoisted(() => ({ userId: undefined as string | null | undefined }));
vi.mock("@/hooks/use-session-user", () => ({ useSessionUser: () => session.userId }));
vi.mock("./SjbShare", () => ({ SjbShell: ({ children }: { children: React.ReactNode }) => <>{children}</> }));

describe("Coming-soon content access", () => {
  it.each(["Main stage", "Creator Zone", "Production"])("withholds %s working content until a session is confirmed", title => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const container = document.createElement("div");
    const root = createRoot(container);
    const mounted = vi.fn();
    function WorkingContent() { mounted(); return <a href="/private-source.ai">Working file</a>; }
    try {
      for (const userId of [undefined, null, ""]) {
        session.userId = userId;
        act(() => root.render(<SjbComingSoon title={title}><WorkingContent /></SjbComingSoon>));
        expect(mounted).not.toHaveBeenCalled();
        expect(container.querySelector('a[href="/private-source.ai"]')).toBeNull();
      }
      session.userId = "confirmed-staff-session";
      act(() => root.render(<SjbComingSoon title={title}><WorkingContent /></SjbComingSoon>));
      expect(mounted).toHaveBeenCalled();
      expect(container.querySelector('a[href="/private-source.ai"]')).not.toBeNull();
    } finally { act(() => root.unmount()); vi.unstubAllGlobals(); }
  });
});