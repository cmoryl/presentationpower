/** Varsity Print social frames (Chris approved 2026-12-05). JPGs carry placeholder example content. */
import allPsd from "@/assets/sjb-varsity-all-layered-psd.zip.asset.json";

export const SJB_VARSITY_CANVA_MASTER = "https://www.canva.com/d/BmC1NGhwDv8E5EO";
const dir = "/downloads/sjb-social-varsity";
/** Layered PSD sources: one zip per template, saved unchanged from the designer. */
export const SJB_VARSITY_PSD_DIR = `${dir}/psd`;
/** All ten layered PSDs in one zip, saved unchanged from the designer. */
export const SJB_VARSITY_ALL_PSD = "SJB-Varsity-ALL-layered-PSD.zip";
/** Hosted copy: the repository refuses files over 10 MB, so the all-in-one zip is served from app file storage. */
export const SJB_VARSITY_ALL_PSD_URL = allPsd.url;
/** Layer structure of the Canva master, as recorded by the designer. */
export const SJB_VARSITY_MASTER_LAYERS = "Canva master is fully layered — background, halftone, palms, bowl logo, date lockup, footer bar, partner logos, URL and frame are separate layers; headline, supporting line and team names are live text.";
export const SJB_VARSITY_TEMPLATES = [
  ["Square 1:1 · Stack", 1080, 1080, "template-Main.jpg", "SJB-Varsity-Main-1080x1080-layered.zip"],
  ["Portrait 4:5 · Left", 1080, 1350, "template-Portrait.jpg", "SJB-Varsity-Portrait-1080x1350-layered.zip"],
  ["3:4 · Headline First", 1080, 1440, "template-Tall.jpg", "SJB-Varsity-Tall-1080x1440-layered.zip"],
  ["Story 9:16 · Big Type", 1080, 1920, "template-Story.jpg", "SJB-Varsity-Story-1080x1920-layered.zip"],
  ["Link 1.91:1 · Logo Left", 1200, 628, "template-Link.jpg", "SJB-Varsity-Link-1200x628-layered.zip"],
  ["16:9 · Centered", 1920, 1080, "template-Video.jpg", "SJB-Varsity-Video-1920x1080-layered.zip"],
  ["X Header 3:1 · Logo Right", 1500, 500, "template-Header.jpg", "SJB-Varsity-Header-1500x500-layered.zip"],
  ["Web Hero · Logo Right", 1920, 600, "template-Hero.jpg", "SJB-Varsity-Hero-1920x600-layered.zip"],
  ["Leaderboard", 728, 90, "template-Leaderboard.jpg", "SJB-Varsity-Leaderboard-728x90-layered.zip"],
  ["Teams Announced · VS", 1080, 1080, "template-VS-Teams.jpg", "SJB-Varsity-VS-Teams-1080x1080-layered.zip"],
].map(([name, width, height, file, psd]) => ({
  name: name as string,
  width: width as number,
  height: height as number,
  file: file as string,
  url: `${dir}/${file as string}`,
  psd: psd as string,
  psdUrl: `${SJB_VARSITY_PSD_DIR}/${psd as string}`,
}));
