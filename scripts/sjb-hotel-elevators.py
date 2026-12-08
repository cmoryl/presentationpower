"""Exact-size hotel elevator review artwork, not vendor-approved production masters.

Usage: python3 scripts/sjb-hotel-elevators.py <approved-dark-shield.svg> <font.ttf> <outdir>
Uses a shared size registry, unchanged nested vector logo and outlined lettering.
No door splits, bleed or finishing are inferred from panel measurements.
"""
import json
import pathlib
import subprocess
import sys
from lxml import etree
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

ROOT = pathlib.Path(__file__).resolve().parent.parent
source, font_path, out = map(pathlib.Path, sys.argv[1:4])
out.mkdir(parents=True, exist_ok=True)
sizes = json.loads((ROOT / "src/lib/sjb-hotel-elevators.json").read_text())
# Exact existing Tailgate ground and approved source logo ink; not a new brand colour.
base = etree.parse(str(source)).getroot()
font = TTFont(str(font_path))
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
cap = font["OS/2"].sCapHeight

def line(text, cx, cy, cap_height, max_width):
    x, paths = 0, []
    for ch in text:
        glyph = cmap.get(ord(ch))
        if glyph is None:
            raise ValueError(f"Font lacks {ch!r}")
        pen = SVGPathPen(glyphs)
        glyphs[glyph].draw(pen)
        paths.append(f'<path transform="translate({x},0)" d="{pen.getCommands()}"/>')
        x += glyphs[glyph].width
    scale = min(cap_height / cap, max_width / x)
    return f'<g fill="#FFFFFF" transform="translate({cx-x*scale/2},{cy+cap*scale/2}) scale({scale},{-scale})">{"".join(paths)}</g>'

for item in sizes:
    w, h = item["wIn"] * 72, item["hIn"] * 72
    shield = etree.fromstring(etree.tostring(base))
    s = w * 0.72
    shield.set("x", str((w-s)/2))
    shield.set("y", str(h*0.15))
    shield.set("width", str(s))
    # Preserve the master viewBox and its aspect ratio, never redraw its paths.
    vb = [float(v) for v in shield.get("viewBox").replace(",", " ").split()]
    shield.set("height", str(s*vb[3]/vb[2]))
    shield.set("preserveAspectRatio", "xMidYMid meet")
    artwork = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}pt" height="{h}pt" viewBox="0 0 {w} {h}">'
               f'<rect width="{w}" height="{h}" fill="#111322"/>'
               + etree.tostring(shield).decode()
               + line("WELCOME", w/2, h*0.68, w*0.11, w*0.82)
               + line("BIENVENIDOS", w/2, h*0.76, w*0.075, w*0.82)
               + '</svg>')
    slug = item["id"] + "-review"
    svg = out / f"{slug}.svg"
    svg.write_text(artwork)
    subprocess.run(["rsvg-convert", "-f", "pdf", "-o", str(out/f"{slug}.pdf"), str(svg)], check=True)
    subprocess.run(["rsvg-convert", "-w", "800", "-o", str(out/f"{slug}.png"), str(svg)], check=True)
    print(f'{item["label"]}: {item["wIn"]} × {item["hIn"]} in')