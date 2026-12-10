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
