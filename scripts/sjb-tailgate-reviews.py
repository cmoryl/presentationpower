"""Tier 2 dimension-led reviews; no vendor trim, bleed or installation claim.

Usage: python3 scripts/sjb-tailgate-reviews.py config.json shield.svg font.woff outdir
Config is exported from the existing Bowl colour and dimension authorities.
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

config_path, shield_path, font_path, out = map(pathlib.Path, sys.argv[1:5])
out.mkdir(parents=True, exist_ok=True)
config = json.loads(config_path.read_text())
c, d = config['colors'], config['dimensions']
logo = etree.parse(str(shield_path)).getroot()
vb = [float(v) for v in logo.get('viewBox').replace(',', ' ').split()]
font = TTFont(str(font_path))
gs, cmap = font.getGlyphSet(), font.getBestCmap()
pen = BoundsPen(gs)
gs[cmap[ord('H')]].draw(pen)
cap = pen.bounds[3]
units = font['head'].unitsPerEm
manifest, docs = [], {}

def text(value, x, y, height, max_width, fill=None):
    advance, paths = 0, []
    for ch in value:
        name = cmap.get(ord(ch))
        if name is None:
            raise ValueError(f'Font lacks {ch!r}')
        p = SVGPathPen(gs)
        gs[name].draw(p)
        paths.append(f'<path transform="translate({advance},0)" d="{p.getCommands()}"/>')
        advance += gs[name].width + units * .025
    advance -= units * .025
    scale = min(height / cap, max_width / advance)
    return f'<g fill="{fill or c["white"]}" transform="translate({x-advance*scale/2},{y+cap*scale/2}) scale({scale},{-scale})">{"".join(paths)}</g>'

def badge(x, y, width):
    node = copy.deepcopy(logo)
    node.set('x', str(x)); node.set('y', str(y))
    node.set('width', str(width)); node.set('height', str(width*vb[3]/vb[2]))
    node.set('preserveAspectRatio', 'xMidYMid meet')
    return etree.tostring(node).decode()

def wave(w, h):
    # Newly drawn symmetric breakers; never copied or stretched from the badge.
    return (f'<path fill="{c["sky"]}" d="M0,{h*.85} Q{w*.22},{h*.60} {w*.5},{h*.86} Q{w*.78},{h*.60} {w},{h*.85} V{h} H0 Z"/>'
            f'<path fill="{c["gold"]}" d="M0,{h*.91} Q{w*.25},{h*.74} {w*.5},{h*.92} Q{w*.75},{h*.74} {w},{h*.91} V{h} H0 Z"/>'
            f'<path fill="{c["navy"]}" d="M0,{h*.95} Q{w*.25},{h*.81} {w*.5},{h*.96} Q{w*.75},{h*.81} {w},{h*.95} V{h} H0 Z"/>')

def wide(w, h, en, es):
    size = h*.69
    margin = h*.18
    room = w-2*(size+margin)-h*.25
    return (badge(margin, (h-size)/2, size)+badge(w-margin-size, (h-size)/2, size)
            +text(en, w/2, h*.35, h*.26, room)
            +text(es, w/2, h*.70, h*.19, room)
            +f'<rect y="{h*.95}" width="{w}" height="{h*.022}" fill="{c["gold"]}"/>')

def emit(slug, label, wi, hi, inner, note, count=1):
    w, h = wi*72, hi*72
    doc = f'<svg xmlns="http://www.w3.org/2000/svg" width="{wi}in" height="{hi}in" viewBox="0 0 {w} {h}"><g id="ARTWORK"><rect width="{w}" height="{h}" fill="{c["navy"]}"/>{inner(w,h)}</g></svg>'
    docs[slug] = doc
    path = out/f'{slug}.svg'
    path.write_text(doc)
    subprocess.run(['rsvg-convert','-f','pdf','-o',str(out/f'{slug}.pdf'),str(path)],check=True)
    subprocess.run(['rsvg-convert','-w',str(1600 if wi >= hi else 600),'-o',str(out/f'{slug}.png'),str(path)],check=True)
    manifest.append(dict(id=slug,label=label,wIn=wi,hIn=hi,count=count,note=note))

emit('tailgate-stadium-header-review', 'Stadium entrance header', d['stadiumEntry']['headerWidthIn'],d['stadiumEntry']['headerHeightIn'], lambda w,h:wide(w,h,'WELCOME','BIENVENIDOS'),'40 × 4 ft labelled header; structure is separately 42 × 13 ft.')
emit('tailgate-barrier-review','Lightweight barrier',d['barrier']['widthIn'],d['barrier']['heightIn'],lambda w,h:wide(w,h,'TAILGATE','PORTÓN'),'7 ft 6 in × 3 ft; copy follows the existing bilingual Tailgate signage.')

def strip(w,h):
    return (f'<rect width="{w}" height="{h}" fill="{c["sky"]}"/>'
            +f'<rect x="{w*.12}" width="{w*.76}" height="{h}" fill="{c["navy"]}"/>'
            +f'<rect x="{w*.14}" width="{w*.035}" height="{h}" fill="{c["gold"]}"/>'
            +f'<rect x="{w*.825}" width="{w*.035}" height="{h}" fill="{c["gold"]}"/>'
            +badge(w*.24,h*.025,w*.52))
emit('tailgate-stage-strip-review','Stage vertical strip',d['stageStrips']['widthIn'],d['stageStrips']['heightIn'],strip,'20 in × 20 ft; four matching placements in the supplied drawing.',4)

def pennant(w,h):
    shape=f'M0,0 H{w} V{h*.82} L{w*.5},{h} L0,{h*.82} Z'
    return (f'<defs><clipPath id="pennant"><path d="{shape}"/></clipPath></defs><g clip-path="url(#pennant)">'
            +f'<rect width="{w}" height="{h}" fill="{c["navy"]}"/>'
            +badge(w*.16,h*.06,w*.68)
            +text('WELCOME',w*.5,h*.43,w*.13,w*.84)
            +text('BIENVENIDOS',w*.5,h*.51,w*.09,w*.84)
            +wave(w,h)+f'</g><path d="{shape}" fill="none" stroke="{c["gold"]}" stroke-width="{w*.018}"/>')
emit('tailgate-stage-pennant-review','Stage pennant · provisional point',d['stagePennants']['widthIn'],d['stagePennants']['labelledHeightIn'],pennant,'7 × labelled 20 ft envelope. Point is a review shape only; tip inclusion/cut line requires vendor confirmation.',2)
emit('tailgate-stage-front-review','Tailgate stage lower front',d['stageFront']['widthIn'],d['stageFront']['heightIn'],lambda w,h:wide(w,h,'TAILGATE','PORTÓN'),'32 × 5 ft lower front; no artist imagery or performance timing added.')
height=d['stageBadge']['heightIn']
emit('tailgate-stage-badge-review','Stage badge · unchanged master',height*vb[2]/vb[3],height,lambda w,h:badge(0,0,w),'7 ft high with proportional width. Rectangular page is not a die line.')

def wall(w,h):
    s=h*.56
    return (badge((w-s)/2,h*.12,s)+wave(w,h)
            +text('WELCOME',w/2,h*.74,h*.045,w*.5)
            +text('BIENVENIDOS',w/2,h*.80,h*.028,w*.5))
emit('tailgate-photo-wall-study','Entry photo wall · structural-area study',d['photoWall']['structureWidthIn'],d['photoWall']['structureHeightIn'],wall,'20 × 12 ft overall-area study only; printed face/opening and finish are not confirmed.')

def nested(slug,x,y,width):
    root=etree.fromstring(docs[slug].encode())
    vals=[float(v) for v in root.get('viewBox').split()]
    root.set('x',str(x)); root.set('y',str(y)); root.set('width',str(width)); root.set('height',str(width*vals[3]/vals[2]))
    # Namespace ids so four identical strips cannot collide when composed.
    prefix=f'p{int(x)}{int(y)}'
    raw=etree.tostring(root).decode()
    import re
    raw=re.sub(r'id="([^"]+)"',lambda m:f'id="{prefix}-{m.group(1)}"',raw)
    raw=re.sub(r'url\(#([^)]*)\)',lambda m:f'url(#{prefix}-{m.group(1)})',raw)
    return raw

def stage(w,h):
    # Labelled pieces at one common scale; unmeasured gaps and screen are schematic.
    unit=w/60/12
    x0,y0=w*.04,h*.42
    outp=text('TAILGATE / PORTÓN',w/2,h*.07,h*.035,w*.82)
    outp+=text('REVIEW ELEVATION · NOT AN INSTALLATION PLAN',w/2,h*.13,h*.018,w*.85,c['gold'])
    stripw=20*unit; pennw=84*unit; gap=12*unit
    left=x0+stripw+gap
    for xx in (x0,left+pennw+gap,w-x0-stripw,w-left-pennw-gap-stripw):
        outp+=nested('tailgate-stage-strip-review',xx,y0,stripw)
    outp+=nested('tailgate-stage-pennant-review',left,y0,pennw)
    outp+=nested('tailgate-stage-pennant-review',w-left-pennw,y0,pennw)
    frontw=384*unit
    outp+=nested('tailgate-stage-front-review',(w-frontw)/2,y0+180*unit,frontw)
    badgewidth=height*vb[2]/vb[3]*unit
    outp+=nested('tailgate-stage-badge-review',(w-badgewidth)/2,y0-90*unit,badgewidth)
    outp+=text('SCREEN POSITION / GAPS UNMEASURED',w/2,y0+105*unit,h*.016,w*.40,c['gold'])
    return outp
emit('tailgate-stage-elevation-review','Tailgate stage · coordinated elevation',48,30,stage,'Diagram sheet, 48 × 30 in. Pieces share scale; screen, gaps and structure unmeasured. Not a vendor layout.')
(out/'manifest.json').write_text(json.dumps(manifest,indent=2))
print(f'Created {len(manifest)} review pieces; SVG + PDF + viewing PNG each.')