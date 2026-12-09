/** Varsity Print social frames (TransPerfect approved 2026-12-05). JPGs carry placeholder example content. */
import allPsd from "@/assets/sjb-varsity-active-layered-psd.zip.asset.json";
import { sjbVarsityTemplateRetired } from "./sjb-retired-announcements";

export const SJB_VARSITY_CANVA_MASTER = "https://www.canva.com/d/BmC1NGhwDv8E5EO";
/** Spanish all-in-one Canva master (10 pages). */
export const SJB_VARSITY_CANVA_MASTER_ES = "https://www.canva.com/d/BvEMKDoyPZsTGTu";
/** White set = same layout/layers as cream; white + faint navy grain background and white frame layer swapped in (TransPerfect requested 2026-12-06). */
export const SJB_VARSITY_CANVA_MASTER_WHITE = "https://www.canva.com/d/2EF6GecWiyHi0lq";
export const SJB_VARSITY_CANVA_MASTER_WHITE_ES = "https://www.canva.com/d/7Snd79OrZE_nb_f";
const dir = "/downloads/sjb-social-varsity";
/** Layered PSD sources: one zip per template, saved unchanged from the designer. */
export const SJB_VARSITY_PSD_DIR = `${dir}/psd`;
export const SJB_VARSITY_ANIM_DIR = `${dir}/animated`;
export const SJB_VARSITY_ANIM_NOTE = "Animated loops · 10 s, seamless loop. MP4: native size, 30 fps, H.264 (social upload). GIF: 12 fps preview size (720 px wide for square and landscape formats, 600 px tall for portrait/story formats; leaderboard at 728×90). Headline/date are baked in — for custom copy, open the Canva template (each now has a 10 s Rise animation on enter & exit) and export MP4 from Canva.";
/** Nine active layered PSDs in one zip; each included PSD is unchanged from the designer. */
export const SJB_VARSITY_ALL_PSD = "SJB-Varsity-ALL-layered-PSD.zip";
/** Hosted copy: the repository refuses files over 10 MB, so the all-in-one zip is served from app file storage. */
export const SJB_VARSITY_ALL_PSD_URL = allPsd.url;
/** Layer structure of the Canva master, as recorded by the designer. */
export const SJB_VARSITY_MASTER_LAYERS = "Canva master is fully layered — background, halftone, palms, bowl logo, date lockup, footer bar, partner logos, URL and frame are separate layers; headline, supporting line and team names are live text.";
export const SJB_VARSITY_TEMPLATE_SOURCES = [
  ["Square 1:1 · Stack", 1080, 1080, "template-Main.jpg", "https://www.canva.com/d/j_R6oy1u6xrgkGQ", "SJB-Varsity-Main-1080x1080-layered.zip", "https://www.canva.com/d/eBkjdTYEJisoUGC", "https://www.canva.com/d/ly8zrt7nB5PFSuB", "https://www.canva.com/d/RF9J3BGYASYul_F"],
  ["Portrait 4:5 · Left", 1080, 1350, "template-Portrait.jpg", "https://www.canva.com/d/9wiw2y9eU4w5Zil", "SJB-Varsity-Portrait-1080x1350-layered.zip", "https://www.canva.com/d/6NuQWW7_OqaeO-k", "https://www.canva.com/d/eA5uVGtYtplFcaq", "https://www.canva.com/d/903TZMr6tdyhmx7"],
  ["3:4 · Headline First", 1080, 1440, "template-Tall.jpg", "https://www.canva.com/d/BSoR8xGaBtvnX9M", "SJB-Varsity-Tall-1080x1440-layered.zip", "https://www.canva.com/d/zkx9XfKPi00JRj1", "https://www.canva.com/d/iQvDqFybcollTGI", "https://www.canva.com/d/qOWGahsTODbvbmm"],
  ["Story 9:16 · Big Type", 1080, 1920, "template-Story.jpg", "https://www.canva.com/d/fgbh_ZDakk9hSSc", "SJB-Varsity-Story-1080x1920-layered.zip", "https://www.canva.com/d/SDDtIpWgyCIOFxt", "https://www.canva.com/d/fj9pHkN9G9xeBIO", "https://www.canva.com/d/UmpqNdkqvBYFz3x"],
  ["Link 1.91:1 · Logo Left", 1200, 628, "template-Link.jpg", "https://www.canva.com/d/ip0zO_ZCLUvRYJ6", "SJB-Varsity-Link-1200x628-layered.zip", "https://www.canva.com/d/EaZu18XMlh7XypO", "https://www.canva.com/d/gupACjgvdBQM9Vq", "https://www.canva.com/d/sc6Yw2drcytI5Xv"],
  ["16:9 · Centered", 1920, 1080, "template-Video.jpg", "https://www.canva.com/d/ko3aZlvN-bFPG_K", "SJB-Varsity-Video-1920x1080-layered.zip", "https://www.canva.com/d/D6OSi40D1Bo9gY4", "https://www.canva.com/d/BLUuNe0MyDR5Hjq", "https://www.canva.com/d/dPNfF4vtg2Niz8O"],
  ["X Header 3:1 · Logo Right", 1500, 500, "template-Header.jpg", "https://www.canva.com/d/U2aLX9pg4wxBba9", "SJB-Varsity-Header-1500x500-layered.zip", "https://www.canva.com/d/0V0GxqPxNAvRCSb", "https://www.canva.com/d/bjWcXAGOhET9VkE", "https://www.canva.com/d/lsVM4YfA0LhZJCc"],
  ["Web Hero · Logo Right", 1920, 600, "template-Hero.jpg", "https://www.canva.com/d/_J9WElzU5rA6NIr", "SJB-Varsity-Hero-1920x600-layered.zip", "https://www.canva.com/d/v8DtOp_eJ9_xQIX", "https://www.canva.com/d/1bUCtnmme2yoEnn", "https://www.canva.com/d/TF4sKSPntCWcVzd"],
  ["Leaderboard", 728, 90, "template-Leaderboard.jpg", "https://www.canva.com/d/vczw2PzQbdR-j73", "SJB-Varsity-Leaderboard-728x90-layered.zip", "https://www.canva.com/d/mKMd7KFVzyuFw6d", "https://www.canva.com/d/eErKZgQgbHKiVA9", "https://www.canva.com/d/es7O5jDjsRArkbU"],
  ["Teams Announced · VS", 1080, 1080, "template-VS-Teams.jpg", "https://www.canva.com/d/H9UnTz6BUNkmIzb", "SJB-Varsity-VS-Teams-1080x1080-layered.zip", "https://www.canva.com/d/BD0yuYrBxzhNlDK", "https://www.canva.com/d/OEgLpFsorcMNbL5", "https://www.canva.com/d/ALmcAdLahaar2wU"],
].map(([name, width, height, file, esCanvaUrl, psd, canvaUrl, whiteCanvaUrl, whiteEsCanvaUrl]) => {
  const mp4 = (psd as string).replace("-layered.zip", "-animated.mp4");
  const esFile = (file as string).replace(".jpg", "-ES.jpg");
  const whiteFile = (file as string).replace(".jpg", "-WHITE.jpg");
  const whiteEsFile = (file as string).replace(".jpg", "-WHITE-ES.jpg");
  const gif = (psd as string).replace("-layered.zip", "-animated.gif");
  return {
  name: name as string,
  width: width as number,
  height: height as number,
  file: file as string,
  url: `${dir}/${file as string}`,
  psd: psd as string,
  psdUrl: `${SJB_VARSITY_PSD_DIR}/${psd as string}`,
  mp4,
  mp4Url: `${SJB_VARSITY_ANIM_DIR}/${mp4}`,
  gif,
  gifUrl: `${SJB_VARSITY_ANIM_DIR}/${gif}`,
  /** Per-template layered Canva masters (EN + ES). PUBLIC for all users, /share included (TransPerfect 2026-12-06). */
  canvaUrl: canvaUrl as string,
  esFile,
  esUrl: `${dir}/${esFile}`,
  esCanvaUrl: esCanvaUrl as string,
  whiteFile,
  whiteUrl: `${dir}/${whiteFile}`,
  whiteEsFile,
  whiteEsUrl: `${dir}/${whiteEsFile}`,
  whiteCanvaUrl: whiteCanvaUrl as string,
  whiteEsCanvaUrl: whiteEsCanvaUrl as string,
  };
});

/** Nine active framed templates; withdrawn source rows remain archived above. */
export const SJB_VARSITY_TEMPLATES = SJB_VARSITY_TEMPLATE_SOURCES.filter(template => !sjbVarsityTemplateRetired(template.file));
