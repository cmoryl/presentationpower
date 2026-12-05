/** Varsity Print social frames (Chris approved 2026-12-05). JPGs carry placeholder example content. */
export const SJB_VARSITY_CANVA_MASTER = "https://www.canva.com/d/BmC1NGhwDv8E5EO";
const dir = "/downloads/sjb-social-varsity";
export const SJB_VARSITY_TEMPLATES = [
  ["Square 1:1 · Stack", 1080, 1080, "template-Main.jpg"],
  ["Portrait 4:5 · Left", 1080, 1350, "template-Portrait.jpg"],
  ["3:4 · Headline First", 1080, 1440, "template-Tall.jpg"],
  ["Story 9:16 · Big Type", 1080, 1920, "template-Story.jpg"],
  ["Link 1.91:1 · Logo Left", 1200, 628, "template-Link.jpg"],
  ["16:9 · Centered", 1920, 1080, "template-Video.jpg"],
  ["X Header 3:1 · Logo Right", 1500, 500, "template-Header.jpg"],
  ["Web Hero · Logo Right", 1920, 600, "template-Hero.jpg"],
  ["Leaderboard", 728, 90, "template-Leaderboard.jpg"],
  ["Teams Announced · VS", 1080, 1080, "template-VS-Teams.jpg"],
].map(([name, width, height, file]) => ({ name: name as string, width: width as number, height: height as number, file: file as string, url: `${dir}/${file}` }));
