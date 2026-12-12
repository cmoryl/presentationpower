import type { SjbTalentBannerSize } from "@/lib/sjb-talent-banner";

/** TransPerfect's two "SJB Team Matchup" ad looks (South Alabama vs Fresno State, El Gran Combo pre-game,
 * Myke Towers half-time), updated by the owner in Canva on December 10, 2026: Set 1 Stacked (DAHdWpZH5Mc) and
 * Set 2 Side-by-Side (DAHdWx6QMDg). Every other size is its own Canva file with the same pieces repositioned
 * for its shape, in English and Spanish. Ticketera sizes swap the date for "SAN JUAN" and drop the kickoff time
 * (Ticketera rule). Metadata-clean PNGs. Approved for release by TransPerfect on December 12, 2026. */
export const SJB_TEAM_MATCHUP_RELEASE = { status: "Approved", forRelease: true, label: "Approved for release · December 12, 2026" } as const;


export const SJB_TEAM_MATCHUP_ROWS = [
  ["1", "en", "1080x1080", "DAHdXOdhIeU"],
  ["1", "en", "1080x1350", "DAHdWpZH5Mc"],
  ["1", "en", "1080x1920", "DAHdXDkDYg4"],
  ["1", "en", "1200x628", "DAHdXHbkl34"],
  ["1", "en", "1728x512", "DAHdXDtfIzU"],
  ["1", "en", "840x400", "DAHdXD52Rsw"],
  ["1", "en", "1100x800", "DAHdXIDmvSk"],
  ["1", "en", "720x720", "DAHdXFwqeyo"],
  ["1", "en", "1291x918", "DAHdXGMvQxw"],
  ["1", "en", "1210x450", "DAHdXBc4R9M"],
  ["1", "en", "1032x336", "DAHdXD7ImTo"],
  ["1", "en", "640x172", "DAHdXEPimvY"],
  ["1", "en", "720x338", "DAHdXArIDSs"],
  ["1", "es", "1080x1080", "DAHdXI8WGkE"],
  ["1", "es", "1080x1350", "DAHdXBt08tE"],
  ["1", "es", "1080x1920", "DAHdXNCemeo"],
  ["1", "es", "1200x628", "DAHdXNJc6io"],
  ["1", "es", "1728x512", "DAHdXIPUFFA"],
  ["1", "es", "840x400", "DAHdXAma7Hs"],
  ["1", "es", "1100x800", "DAHdXCdOlDQ"],
  ["1", "es", "720x720", "DAHdXL9wDog"],
  ["1", "es", "1291x918", "DAHdXLiEqnA"],
  ["1", "es", "1210x450", "DAHdXL2MLVg"],
  ["1", "es", "1032x336", "DAHdXIfKJzo"],
  ["1", "es", "640x172", "DAHdXOzfin8"],
  ["1", "es", "720x338", "DAHdXP84k1I"],
  ["2", "en", "1080x1080", "DAHdXEbd1h4"],
  ["2", "en", "1080x1350", "DAHdWx6QMDg"],
  ["2", "en", "1080x1920", "DAHdXBUGYQY"],
  ["2", "en", "1200x628", "DAHdXKOq3zg"],
  ["2", "en", "1728x512", "DAHdXLoEnF8"],
  ["2", "en", "840x400", "DAHdXIyP540"],
  ["2", "en", "1100x800", "DAHdXOlHcvw"],
  ["2", "en", "720x720", "DAHdXJf8nG4"],
  ["2", "en", "1291x918", "DAHdXJrm9as"],
  ["2", "en", "1210x450", "DAHdXD3ZIjE"],
  ["2", "en", "1032x336", "DAHdXEMn1Tw"],
  ["2", "en", "640x172", "DAHdXAoJqMQ"],
  ["2", "en", "720x338", "DAHdXPOfh0M"],
  ["2", "es", "1080x1080", "DAHdXAqMK3w"],
  ["2", "es", "1080x1350", "DAHdXCPWVqY"],
  ["2", "es", "1080x1920", "DAHdXPcNVSg"],
  ["2", "es", "1200x628", "DAHdXFSwiM0"],
  ["2", "es", "1728x512", "DAHdXDLLbLY"],
  ["2", "es", "840x400", "DAHdXISKQ9s"],
  ["2", "es", "1100x800", "DAHdXIXosks"],
  ["2", "es", "720x720", "DAHdXBVHM6Q"],
  ["2", "es", "1291x918", "DAHdXHjkzoM"],
  ["2", "es", "1210x450", "DAHdXA-6DYQ"],
  ["2", "es", "1032x336", "DAHdXNO14iA"],
  ["2", "es", "640x172", "DAHdXNoN-Sk"],
  ["2", "es", "720x338", "DAHdXM31QGQ"],
] as const;
const SIZE_LABEL: Record<string, { label: string; kind: SjbTalentBannerSize["kind"] }> = {
  "1080x1080": { label: "Square post", kind: "social" },
  "1080x1350": { label: "Feed post", kind: "social" },
  "1080x1920": { label: "Story", kind: "social" },
  "1200x628": { label: "Link post", kind: "social" },
  "1728x512": { label: "Wide billboard", kind: "billboard" },
  "840x400": { label: "Compact billboard", kind: "billboard" },
  "1100x800": { label: "Ticketera wide cover", kind: "ticketera" },
  "720x720": { label: "Ticketera square cover", kind: "ticketera" },
  "1291x918": { label: "Eblast body", kind: "ticketera" },
  "1210x450": { label: "Vivenu cover", kind: "ticketera" },
  "1032x336": { label: "Google Wallet image", kind: "ticketera" },
  "640x172": { label: "Apple Wallet image", kind: "ticketera" },
  "720x338": { label: "Dashboard CPR (Coliseo de Puerto Rico only)", kind: "ticketera" },
};

