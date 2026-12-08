"""White Tailgate banner review from Chris's supplied front-wrap PDF.
VIP entrance/exit arches are built the same way (estimated sizes).
Usage: python3 scripts/sjb-tailgate-white.py <wrap.svg> <display.ttf> <outdir>
The complete supplied wrap is placed proportionally, not redrawn or stretched.
"""
import json
import pathlib
import re
import subprocess
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

source, font, out = map(pathlib.Path, sys.argv[1:4])
out.mkdir(parents=True, exist_ok=True)
master = pathlib.Path("src/lib/san-juan-bowl.ts").read_text()
colors = {key: re.search(r'id: "' + key + r'".*?hex: "([^"]+)"', master, re.S).group(1) for key in ("sky", "gold", "white")}
site = re.search(r'websiteUrl: "https://www\.([^/]+)', master).group(1).upper()
face = TTFont(font)
glyphs = face.getGlyphSet()
cmap = face.getBestCmap()
cap = face["OS/2"].sCapHeight

def lettering(text, cx, cy, height, width, fill, shadow=False):
    x, paths = 0, []
    for ch in text:
        glyph = glyphs[cmap[ord(ch)]]
        pen = SVGPathPen(glyphs)
        glyph.draw(pen)
        paths.append(f'<path transform="translate({x},0)" d="{pen.getCommands()}"/>')
        x += glyph.width
    scale = min(height / cap, width / x)
    x0, y0 = cx - x * scale / 2, cy + cap * scale / 2
    body = "".join(paths)
    layer = lambda dx, dy, ink: f'<g fill="{ink}" transform="translate({x0+dx},{y0+dy}) scale({scale},{-scale})">{body}</g>'
    return (layer(12, 12, colors["gold"]) if shadow else "") + layer(0, 0, fill)

wrap = re.search(r'<svg[^>]*>(.*)</svg>', source.read_text(), re.S).group(1)
source_sky = re.search(r'fill="(rgb\([^"]+\))"', wrap).group(1)
# Preserve the supplied file's reported ink rather than introduce a visible seam.
colors["sky"] = source_sky
# (slug, width in, height in, wrap scale, wrap x, wrap y, headline lines, centre x, site y)
SIGNS = [
    ("tailgate-banner-white-wrap-review", 72, 12.25, 0.34, 85, 92, [("TAILGATE", 230, 200, 2970), ("PORTÓN", 458, 170, 2670)], 3460, 730),
    # VIP arches: estimated 10 x 3 ft, vendor to confirm; English over Spanish.
    ("vip-entrance-arch-white-wrap-review", 120, 36, 0.9, 140, 600, [("VIP ENTRANCE", 720, 500, 4000), ("ENTRADA VIP", 1360, 420, 3700)], 6250, 2240),
    ("vip-exit-arch-white-wrap-review", 120, 36, 0.9, 140, 600, [("EXIT", 720, 520, 4000), ("SALIDA", 1360, 440, 3700)], 6250, 2240),
]
results = []
for name, w_in, h_in, scale, x, y, lines, cx, site_y in SIGNS:
    W, H = w_in * 72, h_in * 72
    band_y = y + 1444.089844 * scale
    doc = (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}pt" height="{H}pt" viewBox="0 0 {W} {H}">'
           f'<rect width="{W}" height="{H}" fill="{colors["white"]}"/>'
           f'<rect y="{band_y}" width="{W}" height="{H-band_y}" fill="{colors["sky"]}"/>'
           f'<g id="supplied-wrap-artwork" transform="translate({x},{y}) scale({scale})">{wrap}</g>'
           + "".join(lettering(t, cx, ly, lh, lw, colors["sky"], True) for t, ly, lh, lw in lines)
           + lettering(site, cx, site_y, 56 * H / 882, 1800 * H / 882, colors["white"])
           + '</svg>')
    (out / f"{name}.svg").write_text(doc)
    for ext, args in (("pdf", ["-f", "pdf"]), ("png", ["-w", "2400"])):
        subprocess.run(["rsvg-convert", *args, "-o", str(out / f"{name}.{ext}"), str(out / f"{name}.svg")], check=True)
    results.append({"file": name, "wIn": w_in, "hIn": h_in, "sourceScale": scale, "status": "review"})
print(json.dumps(results))
