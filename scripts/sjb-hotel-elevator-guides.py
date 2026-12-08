"""Overlay review guides on unchanged elevator SVGs; clean artwork remains separate.

Usage: python scripts/sjb-hotel-elevator-guides.py <source-directory> <output-directory>
"""
import json
import pathlib
import subprocess
import sys
from lxml import etree
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

ROOT = pathlib.Path(__file__).resolve().parent.parent
source, out = map(pathlib.Path, sys.argv[1:3])
out.mkdir(parents=True, exist_ok=True)
panels = json.loads((ROOT / "src/lib/sjb-hotel-elevators.json").read_text())
config = json.loads((ROOT / "src/lib/sjb-hotel-elevator-guides.json").read_text())
font = TTFont("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf") if pathlib.Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf").exists() else TTFont("/usr/share/fonts/truetype/DejaVuSans.ttf")
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
ns = "http://www.w3.org/2000/svg"

def label(parent, text, x, y, height=31):
    group = etree.SubElement(parent, f"{{{ns}}}g", {"fill": "#FFFFFF", "aria-label": text})
    advance = 0
    cap_glyph = font["glyf"][cmap[ord("H")]]
    scale = height / (cap_glyph.yMax-cap_glyph.yMin)
    for char in text:
        glyph = cmap.get(ord(char))
        if glyph is None:
            raise ValueError(f"Missing glyph: {char}")
        pen = SVGPathPen(glyphs)
        glyphs[glyph].draw(pen)
        etree.SubElement(group, f"{{{ns}}}path", {"d": pen.getCommands(), "transform": f"translate({x+advance*scale},{y}) scale({scale},{-scale})"})
        advance += glyphs[glyph].width

for panel in panels:
    svg = etree.parse(str(source / f'{panel["id"]}-review.svg')).getroot()
    w, h, inset = panel["wIn"]*72, panel["hIn"]*72, config["safeInsetIn"]*72
    art = etree.Element(f"{{{ns}}}g", {"id": "ARTWORK"})
    for child in list(svg):
        svg.remove(child)
        art.append(child)
    svg.append(art)
    guides = etree.SubElement(svg, f"{{{ns}}}g", {"id": "REVIEW-GUIDES", "data-export-note": "Remove this group for art-only output. Not vendor-approved."})
    # Technical guide inks only, not artwork palette changes.
    etree.SubElement(guides, f"{{{ns}}}rect", {"x": "4", "y": "4", "width": str(w-8), "height": str(h-8), "fill": "none", "stroke": "#FF3BA7", "stroke-width": "8", "id": "PANEL-BOUNDARY"})
    for x in [inset, w/2+inset]:
        etree.SubElement(guides, f"{{{ns}}}rect", {"x": str(x), "y": str(inset), "width": str(w/2-2*inset), "height": str(h-2*inset), "fill": "none", "stroke": "#A6FA87", "stroke-width": "7", "stroke-dasharray": "28 18", "data-safe-inset-in": str(config["safeInsetIn"])})
    etree.SubElement(guides, f"{{{ns}}}path", {"d": f"M {w/2} 0 V {h}", "fill": "none", "stroke": "#A1FBF9", "stroke-width": "8", "stroke-dasharray": "42 18", "id": "CENTRE-DOOR-DIVISION"})
    label(guides, f'{panel["label"].upper()} - {panel["wIn"]:g} x {panel["hIn"]:g} IN', inset+28, inset+60, 38)
    label(guides, "LEFT DOOR", inset+28, inset+130)
    label(guides, "RIGHT DOOR", w/2+inset+28, inset+130)
    label(guides, "REVIEW GUIDES - REMOVE BEFORE PRINT", inset+28, h-inset-230, 38)
    label(guides, "PINK: PANEL EDGE   AQUA: CENTRE DIVISION", inset+28, h-inset-165)
    label(guides, "GREEN: 1.5 IN SAFE INSET / EACH DOOR", inset+28, h-inset-105)
    label(guides, "REVIEW MARGIN ONLY - NOT VENDOR APPROVED", inset+28, h-inset-45)
    name = f'{panel["id"]}-{config["suffix"]}'
    path = out / f'{name}.svg'
    path.write_bytes(etree.tostring(svg, xml_declaration=True, encoding="utf-8"))
    subprocess.run(["rsvg-convert", "-f", "pdf", "-o", str(out/f'{name}.pdf'), str(path)], check=True)
    subprocess.run(["rsvg-convert", "-w", "1000", "-o", str(out/f'{name}.png'), str(path)], check=True)
    print(name)