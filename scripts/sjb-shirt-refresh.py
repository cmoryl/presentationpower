"""Compose review-only shirt pictures from supplied art and existing blank plates.

Run with --sources /tmp/shirt-review --facts /tmp/shirt-review/facts.json.
Original designer files and archived pictures are never modified.
"""
import argparse
import importlib.util
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("studio", ROOT / "scripts/sjb-shirt-studio.py")
studio = importlib.util.module_from_spec(spec)
spec.loader.exec_module(studio)

def placed(canvas, image, box):
    image = image.convert("RGBA")
    bounds = image.getbbox()
    if bounds:
        image = image.crop(bounds)
    cx, top, width, height = studio.fit_print(image.width, image.height, box)
    image = image.resize((width, height), Image.Resampling.LANCZOS)
    canvas.alpha_composite(image, (round(cx - width / 2), top))

def matchup_art(source, facts, light):
    art = Image.new("RGBA", (1000, 980))
    ink = facts["ink"]["navy" if light else "white"]
    draw = ImageDraw.Draw(art)
    font_path = str(ROOT / "public/fonts/Geist-Bold.ttf")
    def text(value, x, y, size):
        draw.text((x, y), value, font=ImageFont.truetype(font_path, size), fill=ink, anchor="mt")
    placed(art, Image.open(source / "art" / ("sjb-logo-color.png" if light else "sjb-logo-dark.png")), (500, 0, 400, 400))
    # Original pixels, proportional scaling, no reflection or recolouring.
    placed(art, Image.open(source / "art/fresno-state-bulldogs.png"), (245, 430, 300, 240))
    placed(art, Image.open(source / "art/south-alabama-jaguars.png"), (755, 430, 300, 240))
    text("VS", 500, 525, 44)
    text(facts["home"].upper(), 245, 700, 36)
    text(facts["away"].upper(), 755, 700, 36)
    text(facts["date"].upper(), 500, 790, 36)
    text(facts["venue"].upper(), 500, 850, 30)
    text(facts["site"], 500, 920, 32)
    return art

def flat_pair(sheet, audience="men"):
    # Same measured placement as the studio view, not a second layout.
    left = {"men": 95, "women": 735, "kids": 1375}[audience]
    front = sheet.crop((left, 165, left + 450, 625))
    back = sheet.crop((left, 805, left + 450, 1265))
    pair = Image.new("RGB", (900, 460))
    pair.paste(front, (0, 0)); pair.paste(back, (450, 0))
    return pair

def jersey_without_conferences(source, facts, output):
    image = cv2.imread(str(source / "distressed-jersey-navy-gold.jpg"))
    height, width = image.shape[:2]
    sx, sy = width / 1536, height / 768
    mask = np.zeros((height, width), np.uint8)
    # Only the obsolete ACC and Sun Belt sleeve patches; the supplied crest,
    # jersey stripes, number, nameplate and fabric outside these patches stay.
    for polygon in ([[74,278],[111,269],[132,293],[111,308],[72,299]], [[634,282],[683,269],[705,295],[688,312],[640,314]]):
        cv2.fillPoly(mask, [np.array([[round(x*sx), round(y*sy)] for x,y in polygon])], 255)
    clean = cv2.inpaint(image, mask, round(5*sx), cv2.INPAINT_TELEA)
    result = Image.fromarray(cv2.cvtColor(clean, cv2.COLOR_BGR2RGB))
    draw = ImageDraw.Draw(result)
    font = ImageFont.truetype(str(ROOT / "public/fonts/Geist-Bold.ttf"), round(16*sx))
    for x in (382, 1150):
        draw.text((round(x*sx), round(665*sy)), facts["site"], font=font, fill=facts["ink"]["white"], anchor="mt")
    result.save(output / "jersey-no-conference-marks.jpg", quality=95)

def build(source, facts, output):
    output.mkdir(parents=True, exist_ok=True)
    jersey_without_conferences(source, facts, output)
    for colour in ("navy", "white", "charcoal"):
        sheet = Image.open(source / f"{colour}-models.jpg").convert("RGB")
        art = matchup_art(source, facts, colour == "white")
        art.save(output / f"matchup-art-{colour}.png")
        for box in studio.FRONTS + studio.BACKS:
            studio.print_ink(sheet, art, *studio.fit_print(art.width, art.height, box))
        sheet.save(output / f"matchup-studio-{colour}.jpg", quality=95)
        flat_pair(sheet).save(output / f"matchup-pair-{colour}.jpg", quality=95)
    for colour, key in (("black", "kids"), ("charcoal", "men"), ("navy", "women")):
        sheet = Image.open(source / f"{colour}-models.jpg").convert("RGB")
        art = Image.open(source / "art/distressed-colour.png").convert("RGBA")
        for box in studio.FRONTS + studio.BACKS:
            studio.print_ink(sheet, art, *studio.fit_print(art.width, art.height, box))
        flat_pair(sheet, key).save(output / f"distressed-{key}-placement.jpg", quality=95)
    for pointer in (ROOT / "src/assets/sjb-shirts").glob("set-*.asset.json"):
        name = pointer.name.removesuffix(".jpg.asset.json")
        if "-sjb-" in name:
            continue
        saved = source / f"studio-{name}.jpg"
        flat_pair(Image.open(saved), name.split("-")[1]).save(output / f"placement-{name}.jpg", quality=95)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--sources", type=Path, required=True)
    parser.add_argument("--facts", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    build(args.sources, json.loads(args.facts.read_text()), args.output)