const POINTERS = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/*.png.asset.json", { eager: true, import: "default" });
const SOCIAL_REFRESH = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/social-refresh-2026-12-11/*.png.asset.json", { eager: true, import: "default" });
/** Billboard sizes re-exported from Canva on 2026-12-11 (team records removed); earlier files stay untouched. */
const BILLBOARD_REFRESH = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/billboard-refresh-2026-12-11/*.png.asset.json", { eager: true, import: "default" });

/** 9:16 Stories saved in Canva on 2026-12-11 (full-height layout, South Alabama first); earlier files stay untouched. */
const STORY_REFRESH = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/story-refresh-2026-12-11/*.png.asset.json", { eager: true, import: "default" });

function pointerUrl(file: string): string {
  const hit = Object.entries(STORY_REFRESH).find(([k]) => k.endsWith(`/${file}.asset.json`))
    ?? Object.entries(BILLBOARD_REFRESH).find(([k]) => k.endsWith(`/${file}.asset.json`))
    ?? Object.entries(SOCIAL_REFRESH).find(([k]) => k.endsWith(`/${file}.asset.json`))
    ?? Object.entries(POINTERS).find(([k]) => k.endsWith(`/${file}.asset.json`));
  return hit?.[1].url ?? "";
}

function build(set: "1" | "2"): SjbTalentBannerSize[] {
  return SJB_TEAM_MATCHUP_ROWS.filter(r => r[0] === set).map(([s, lang, size, id]) => {
    const [w = 0, h = 0] = size.split("x").map(Number);
    const meta = SIZE_LABEL[size] ?? { label: "Size", kind: "social" as const };
    const download = `sjb-socials-team-matchup-set${s}-${size}-${lang}.png`;
    return {
      id, lang, w, h, kind: meta.kind,
      label: `${meta.label} · ${w.toLocaleString("en-US")} × ${h.toLocaleString("en-US")}`,
      image: pointerUrl(download), download,
      edit: `https://www.canva.com/design/${id}/edit`,
      original: (s === "1" && id === "DAHdWpZH5Mc") || (s === "2" && id === "DAHdWx6QMDg"),
    };
  });
}

export const SJB_TEAM_MATCHUP_STACKED: readonly SjbTalentBannerSize[] = build("1");
export const SJB_TEAM_MATCHUP_SIDE: readonly SjbTalentBannerSize[] = build("2");
