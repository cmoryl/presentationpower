import svg from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-photowall-designed-none-240x144in-review.svg.asset.json";
import pdf from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-photowall-designed-none-240x144in-review.pdf.asset.json";
import png from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-photowall-designed-none-240x144in-review.png.asset.json";

/** Designed entry photo wall review: Look B halftone ground continued from the stage front, unchanged white-outline badge, home (Fresno State) left / away (South Alabama) right. */
export const SJB_PHOTO_WALL_DESIGN = {
  id: "tailgate-photo-wall-designed",
  label: "Entry photo wall · Designed review",
  wIn: 240, hIn: 144, scale: "1:10",
  status: "In progress · Not for release",
  svg: svg.url, pdf: pdf.url, image: png.url,
  filename: "sjb-tailgate-photowall-designed-none-240x144in-review",
  note: "20 × 12 ft overall structure, drawn at 1:10 (24 × 14.4 in file). Navy/gold halftone ground is the centre of the Look B 32 × 5 ft stage front, scaled evenly (never stretched); its raster is low-resolution for full size and must be rebuilt by the designer before print. The unchanged white-outline badge and both supplied team logos are vector, Fresno State left and South Alabama right on white panels. Printed face, bleed and finishing are not confirmed.",
} as const;

import lsvg from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-longsign-designed-none-480x48in-review.svg.asset.json";
import lpdf from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-longsign-designed-none-480x48in-review.pdf.asset.json";
import lpng from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-longsign-designed-none-480x48in-review.png.asset.json";

/** Long horizontal 10:1 sign in the same effect, fully vector (traced gold pattern, no embedded pictures). */
export const SJB_LONG_SIGN_DESIGN = {
  id: "tailgate-long-sign-designed",
  label: "Long horizontal sign · Designed review",
  wIn: 480, hIn: 48, scale: "1:10",
  status: "In progress · Not for release",
  svg: lsvg.url, pdf: lpdf.url, image: lpng.url,
  filename: "sjb-tailgate-longsign-designed-none-480x48in-review",
  note: "40 × 4 ft (the measured entrance-header size), drawn at 1:10 (48 × 4.8 in file). All vector: the navy/gold pattern from the Look B stage front is traced into editable shapes in GROUND, with TEAMS and BADGE groups above. Unchanged white-outline badge centred; Fresno State left, South Alabama right. Supplied entrance header artwork is unchanged; bleed and finishing not confirmed.",
} as const;

import isvg from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-longsign-inverted-none-480x48in-review.svg.asset.json";
import ipdf from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-longsign-inverted-none-480x48in-review.pdf.asset.json";
import ipng from "@/assets/sjb-tailgate-photo-wall/sjb-tailgate-longsign-inverted-none-480x48in-review.png.asset.json";

/** Inverted long sign: gold centre and pattern on navy ends, with flat two-tone offset shadows for depth (no glow or gradients). */
export const SJB_LONG_SIGN_INVERTED = {
  id: "tailgate-long-sign-inverted",
  label: "Long horizontal sign · Inverted with depth · Designed review",
  wIn: 480, hIn: 48, scale: "1:10",
  status: "In progress · Not for release",
  svg: isvg.url, pdf: ipdf.url, image: ipng.url,
  filename: "sjb-tailgate-longsign-inverted-none-480x48in-review",
  note: "Inverted colours of the long sign: gold centre and gold pattern fading into navy ends. Depth comes from a hard offset DEPTH-SHADOW layer (flat darker tone), keeping the logo-style flat look. Light centre, so the regular full-colour badge is used. All vector; team panels carry the same hard shadow. Bleed and finishing not confirmed.",
} as const;

import vectorSet from "@/assets/sjb/sjb-tailgate-vector-svg-set-v2.zip.asset.json";

/** Editable all-vector SVG set: photo wall + long sign, navy and inverted gold. */
export const SJB_TAILGATE_VECTOR_SET = {
  label: "Editable vector SVG set · 8 files incl. live TAILGATE text (ZIP)",
  url: vectorSet.url,
  status: "In progress · Not for release",
} as const;
