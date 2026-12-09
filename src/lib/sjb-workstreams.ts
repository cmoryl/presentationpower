import { SJB_COLORS, SJB_EVENT } from "./san-juan-bowl";
import { SJB_RECENT_CANVA_ADMIN_BACKDROPS } from "./sjb-recent-canva";
import { SJB_LANYARD_FILES } from "./sjb-lanyards";
import { SJB_EL_GRAN_COMBO_CANVA } from "./sjb-el-gran-combo";
import { SJB_FEATHER_FLAGS, SJB_FEATHER_FLAG_ILLUSTRATOR } from "./sjb-feather-flags";
import { SJB_BUS_WINDOW_SETS, SJB_BUS_WINDOW_PACKAGE } from "./sjb-bus-windows";
import { SJB_SCREEN_LOOPS } from "./sjb-screen-loops";
import { SJB_LOGO_RULES, SJB_LOGO_EXTRA } from "./sjb-logo-basics";
import { SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_IMAGE } from "./sjb-myke-towers";
import { SJB_TEAM_LOGO_DOWNLOADS, SJB_TEAM_LOGO_LIBRARY, SJB_TEAM_UNIVERSITY_GUIDE } from "./sjb-team-logo-sources";
import { SJB_TAILGATE_WHITE_BANNER } from "./sjb-event-signs";
import { SJB_HOTEL_ELEVATORS } from "./sjb-hotel-elevators";
import { SJB_APPROVED_SHIRT } from "./sjb-approved-shirt";
import elevatorTwoDoorsPack from "@/assets/sjb-hotel-elevators/sonesta-hotel-elevators-two-doors-v2.zip.asset.json";
import { SJB_VARSITY_ANIM_NOTE, SJB_VARSITY_CANVA_MASTER_WHITE, SJB_VARSITY_CANVA_MASTER_WHITE_ES, SJB_VARSITY_CANVA_MASTER, SJB_VARSITY_TEMPLATES } from "./sjb-social-varsity";
import giftPrintEn from "@/assets/sjb-gift-certificate/SJB-Gift-Certificate-EN-Print-2up.pdf.asset.json";
import giftPrintEs from "@/assets/sjb-gift-certificate/SJB-Gift-Certificate-ES-Print-2up.pdf.asset.json";
import giftPrintEn50 from "@/assets/sjb-gift-certificate/SJB-Gift-Certificate-EN-50-Print-2up.pdf.asset.json";
import giftPrintEs50 from "@/assets/sjb-gift-certificate/SJB-Gift-Certificate-ES-50-Print-2up.pdf.asset.json";
import giftPrintEn25 from "@/assets/sjb-gift-certificate/SJB-Gift-Certificate-EN-25-Print-2up.pdf.asset.json";
import giftPrintEs25 from "@/assets/sjb-gift-certificate/SJB-Gift-Certificate-ES-25-Print-2up.pdf.asset.json";
import { SJB_TAILGATE_LIVE_LAYOUTS } from "./sjb-tailgate-live-layouts";
import { SJB_TAILGATE_DIMENSIONS, SJB_TAILGATE_DIMENSION_SPECS } from "./sjb-tailgate-dimensions";
import { SJB_TAILGATE_REVIEWS } from "./sjb-tailgate-reviews";
import { SJB_TAILGATE_STAGE_GROUPS, SJB_TAILGATE_STAGE_OPEN_ITEMS, SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_PIECES, SJB_TAILGATE_STAGE_PROVENANCE, SJB_TAILGATE_STAGE_SOURCE } from "./sjb-tailgate-stage";
import { SJB_TAILGATE_STAGE_LOOKS } from "./sjb-tailgate-stage-looks";
import { SJB_TAILGATE_DIAGRAM, SJB_TAILGATE_DIAGRAM_PROVENANCE } from "./sjb-tailgate-diagram";
import { SJB_TAILGATE_B_CORRECTION } from "./sjb-tailgate-b-correction";
import { SJB_TAILGATE_B_TEMPLATE } from "./sjb-tailgate-b-template";
import { SJB_TAILGATE_SUPERSEDED_NOTE } from "./sjb-tailgate-live-layouts";

export interface SjbWorkstream {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
  status: "live" | "in progress" | "concept" | "exploratory" | "templates ready" | "templates ready · layered" | "built from designer's file · awaiting Chris's review";
  /** ISO date, retaining month precision when the design session supplied no day. */
  updated: string;
  liveFile: { label: string; url?: string };
  previews?: { label: string; url: string }[];
  links?: { label: string; url: string }[];
  /** Keeps the record in the register while hiding the piece from the production page. */
  hidden?: boolean;
  /** Restricted designer artwork is shown only to confirmed admins. */
  adminOnly?: boolean;
  specs: string[];
  direction: string[];
  open: string[];
}

// Non-master colours below are reported proposal/access-zone values, never palette additions.
const masterColours = ["navy", "gold", "sky"].map((id) => SJB_COLORS.find((colour) => colour.id === id)?.hex).join(" / ");

