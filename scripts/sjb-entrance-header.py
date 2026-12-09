"""Separate VIP header review from unchanged supplied Tailgate shield/ground.

Usage: config.json source-header.svg SquadaOne.ttf output-directory
Sizes come from the existing dimension authority. No bleed/finishing inferred.
"""
import copy
import json
import pathlib
import subprocess
import sys
from lxml import etree
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

config, source, face, out = map(pathlib.Path, sys.argv[1:5])
d = json.loads(config.read_text())['dimensions']['vip']
out.mkdir(parents=True, exist_ok=True)
root = etree.parse(str(source)).getroot()
ns = '{http://www.w3.org/2000/svg}'
art = root.find(f'{ns}g')
if art is None:
    raise ValueError('Source artwork missing')
ground = copy.deepcopy(art[0])
shield = copy.deepcopy(art[1])
font = TTFont(str(face))
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
pen = BoundsPen(glyphs)
glyphs[cmap[ord('H')]].draw(pen)
cap = pen.bounds[3]
units = font['head'].unitsPerEm
w, h = d['headerWidthIn'] * 72, d['headerHeightIn'] * 72
root.set('width', f"{d['headerWidthIn']}in")
root.set('height', f"{d['headerHeightIn']}in")
root.set('viewBox', f'0 0 {w} {h}')
root.remove(art)
art = etree.SubElement(root, f'{ns}g', id='ARTWORK')
ground.set('width', str(w)); ground.set('height', str(h)); art.append(ground)
sh = h * .64
sw = sh * 781.2 / 842.4
margin = h * .30
for x in (margin, w - margin - sw):
    mark = copy.deepcopy(shield)
    for key, value in {'x': x, 'y': (h-sh)/2, 'width': sw, 'height': sh}.items():
        mark.set(key, str(value))
    art.append(mark)

def lettering(value, y, height, name):
    advance, paths = 0, []
    for ch in value:
        glyph = glyphs[cmap[ord(ch)]]
        p = SVGPathPen(glyphs); glyph.draw(p)
        paths.append((advance, p.getCommands()))
        advance += glyph.width + units * .06
    advance -= units * .06
    scale = min(height/cap, (w-2*(margin+sw)-h*.6)/advance)
    group = etree.SubElement(art, f'{ns}g', id=name, fill='white', transform=f'translate({w/2-advance*scale/2},{y+cap*scale/2}) scale({scale},{-scale})')
    for x, path in paths:
        etree.SubElement(group, f'{ns}path', transform=f'translate({x},0)', d=path)

lettering('VIP ENTRANCE', h*.36, h*.25, 'VIP-ENTRANCE-OUTLINED')
lettering('ENTRADA VIP', h*.70, h*.19, 'ENTRADA-VIP-OUTLINED')
stem = 'sjb-vip-header-navy-en-es-192x36in-review'
svg = out/f'{stem}.svg'
svg.write_bytes(etree.tostring(root))
subprocess.run(['rsvg-convert', '-f', 'pdf', '-o', str(out/f'{stem}.pdf'), str(svg)], check=True)
subprocess.run(['rsvg-convert', '-w', '1920', '-o', str(out/f'{stem}.png'), str(svg)], check=True)
print(f'Created {d["headerWidthIn"]} × {d["headerHeightIn"]} in VIP header review; supplied shields/ground preserved.')