export const SJB_WORKSTREAMS: readonly SjbWorkstream[] = [
  {
    id: "tailgate-dimensions", name: "Tailgate · Dimensions & stage live layouts", tier: 2, status: "built from designer's file · awaiting Chris's review", updated: SJB_TAILGATE_STAGE_SOURCE.updated,
    liveFile: { label: SJB_TAILGATE_STAGE_SOURCE.label, url: SJB_TAILGATE_STAGE_SOURCE.url },
    previews: [{ label: "Complete tailgate stage · Schematic elevation", url: SJB_TAILGATE_STAGE_PACKAGE.elevation }, ...SJB_TAILGATE_STAGE_PIECES.map(piece => ({ label: piece.label, url: piece.image })), ...SJB_TAILGATE_LIVE_LAYOUTS.map(piece => ({ label: piece.label, url: piece.image })), ...SJB_TAILGATE_REVIEWS.map(piece => ({ label: piece.label, url: piece.image }))],
    links: [{ label: "B v3 · Front texture corrected; football unfinished · test review", url: SJB_TAILGATE_B_CORRECTION.zip }, ...Object.values(SJB_TAILGATE_DIAGRAM).map(diagram => ({ label: `${diagram.label} · Schematic proof only`, url: diagram.detail })), { label: "Stage diagram placement manifest", url: SJB_TAILGATE_DIAGRAM_PROVENANCE.manifest }, { label: "B · Supplied-template detail review v2 · test under review", url: SJB_TAILGATE_B_TEMPLATE.zip }, ...SJB_TAILGATE_STAGE_LOOKS.filter(look => look.id !== "a").map(look => ({ label: `${look.id.toUpperCase()} · ${look.label} · test looks under review`, url: look.zip })), { label: "Download supplied dimension PDF · 8 pages", url: SJB_TAILGATE_DIMENSIONS.source }, { label: "Download all stage files · Combined PDF", url: SJB_TAILGATE_STAGE_PACKAGE.combinedPdf }, { label: "Download complete stage package · ZIP", url: SJB_TAILGATE_STAGE_PACKAGE.zip }, { label: "Stage package · README", url: SJB_TAILGATE_STAGE_PACKAGE.readme }, { label: "Stage package · manifest.json", url: SJB_TAILGATE_STAGE_PACKAGE.manifest }, { label: "El Gran Combo · Pre-game performance materials", url: "/events/san-juan-bowl/tailgate#el-gran-combo" }, ...SJB_TAILGATE_LIVE_LAYOUTS.flatMap(piece => [{ label: `${piece.label} · SVG`, url: piece.svg }, { label: `${piece.label} · PDF`, url: piece.pdf }]), ...SJB_TAILGATE_REVIEWS.flatMap(piece => [{ label: `${piece.label} · Earlier review SVG`, url: piece.svg }, { label: `${piece.label} · Earlier review PDF`, url: piece.pdf }])],
    specs: [...SJB_TAILGATE_DIMENSION_SPECS, ...SJB_TAILGATE_STAGE_GROUPS.map(group => `${group.title}: ${group.count} ${group.count === 1 ? "piece" : "pieces"}.`), ...SJB_TAILGATE_STAGE_PIECES.map(piece => `${piece.label}: ${piece.wIn} × ${piece.hIn} in. ${piece.note}.`), "Combined eight-page PDF and complete ZIP include the native designer source. PDFs are 1:1 CMYK vectors; PNGs are RGB previews. Stadium header, barrier and photo-wall study remain unchanged."],
    direction: ["December 9: two approved corrective renders completed. Organic pebbled lower-front fields accepted; football render repeated the rejected toy-lace defect and is withheld. Separate v3 partial review uses unchanged A pennants temporarily and preserves all original files. Reference-matched football/palm replacement remains unfinished, not claimed fixed.", "December 9 14:45: Chris rejected the B v2 football rendering and hard-edged blending. New close-up references require cropped curved football/lace detail, coherent palm flow and a continuous organic yellow/navy texture transition, not isolated oval footballs or rectangular raster patches. A stays current; original B/C and v2 files remain unchanged pending a separately versioned correction.", "December 9: A, updated B v2 and C are mapped onto Chris’s newly supplied stage diagram, preserving its grey structure, LED screen, badge and measurement annotations. Each PDF is uniformly fitted into its placeholder; screenshot spacing is not to scale. Mapped PNGs are review proofs, not print masters or new native detail. Original artwork, downloads, live file and status remain unchanged.", "December 9 14:22: reference styling refitted to the supplied B elevation and eight original piece sizes; new palm/football decorative fields, 45-PPI area renders, separate lightweight previews and a mixed vector/raster PDF package. Original logo/lettering vectors remain unchanged. Actual raster-region detail is measured in the v2 manifest; not a press approval. A remains current, original B/C preserved.", "December 9: Chris requested Look B match the supplied AI-rendered stage reference as closely as possible. Original layered reference artwork does not exist. Piece targets and measured print limits are recorded in docs/sjb-tailgate-look-b-reference-match.md; Nine renders completed within the approved 7-credit ceiling. A separate B reference review adds two raster-ground/vector-badge pennants, six unchanged designer vector pieces and two unsized header studies; front navy redesign, rear panels and press release remain unfinished. A remains current; existing B/C files and approval statuses are unchanged.", "December 9: Tailgate browsing is consolidated on the internal Tailgate area. Production retains this register row; artwork, live sources and statuses are unchanged.", "December 9: Looks B and C are test looks under review, not approved. Chris approved showing them for comparison only; A remains the only current artwork and its status is unchanged.", "December 8: Chris supplied the Plaza de la Independencia dimension drawings and confirmed page 8 is the El Gran Combo tailgate stage, not the stadium halftime stage. Original PDF retained unchanged; source drawings are measurement references, not approved artwork or installation photography.", SJB_TAILGATE_STAGE_PROVENANCE, `December 9: the four earlier stage re-layouts are retained only as archives labelled “${SJB_TAILGATE_SUPERSEDED_NOTE}”. The stadium header, barrier and photo-wall pieces are unchanged. Earlier Element-made review studies remain separate from the current native stage set.`],
    open: [...SJB_TAILGATE_STAGE_OPEN_ITEMS, "Confirm the second entrance header dimensions and artwork requirements.", "Chris to decide on test looks B and C; neither is approved or replaces current A.", "Confirm whether the photo-wall opening/face is separately dimensioned; structural dimensions alone do not establish a finished print area.", "Vendor to confirm quantities, substrate, seams, pockets, grommets, installation and proof before production. Chris's review and vendor print approval are not recorded."],
  },
  {
    id: "hotel-elevators", name: "Sonesta · Hotel elevators", tier: 2, status: "in progress", updated: "2026-12-08",
    liveFile: { label: "Element-made bilingual welcome reviews · Three separate full-size vector PDF/SVG files; no supplied hotel master or Canva file." },
    links: [{ label: "Two-door Illustrator-compatible files · ZIP", url: elevatorTwoDoorsPack.url }, ...SJB_HOTEL_ELEVATORS.flatMap((panel) => [
      { label: `${panel.label} · Live SVG with guides`, url: panel.guides.svg },
      { label: `${panel.label} · Live PDF with guides`, url: panel.guides.pdf },
    ])],
    specs: [...SJB_HOTEL_ELEVATORS.map((panel) => `${panel.label}: ${panel.sizeLabel} · user-supplied panel measurement.`), "Each review PDF/SVG is 1:1 at its own panel size, with outlined lettering and the unchanged approved white-outline shield. Guided PNGs are 1000 px-wide viewing previews, not print-resolution masters.", "Chris confirmed vertical centre divisions for all three doors and a 1½-inch review inset. Guided SVGs separate ARTWORK and REVIEW-GUIDES groups; clean originals remain available."],
    direction: ["Current Tailgate signage ground, Bowl condensed italic headings and WELCOME / BIENVENIDOS. Coordinated artwork reflows for each exact panel size; the supplied badge remains proportional and unchanged.", "Sonesta identified by Chris on December 8. No hotel logo, address or dates invented. Guide overlays expose existing artwork crossing the confirmed door seam without redesigning it.", "December 8 two-door handoff ZIP: one PDF-compatible .ai per elevator, with left/right vector pages at exact half-panel widths and review guides retained. Grouped full-panel SVG sources, joined previews and an unexecuted Illustrator native-save helper are included. These are not native Illustrator-saved files; opening, page import and layer retention in Illustrator remain unverified. Live artwork is unchanged."],
    open: ["Chris's design sign-off and Sonesta/vendor installation approval remain pending; these are review artwork, not issued production masters.", "Confirm whether supplied measurements describe finished full panels or individual door leaves; obtain seams, door gaps, safe areas, bleed, substrate and finishing before production."],
  },
  {
    id: "logo-one-sheet", name: "Logo one-sheet", tier: 1, status: "live", updated: "2026-12-07",
    liveFile: { label: "For_Team_SJB_Logo_Set.zip (Chris's supplied logo set, December 7)" },
    previews: SJB_LOGO_RULES.map((rule) => ({ label: rule.rule, url: rule.file.url })),
    links: [{ label: "Logo one-sheet", url: "/events/san-juan-bowl/brand-kit/logo-basics" }],
    specs: ["Four rules, one page: regular logo on a light ground, white outlined logo on a dark ground, dark one-colour for single-ink print on light, light one-colour for single-ink print on dark.", "Every file served exactly as supplied: PNG, SVG, EPS and AI for the regular and dark-background logos; PNG, SVG and EPS for the black, white and navy one-colour marks.", "The navy one-colour mark ships with the set but is not one of the four rules; it is the preferred ink when a single colour can be chosen."],
    direction: ["Choose by what is behind the logo first, then by whether the job prints in colour (Chris, December 7).", "Never recolour or flatten the full-colour logo to make a one-colour version; use the supplied one-colour drawing."],
    open: ["The supplied set carries no clear-space or minimum-size statement; those remain on the brand kit's clear-space and minimum-size cards.", "Navy is supplied as a one-colour ink but is not one of the four rules — confirm whether it should be promoted to a rule of its own."],
  },
  {
    id: "credentials", name: "Credentials", tier: 2, status: "live", updated: "2026-12-08",
    liveFile: { label: "SJB-Credential-Cards", url: "https://canva.link/tr0kxesukzrcnoa" },
    previews: Array.from({ length: 12 }, (_, i) => ({ label: `VOID render · Credential page ${i + 1}${i === 11 ? " · common back" : ""}`, url: `private:sjb-comps/sjb-void/void-cred-${String(i + 1).padStart(2, "0")}.jpg` })),
    links: [{ label: "Badges and credentials", url: "/events/san-juan-bowl/badges" }],
    specs: ["Current saved Canva master: 12 pages, each 4 × 6 in: 11 credential fronts and a common back with mandatory terms, access key and F&B wristband guidance.", "December 7 printer handoff v2: master PDF, separate role folders, front/common-back pairs, viewing proofs and checksums; Social and the common back corrected, with all other fronts retained. Package delivered separately in Files, not a public download.", "December 8 update: common back header (logo stacked above CREDENTIAL TERMS) centred to clear the lanyard punch holes and moved off the top bleed; access key enlarged (18 px squares, 12 pt letters, 9 pt names, 8 pt descriptions; F&B 10/7 pt; return line 10 pt); terms unchanged. Printer package rebuilt from the live Canva file: 11 role folders with front and back PDFs, 0.125 in bleed, crop marks, plus a combined 22-page PDF — admin-only signed download.", "Zone colours: Field #1B7A3E, Team Area #C8102E, Clubhouse #C2410C, Press Box #6A2C91, Broadcast #1257A8, VIP #FFD500, Service #4B5563, Influencers #0A9396."],
    direction: ["One card per page, vector shapes and live editable type, no top holes.", "Every credential front shows F/T/C/P/B/V/S/I; I means Influencers. On Social, I is the only filled access-zone letter; F and V were unhighlighted on December 7. Every other role keeps I visible but unhighlighted.", "The common back's I key says exactly: Field access - pre-game, post-game, halftime only. The Credential Guidelines text and F&B wristband terms remain unchanged."],
    open: ["Printer to confirm quantities, substrate, duplex registration and proof before release.", "[RETURN CONTACT] placeholder on the back still needs the real return contact.", "Files are RGB exports; the printer converts to CMYK.", "Printer handoff is not certified press-ready: confirm quantities, stock, finishing, duplex registration, colour and bleed. Canva TrimBox/BleedBox extend about 0.11 in beyond MediaBox; printer must resolve before release. No crop marks, extra bleed, CMYK conversion or PDF/X certification added.", "Creator/Influencer pass name and band colour (#0A9396) remain proposed; the I zone and Social-only highlight follow Chris's December 7 direction.", `The credential proposal's navy/yellow/cyan (#0C0F22 / #FFD500 / #00ADE8) differ slightly from the brand master (${masterColours}) — align to master.`],
  },
  {
    id: "matchup-tee", name: "Matchup tee", tier: 3, status: "live", updated: SJB_APPROVED_SHIRT.approved,
    liveFile: { label: "Approved matchup T-shirt · Original Illustrator file", url: SJB_APPROVED_SHIRT.original },
    previews: [{ label: "Approved matchup T-shirt artwork · Supplied Illustrator file", url: SJB_APPROVED_SHIRT.preview }],
    links: [{ label: "Approved T-shirt · Public event page", url: "/events/san-juan-bowl/tshirts" }],
    specs: ["Supplied Illustrator 29.8 original, unchanged; one PDF-compatible artboard, 12 × 10.8 in. Preview rendered from that artboard, not a new design or garment mockup."],
    direction: ["Chris approved the current supplied matchup shirt and its public event-area release on December 8. Preserve the supplied artwork unchanged, including its designer-authored team placement. Earlier review comps remain admin-only and are not current production artwork."],
    open: ["Separate school approval and vendor print certification are not recorded. Garment sizes, fabric, inks, underbase, separations, finishing and physical samples remain unconfirmed."],
  },
  {
    id: "team-trifold", name: "Team tri-fold · Rosters + stats", tier: 2, status: "in progress", updated: "2026-12-08",
    liveFile: { label: "Canva · SJB Tri-Fold · Rosters + Stats · 11x8.5 · LIVE MASTER", url: "https://www.canva.com/d/YKFk0h1REyThkc6" },
    previews: [{ label: "VOID render · Tri-fold outside", url: "private:sjb-comps/sjb-void/void-trifold-1.jpg" }, { label: "VOID render · Tri-fold inside", url: "private:sjb-comps/sjb-void/void-trifold-2.jpg" }],
    specs: ["Two pages (outside and inside), 11 × 8.5 in letter landscape, tri-fold.", "VOID-stamped review renders shown (admin only); not for print."],
    direction: ["December 8: Chris shared the live Canva master; listed in Production only, not on public event pages or Master Assets."],
    open: ["Roster and stat accuracy, team approvals, fold/panel measurements, bleed and printer specs are not recorded."],
  },
  {
    id: "main-stage", name: "Main stage", tier: 2, status: "in progress", updated: "2026-12-09",
    liveFile: { label: "Dropbox · Design Team Folder/SJB/Main Stage - Master Live Project/ (master SVG, 15 per-area files, links, proofs; preview: SJB-Main-Stage-MASTER-Preview.png)" },
    links: [{ label: "Main stage digital templates · To be created", url: "/events/san-juan-bowl/main-stage#screen-loops" }, { label: "Myke Towers · Separate halftime performance materials", url: "#myke-towers" }],
    specs: ["Myke Towers supplied as halftime talent by Chris on December 8; unchanged 800 × 1128 source photograph retained in Marketing images, Designer files and the explicitly approved public Master Assets source download. Four user-approved portrait-led billboard designs are saved in Canva and exported as metadata-clean PNGs: English and Spanish at 840 × 400 and 1728 × 512. They remove inherited conference and ticket-sales content and do not replace the active seven-design football campaign. Performance time, duration and set list remain unrecorded.", "Existing El Gran Combo display artwork is also listed in Digital Billboards: English/Spanish 840 × 720 and 1472 × 1280, Spanish 1280 × 200 date strip and 3840 × 960 static screen reference. Saved previews, PNG downloads and live Canva links remain internal; artist approval is not recorded.", `Separate Tailgate white table-wrap review: ${SJB_TAILGATE_WHITE_BANNER.wIn} × ${SJB_TAILGATE_WHITE_BANNER.hIn} in; preview and vector downloads in Event signs, not a main-stage master.`, "December 8: Myke Towers halftime set rebuilt from Chris's MT 1080x1080 Canva template look: 1080 × 1080, 1080 × 1350, 1080 × 1920, 1920 × 1080, 1728 × 512 and 840 × 400, English and Spanish, twelve separate Canva files with metadata-clean PNGs. Social sizes use the matching recreated frame overlay; billboards have no frame. Template wording 'HALFTIME PERFORMANCE' and the date/venue line are Chris's; Spanish uses 'SHOW DE MEDIO TIEMPO', '16 DE DICIEMBRE DE 2026' and 'ESTADIO HIRAM BITHORN' pending his check. Earlier four portrait billboards are archived.", "December 8: Chris supplied three Registration side-table faces (white with waves, sky, gold; 30 × 30 in), listed unchanged with PDF and PNG in Event signs on the app and public share pages.", "December 8: the two VIP arches and both wayfinding arrow signs are retired from Event signs at Chris's instruction; their generated files stay unlisted archives."],
    direction: ["December 9 correction: existing billboards and campaign animations are not Main stage screen or animated-banner artwork. Historical campaign specifications are not stage delivery specifications.", "Artwork follows the logo's flat illustration style, not 3D; nothing stretched.", "Outer LED panels mirror about the centre panel's sun and waves; hanging side banners are the pennant banner set; designer adds logos himself.", "December 7: top Tailgate / Portón banner restyled as a separate white table-wrap review: complete supplied wrap artwork proportionally placed, blue/gold collegiate lettering, English/Spanish and a small website footer. Original dark Illustrator source retained unchanged; vector PDF/SVG and PNG are linked in Event signs. This is not a new stage master or approved press release."],
    open: ["Create dedicated Main stage LED-screen digital templates and animated-banner templates; none are currently available.", "Confirm Main stage vendor LED pixel map, screen dimensions, playback requirements and animation timing before template delivery.", "Myke Towers halftime source supplied December 8: performance time, duration, set list, supporting performers, promotional approval and artist usage terms are not recorded. Source-image availability does not establish campaign approval; Chris's sign-off remains required for Tier 3 adaptations.", "Pennant variation not chosen.", "Vendor sizes needed.", "Files are sRGB with no PMS/CMYK yet.", "Header, wings and barricade art still follow the concept render's shaded look.", "December 4: El Gran Combo pre-game materials recorded separately for the tailgate stage area. This does not confirm that the existing main-stage master is that stage. Performance time, duration, stage/technical requirements and red/green PSD originals remain missing; every promotion needs EGC, Corp. approval in addition to Bowl designer sign-off.", "December 4: All five El Gran Combo Canva listings include saved artwork snapshots (eight pages); large-screen animation shown as a static reference. Previews preserve saved pixels and do not establish artist approval."],
  },
  {
    id: "pennant-banners", name: "Pennant banners", tier: 2, status: "in progress", updated: "2026-12-02",
    liveFile: { label: "Long navy pennant working files" },
    specs: ["Crest and wordmark on a gable-top header, logo waves and sun in the point; six variations.", "Beach-event edition in 3 lengths (6, 10, 15 ft) × 3 widths (36, 24, 18 in)."],
    direction: ["Narrow proportions; tops integrated with the design; waves drawn as breakers in the logo's own language with real attention to detail."],
    open: ["Beach set not yet in Dropbox.", "Wording is placeholder.", "Beach edition uses sand and tint colours outside the brand palette.", "No bleed, pole pocket or grommets drawn."],
  },
  {
    id: "creator-zone", name: "Creator Zone (influencer area)", tier: 3, status: "concept", updated: "2026-12-03",
    liveFile: { label: "Canva interactive walls and booth kits" },
    previews: SJB_RECENT_CANVA_ADMIN_BACKDROPS.filter((design) => ["DAHcnBwf_mM", "DAHcnGeNFN4"].includes(design.id)).flatMap((design) => design.pages.map((page) => ({ label: `${design.title} · ${page.label}`, url: page.image }))),
    links: [
      { label: "Make the Catch · 20 × 8 ft", url: "https://www.canva.com/d/FsJFrRkDWiuuACb" },
      { label: "It's Good · 20 × 8 ft", url: "https://www.canva.com/d/nH2QzD4DNv7kUFN" },
      { label: "Player of the Game · 20 × 8 ft", url: "https://www.canva.com/d/I6x3z920uMSniJp" },
      { label: "Wepa Bubble · 20 × 8 ft", url: "https://www.canva.com/d/IzyPDCw8g9UI4jP" },
      { label: "Billboard source artwork", url: "/events/san-juan-bowl/billboards" },
      { label: "Marketing image originals", url: "#bowl-marketing-images" },
      { label: "Supplied test comps and editable booth kits", url: "#creator-zone-kits" },
      { label: "Creator Zone demos · Walls, backdrops and scene references", url: "#creator-zone-demos" },
      { label: "Next-year reference directory", url: "/events/san-juan-bowl/production#creator-zone-references" },
    ],
    specs: ["Interactive walls, 20 × 8 ft: Make the Catch, Measure Up, It's Good, Player of the Game, Wepa Bubble.", "12 booth kits: side banners 33.5 × 80 in, 48 in floor decal, hand props, selfie frame."],
    direction: ["Bad-ass, fast-action football; professional, modern, cinematic; interactive (the guest has a job and a place to stand); bowl marketing included; built from the most recent billboard designs."],
    open: ["Sizes are stock sizes, not a vendor spec.", "Prop phrases are placeholder copy.", "Photo plates are concept resolution.", "Eleven existing Canva pages are saved separately as demo references (December 4 snapshot); no installation photography or production approval is implied.", "Six supplied Shutterstock marketing originals added to the designer image area; user confirmed marketing licensing. These source images do not replace live Creator Zone artwork or imply approval of a finished design.", "Twelve supplied Football/Fun test kits added separately with 60 AI and 60 SVG originals in source packs. No live Canva connection, Illustrator fidelity or print approval is certified. Source banner filenames state 33 × 80 in versus the written 33.5 × 80 in brief; confirm with the vendor."],
  },
  {
    id: "screen-loops", name: "Screen loops", tier: 3, status: "live", updated: "2026-12-04",
    liveFile: { label: 'Canva · "large screen anamate" and "Side anamated banners"; saved December 4 animation exports added below', url: SJB_SCREEN_LOOPS[0]?.canvaUrl ?? "" },
    links: [...SJB_SCREEN_LOOPS.map(({ label, canvaUrl }) => ({ label, url: canvaUrl })), { label: "Billboard source artwork", url: "/events/san-juan-bowl/billboards" }, { label: "Supplied stadium background · Marketing images", url: "#bowl-marketing-images" }, { label: "Bar takeover videos", url: "#bar-takeovers" }],
    specs: ["Large screen 3840 × 960 and side strip 1920 × 70; 12 s seamless at 30 fps, built to run in sync from the Canva designs.", "Social image downloads and sequence packs strip hidden AI/export metadata without re-encoding artwork; visible concept labels, provenance and approval requirements remain intact."],
    direction: ["December 9: these are existing campaign animations, not Main stage digital templates or animated banners. Dedicated Main stage templates remain unbuilt.", "Saved Canva animations remain unchanged; lightweight muted playback copies are separate from original-resolution downloads."], open: ["December 4 exports measured: football screen 5760 × 1440, side strip 15082 × 548 (both 12.01 s at 30 fps); El Gran Combo 5760 × 1440 (5 s at 30 fps). Export dimensions differ from the screen brief. Confirm vendor sizing, seamlessness and hardware synchronization; independent web players do not establish synchronized output. EGC, Corp. promotional approval remains not recorded.", "Supplied stadium campaign background added to Marketing images: 1440 × 1920 px, unchanged original plus an identical-pixel 300 DPI PNG (4.8 × 6.4 in at 300 DPI). DPI metadata does not increase detail; screen-loop placements remain resolution-limited. Existing live screen artwork is unchanged.", "Bar takeover videos supplied December 4 (main screen 3840 × 960, side strip 7680 × 280, sync preview 1920 × 630; 12 s at 30 fps) shown separately; no Canva source link was found."],
  },
  {
    id: "tagline", name: "Tagline", tier: 3, status: "in progress", updated: "2026-12-02",
    liveFile: { label: "Version A layered SVG for Canva; ribbon and footer-style treatments" },
    specs: ["The first-ever American college football game in Puerto Rico.", "Slanted stacked type with cyan extruded shadow (version A, layered SVG for Canva); single-line ribbon styled after the logo's yellow ribbon with star ends, in colour variations; footer-style version."],
    direction: ["On the ribbon the line reads as one continuous line, no separators; ribbon angles and flow taken from the logo ribbon, not squared off."],
    open: ["Spanish version.", "Website presentation: social galleries open with feed-size artwork and expandable sets; Bowl content controls use master-derived colour tokens and shared file-status labels. Saved/live status does not establish campaign, designer or vendor approval; source artwork and calendar registries remain unchanged."],
  },
  {
    id: "bus-wraps", name: "Bus window graphics", tier: 2, status: "in progress", updated: "2026-12-04",
    liveFile: { label: 'Supplied print package, built December 4 from Chris’s "current bus desin.ai" saved at 15:20; original Illustrator source not included.' },
    previews: SJB_BUS_WINDOW_SETS.map((set) => ({ label: set.label, url: set.image })),
    specs: ["Windows only — no body graphics.", "Six buses in three pairs: 181/1070, 179/180 and VH1/VH2. 49 individual panel PDFs, each quantity 2: 98 pieces total.", "Supplied panel PDFs are 1:1 with TrimBox and 1 in bleed per side; layout proofs are 1:10. Package reports FASTSIGNS Guaynabo scope, RGB and outlined type. Confirm bleed with vendor; package colours are reported source values, not new brand masters."],
    direction: ["Waves truly interpreted and continued from the logo, symmetrical each side, never stretched or repeated; TRANSPERFECT ribbon over SAN JUAN BOWL, kept modest in size."],
    links: [{ label: "Printer cut list · CSV", url: SJB_BUS_WINDOW_PACKAGE.cutList }, { label: "Package instructions · README", url: SJB_BUS_WINDOW_PACKAGE.readme }, ...SJB_BUS_WINDOW_SETS.map((set) => ({ label: `${set.label} · Layout PDF`, url: set.sourceUrl ?? "" })), { label: "Next-year bus wrap references", url: "#bus-wrap-references" }],
    open: ["Before release: replace the low-resolution ticketera logo (package reports about 16 ppi) with a vector original; test the white-on-navy QR on printed perforated film (package reports 63–84 ppi).", "Front windshield panels for buses 1–4 are proposed additions, not in the live source. Confirm changed window ordering, omitted second date panels, re-cropped narrow logo panels, rectangular door/window cuts and unmeasured pillar gaps with Chris and the vendor.", "Photoreal installation renders and vendor release approval are not supplied. The three current layout proofs do not establish sign-off.", "Four next-year bus-wrap examples remain separate future references with unchanged individual PNG downloads in the gallery and enlarged previews; full-body wraps, alternate colours, restyled marks and future event details remain unconfirmed."],
  },
  {
    id: "flag-football-jerseys", name: "Flag football jerseys", tier: 2, status: "in progress", updated: "2026-11",
    liveFile: { label: "Champro sublimated proof" },
    specs: ["Built off the Champro sublimated proof's shapes."],
    direction: ["Red/white/blue versions only; flat, no shading; no shoulder numbers; focus on sleeve designs; league logos on left/right chest in white (colour on white jerseys)."],
    open: ["Confirm which league logos."],
  },
  {
    id: "feather-flags", name: "Feather flags", tier: 2, status: "in progress", updated: "2026-12-04",
    liveFile: { label: "3_flags.ai · Supplied designer Illustrator file, three artboards", url: SJB_FEATHER_FLAG_ILLUSTRATOR.url },
    previews: SJB_FEATHER_FLAGS.map((flag) => ({ label: flag.label, url: flag.image })),
    links: SJB_FEATHER_FLAGS.map((flag, index) => ({ label: `Flag ${index + 1} · Original PDF`, url: flag.pdf })),
    specs: ["Three supplied designs: gold/full badge, white/wave lettering, navy/wave lettering.", "Each supplied PDF page and Illustrator artboard measures 24.5 × 105.5 in (1764 × 7596 pt); this replaces the earlier generic 30 × 132 in template description."],
    direction: ["Latest supplied designer files are the baseline; original Illustrator and PDFs remain unchanged. Previews are raster renderings for inspection only."],
    open: ["Confirm printer's exact die line, finished size, bleed, safe zone and pole sleeve; PDF page dimensions alone do not establish these.", "Designer sign-off and vendor print approval are not recorded; no live Canva link was supplied.", "December 7: the flags' look (flag sky ground, white lettering, white + gold diagonal stripes over a navy corner) now carries into the tailgate and VIP event signs as the \"Feather flag\" option in Production → Event signs. Made in Element from flat colour blocks; the flags' wave/sun art is not copied. Chris's sign-off on that look is not recorded."],
  },
  {
    id: "lanyards", name: "Lanyards", tier: 2, status: "in progress", updated: "2026-11",
    liveFile: { label: "PMS lanyard working files" },
    previews: SJB_LANYARD_FILES.preview ? [{ label: "Five lanyard colourways · Supplied template", url: SJB_LANYARD_FILES.preview }] : [],
    links: [{ label: "Badges and lanyards", url: "/events/san-juan-bowl/badges" }],
    specs: ["Colours specified in PMS using the brand guide's Pantone references."], direction: [], open: [],
  },
  {
    id: "bowl-icon", name: "Bowl icon", tier: 1, status: "exploratory", updated: "2026-10-26",
    liveFile: { label: "Bowl icon concepts" },
    specs: ["SJB monogram + waves, fortress football, garita ball, star shield, plus six mixed concepts."], direction: [],
    open: ["Palette was sampled from the concept art (#0e1d39, #19294c, #428eca, #f7cd49), not the brand palette — recolour decision pending."],
  },
  {
    id: "gift-certificate", name: "Gift certificate (bar giveaway)", tier: 3, status: "live", updated: "2026-12-05",
    liveFile: { label: "SJB-Gift-Cert-Illustrator.zip (layered SVGs EN/ES + Illustrator script that builds the .ai with named layers; fonts Anton + Inter)" },
    previews: [{ label: "English · SJB-0001", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-EN-Preview.png" }, { label: "Español · SJB-0061", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-ES-Preview.png" }, { label: "$50 English · SJB-50-001", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-EN-50-Preview.png" }, { label: "$50 Español · SJB-50-101", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-ES-50-Preview.png" }, { label: "$25 English · SJB-25-001", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-EN-25-Preview.png" }, { label: "$25 Español · SJB-25-101", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-ES-25-Preview.png" }],
    links: [{ label: "Print · English, 2 per sheet", url: giftPrintEn.url }, { label: "Imprimir · Español, 2 por hoja", url: giftPrintEs.url }, { label: "Layered SVG · English", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-EN-Layered.svg" }, { label: "SVG por capas · Español", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-ES-Layered.svg" }, { label: "$50 Print · English, 2 per sheet", url: giftPrintEn50.url }, { label: "$50 Imprimir · Español, 2 por hoja", url: giftPrintEs50.url }, { label: "$50 Layered SVG · English", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-EN-50-Layered.svg" }, { label: "$50 SVG por capas · Español", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-ES-50-Layered.svg" }, { label: "$25 Print · English, 2 per sheet", url: giftPrintEn25.url }, { label: "$25 Imprimir · Español, 2 por hoja", url: giftPrintEs25.url }, { label: "$25 Layered SVG · English", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-EN-25-Layered.svg" }, { label: "$25 SVG por capas · Español", url: "/downloads/sjb-gift-certificate/SJB-Gift-Certificate-ES-25-Layered.svg" }],
    specs: [
      "Paper certificate redeemable at the TransPerfect booth for 1 official San Juan Bowl giveaway item; Rosanna prints on heavy stock, signs each one in blue ink and gives them to bars instead of tees or hats.",
      "Trim 9 × 3.877 in (with issuer stub) — fits a #10 envelope (4⅛ × 9½ in) flat, no folding. Print files: 2 per landscape US-letter sheet with crop marks, print at 100% / actual size, 30 pages per language.",
      "Numbered: English SJB-0001 to SJB-0060, Spanish SJB-0061 to SJB-0120; each number carries a 4-letter check code. Booth checks number + code against the internal log, confirms the blue-ink signature, keeps the certificate; each number redeems once.",
      "Layout: vertical IT'S ON US. / ¡FELICIDADES!; offer copy; SJB in the brand slab-serif lettering (from the lettering spec), dimensional yellow with navy extrusion and cyan rim; ribbon above (TRANSPERFECT · SAN JUAN BOWL) and below (DEC 16 2026 · HIRAM BITHORN STADIUM · SAN JUAN, PR); signing band; info box; issuer stub with the full-colour logo filling the top.",
      "Three versions: 1 official item (EN 60 / ES 60), $50 (one per bar for 3 bars + spares: EN 6 / ES 6) and $25 (EN 30 / ES 30). $25/$50 headline: \"$50 IN OFFICIAL SAN JUAN BOWL GEAR.\" (ES \"$50 EN ARTÍCULOS OFICIALES DEL BOWL.\") with a large dimensional yellow value and GIFT VALUE / VALOR DE REGALO; fine print: merchandise only, no cash value or change given. Numbers never repeat across sets.",
    ],
    direction: [
      "Built on the round-8 dimensional style Chris chose; brand navy #0D0E21, cyan #00AAE7, yellow #FFD600 on cream #F7F4EC.",
      "No seal, rosette or guilloche (removed at Chris's request); copy protection is the serial + check code, microtext lines and the hand signature in blue ink.",
      "Every template shows the date and location (standing Bowl rule).",
    ],
    open: [
      "Spanish wording (incl. ¡FELICIDADES!) should be checked by a native speaker before printing.",
      "$25 quantity (30 per language) was chosen without a count from Chris — confirm.",
      "Booth redemption logs (EN and ES) hold the check codes — keep them internal; do not publish them on any page or /share route.",
      "Illustrator layer script untested in Illustrator.",
      "Uses Anton + Inter (Anton still pending designer sign-off in the guide).",
    ],
  },
  {
    id: "social-varsity-print", name: "Social frames · Varsity Print", tier: 3, status: "templates ready · layered", updated: "2026-12-08",
    liveFile: { label: "Canva source master · Varsity Print + one layered Canva master per active template (links below)", url: SJB_VARSITY_CANVA_MASTER },
    links: [{ label: "Recreated frame overlays · Original Canva source", url: "https://canva.link/540qv4vxsz1thjw" }, ...SJB_TEAM_LOGO_DOWNLOADS.map(file => ({ label: `${file.entryLabel} · ${file.label}`, url: file.url })), { label: `${SJB_TEAM_UNIVERSITY_GUIDE.title} · staff-only original PDF`, url: SJB_TEAM_UNIVERSITY_GUIDE.url }, { label: "South Alabama · 2026 Branding Guide and Tool Kit · public original PDF", url: SJB_EVENT.away.brandGuide.url }, { label: "South Alabama · Official fonts and assets", url: SJB_EVENT.away.brandGuide.assetsUrl }, { label: "South Alabama · Adobe Asset Library", url: SJB_EVENT.away.brandGuide.adobeAssetsUrl }, { label: "Designer live-file directory · public sources + signed-in Canva", url: "/events/san-juan-bowl/brand-kit#bowl-designer-live-files" }, ...SJB_VARSITY_TEMPLATES.map((t) => ({ label: `Canva · ${t.name} (${t.width}×${t.height})`, url: t.canvaUrl })), { label: "White Canva source master · EN", url: SJB_VARSITY_CANVA_MASTER_WHITE }, { label: "White Canva source master · ES", url: SJB_VARSITY_CANVA_MASTER_WHITE_ES }, ...SJB_VARSITY_TEMPLATES.flatMap((t) => [{ label: `White Canva · ${t.name} · EN`, url: t.whiteCanvaUrl }, { label: `White Canva · ${t.name} · ES`, url: t.whiteEsCanvaUrl }])],
    previews: [...SJB_TEAM_LOGO_LIBRARY.map(entry => ({ label: entry.nameEn, url: entry.preview })), ...SJB_VARSITY_TEMPLATES.map((t) => ({ label: `${t.name} · ${t.width}×${t.height} (example content)`, url: t.url }))],
    specs: ["Chris approved 2026-12-05. Nine active framed templates; headline, supporting line and team names are editable text. Frame, date lockup and partner footer are fixed.", "Layered PSD sources: public/downloads/sjb-social-varsity/psd/ (9 active zips, one layered PSD per listed template; downloads sit beside each template's example JPG).", "Nine active layered PSDs in one zip: SJB-Varsity-ALL-layered-PSD.zip, served from app file storage (the repository refuses files over 10 MB); download button beside the Canva master.", "Cream and White Varsity Print Canva masters and per-template EN/ES links are public for every user (Chris 2026-12-06). White EN and ES: eighteen active supplied JPGs listed unchanged. PSD and animated files remain Cream-only; unfinished animations stay withheld.", "Social designs page reorganised 2026-12-06 into numbered sections with a jump bar: Team reveals, Jersey templates (Style · Language control bar), Frame overlays, New social ads, Calendar campaigns, Gift certificates. Frame overlays: six ratios (1:1, 4:5, 3:4, 9:16, 16:9, 1.91:1), each with transparent PNG and doubled PNG downloads. Square source bytes remain unchanged; December 8 adaptations extend plain borders while keeping lettering and diagonal corners proportional. The Canva link remains the square original, not a new size-specific master; doubled exports do not add native detail.", "The withdrawn square announcement placeholder and its Cream/White downloads were removed from every site area on December 8. Nine framed templates remain active; original source files stay unlisted.", "December 8: campaign Sets 2–4 retired from social and calendar selectors, guide examples, Master Assets, custom packs and daily Canva sync. Light and the newer campaign areas remain active; all retired Canva registrations and exports stay unlisted archives.", "South Alabama 2026 Branding Guide and Tool Kit supplied December 6: 17 pages, original 707,258,047-byte PDF hosted unchanged for public app/share download (SHA-256 911c9837952540f79ca15b88cb1876435d3b2e6aa07ce5b7cff61562423e716e). Official asset libraries printed in the guide: USAJAGS.CO/26BRAND and USAJAGS.CO/CREATIVEASSETS26.", "Chris supplied the team-logo package and University of South Alabama Brand Guidelines Version 3.0 on December 8. The new full Fresno State Bulldog and South Alabama Jaguars lockup are the primary marks across Bowl data, with editable SVGs plus South Alabama AI/PDF; the Jaguar-only mark, DOG artwork and earlier PNGs remain separately labelled alternates/legacy sources. The 97-page institutional guide is staff-only and does not replace the athletics toolkit or establish separate school approval.", "Team helmet cut-outs supplied 2026-12-08: transparent Fresno State, South Alabama and two-helmet PNGs (metadata-stripped, pixels unchanged) on Social designs team reveal and Master Assets \"Team helmets\"; illustrative, no separate school approval recorded.", "Team announcement posts added 2026-12-08 from the live Canva file \"team announce\" (reworked 2026-12-07): five 1080×1080 posts (pages 1–4 and 6; pages 5, 7, 8 are working cut-outs), metadata-cleaned PNGs on Social designs, live Canva link signed-in only. Open: pages 1–3 place South Alabama on the left; the home-left rule puts Fresno State left — designer to confirm or flip in the live file. Canva sync cannot export this shared file, so previews refresh manually.", "18 active animated files (9 MP4 + 9 GIF) are listed unchanged from public/downloads/sjb-social-varsity/animated/; withdrawn animations remain unlisted archives.", SJB_VARSITY_ANIM_NOTE],
    direction: [
      "Master assets added December 8 at /events/san-juan-bowl/assets and /share/san-juan-bowl/assets: 21 exact Illustrator vector extracts plus a curated 55.9 MB master ZIP with four unchanged supplied AI originals; converted artboards remain distinct from isolated flag objects. Individual assets, whole groups or all assets can be selected for a custom ZIP; selection changes invalidate prepared packs and a failed file blocks partial delivery. Copy public link targets the published share page. Public master-assets browsing is artwork-first with visual collection cards, search/file filters, enlarged previews and selection available in the preview. Development imagery added December 8: 134 extracted native-size pieces across eight source packs, with ten social-set areas including overlays and team marks; individual downloads and full-set ZIPs. Fused details, incomplete banner-specific coverage and restricted exclusions remain explicit. Later December 8, the same gallery added all six public layered giveaway SVGs, the complete and individual Varsity PSD source packages, active recent marketing-design PNG pages, the seven selected billboards, twelve current email banners and availability-filtered Set 5 reusable artwork/vector companions. Chris explicitly approved public unstamped giveaway-source downloads; numbered print PDFs, booth/redemption records, private Canva edit links, standalone stock and restricted artist originals remain excluded. The issued core master ZIP is unchanged and labelled separately from current custom selections. Admin gallery management added December 8: signed-in admins can remove individual, grouped, filtered or all selected files in one action, and restore them from a removed-items panel; both app/share listings follow the same persistent removal list, while original files and source registrations remain intact.",
      "December 8 recreated frame overlays: only four vector border/stripe groups from Canva DAHdKF6WVyg page 1; seven sizes × Racing stripes/Clean keyline × Light/Dark, transparent PNG/2× PNG and SVG. Dark variations use the master navy outer frame and white contrast stripes with unchanged gold/sky details and vector geometry. Logos, helmets, photography and copy excluded; source design unchanged and earlier frames retained. Adaptations are review variations, not new Canva masters or approved production artwork.",
      "December 8: Chris withdrew the black-and-white football Feed ad option (page 9) from the Production feed; active listings omit it while the original Canva source and saved image stay archived.",
      "White style requested by Chris 2026-12-06: same layout/layers as Cream, with white + faint navy grain background and white frame layer swapped in.",
      "Cream halftone + palm fronds; weathered navy frame with gold/cyan racing-stripe corners; Anton italic headline.",
      "DECEMBER 16 /// lockup with Hiram Bithorn Stadium · San Juan, Puerto Rico · 2026 · Kickoff 8:30 PM AST.",
      "Partner sub-footer: CBS Sports Network | WWW.SANJUANBOWL.COM | ticketera, white single-colour.",
      "Nine active framed layouts; the withdrawn square placeholder stays unlisted.",
      "Obsolete eligibility/coming-soon/ACC matchup artwork (calendar posts 05, 08, 12, 14, 15), generic team-vs-team Feed options pages 2–6 and speculative projections are retired from active social listings. The withdrawn square announcement placeholder is also excluded from social, asset and designer listings; original files and dated planning rows are preserved.",
      "Designer handoffs list existing layered PSD/AI/SVG originals and live Canva masters alongside newer print, signage, Creator Zone and artist sources. The public brand-kit share carries curated source downloads only; Canva edit links, restricted artist originals and standalone stock images stay signed-in only. Duplicate masters before adapting, keep test comps separate from print approval, and keep unfinished Varsity animations withheld.",
      "South Alabama-specific adaptations use the supplied 2026 toolkit: confirmed USA Blue/Red builds, approved font roles, one background-art option at a time and the supplied social brander set. Point Guard is baseball/softball-only, never Bowl football. The guide does not change Bowl master artwork or approve extracting standalone Sun Belt or Adidas marks. The December 8 supplied Jaguar originals are now the team-logo authority; the general university guide reserves athletics marks for athletics use under Athletics supervision and approval.",
    ],
    open: ["Full reveal artwork with the supplied team logos remains in production. Chris selected the December 8 full Fresno State Bulldog and South Alabama Jaguars lockup as replacements for the earlier primary marks across Bowl data. The DOG and Jaguar-only originals remain alternates; earlier fs.png and ja.png are legacy sources. No separate school approval is recorded. Saved Canva previews and shirt artwork are not rewritten by these uploads and must be revised through their live design sources.", "Corner style final pick (Wedge vs Wrap).", "Anton sign-off.", "Varsity Print templates and upcoming set plans are available in the signed-in social calendar, following existing scheduled posts only. Dated artwork has not been saved: Canva returned no updated draft preview. The independent working copy remains unmodified; the original masters are untouched."],
  },
];

export function sjbProductionWorkstreams(isAdmin: boolean): readonly SjbWorkstream[] {
  return SJB_WORKSTREAMS.filter((work) => !work.hidden && (!work.adminOnly || isAdmin));
}

/** Presentation groups only: source records, expression tiers and access remain unchanged. */
export const SJB_PRODUCTION_GROUPS = [
  { id: "production-access", title: "Badges, credentials & lanyards", workstreams: ["credentials", "lanyards"] },
  { id: "production-apparel", title: "Apparel & jerseys", workstreams: ["matchup-tee", "flag-football-jerseys"] },
  { id: "production-signage", title: "Signs, stage & transport", workstreams: ["tailgate-dimensions", "main-stage", "pennant-banners", "feather-flags", "bus-wraps", "hotel-elevators"] },
  { id: "print-materials", title: "Print materials & team tri-fold", workstreams: ["team-trifold", "gift-certificate"] },
  { id: "production-campaigns", title: "Campaigns & screens", workstreams: ["social-varsity-print", "tagline", "screen-loops"] },
  { id: "production-identity", title: "Core identity", workstreams: ["logo-one-sheet", "bowl-icon"] },
] as const;