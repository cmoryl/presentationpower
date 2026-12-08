"""Extract only Canva frame vector groups and adapt edges without stretching corner details.

Usage: python scripts/sjb-recreated-frames.py <Canva-pptx> <output-directory>
"""
import json
import pathlib
import subprocess
import sys
from pptx import Presentation
from lxml import etree

source, out = map(pathlib.Path, sys.argv[1:3])
out.mkdir(parents=True, exist_ok=True)
deck = Presentation(source)
ns = {'a': 'http://schemas.openxmlformats.org/drawingml/2006/main'}
sw, sh = 1291, 918
pieces = []
for index in [1, 2, 3, 4]:
    group = deck.slides[0].shapes[index]
    transform = group._element.find('p:grpSpPr/a:xfrm', {'p': 'http://schemas.openxmlformats.org/presentationml/2006/main', **ns})
    extent = transform.find('a:chExt', ns)
    for shape in group.shapes:
        paths = shape._element.find('.//a:pathLst', ns)
        if paths is None:
            continue
        colour = shape._element.find('.//a:solidFill/a:srgbClr', ns).get('val')
        for path in paths:
            commands = []
            for command in path:
                tag = etree.QName(command).localname
                if tag == 'close':
                    commands.append(['Z'])
                elif tag in ['moveTo', 'lnTo']:
                    point = command[0]
                    commands.append(['M' if tag == 'moveTo' else 'L', float(point.get('x'))/float(extent.get('cx'))*sw, float(point.get('y'))/float(extent.get('cy'))*sh])
                else:
                    raise ValueError(f'Unsupported source vector command: {tag}')
            pieces.append({'group': index, 'colour': colour, 'commands': commands})

sizes = [('native',1291,918),('square',1080,1080),('portrait',1080,1350),('tall',1080,1440),('story',1080,1920),('landscape',1920,1080),('link',1200,628)]
manifest=[]
for style in ['full', 'minimal']:
    for name,w,h in sizes:
        scale=min(w/sw,h/sh)
        # Source edge offsets stay proportional; the empty centre absorbs ratio changes.
        def axis(value, original, target):
            return value*scale if value <= original/2 else target-(original-value)*scale
        vectors=[]
        for piece in pieces:
            if style=='minimal' and piece['group']>2:
                continue
            # Gold includes both keyline and its issued diagonal accents; keep unchanged.
            subpaths=[]
            for command in piece['commands']:
                if command[0]=='M':
                    subpaths.append([])
                subpaths[-1].append(command)
            mapped=[]
            for subpath in subpaths:
                xs=[c[1] for c in subpath if len(c)>1]
                centred=max(xs)-min(xs)<sw*.25 and min(xs)>sw*.3 and max(xs)<sw*.7
                for c in subpath:
                    if len(c)==1:
                        mapped.append(c[0])
                    else:
                        x=w/2+(c[1]-sw/2)*scale if centred else axis(c[1],sw,w)
                        mapped.append(f'{c[0]} {x:.5f} {axis(c[2],sh,h):.5f}')
            d=' '.join(mapped)
            vectors.append(f'<path id="source-group-{piece["group"]}" fill="#{piece["colour"]}" fill-rule="evenodd" d="{d}"/>')
        file=f'recreated-frame-{style}-{w}x{h}'
        svg=out/f'{file}.svg'
        svg.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><title>Canva frame-only extract - {style}</title>{"".join(vectors)}</svg>')
        for suffix,width in [('',w),('-2x',w*2)]:
            subprocess.run(['rsvg-convert','-w',str(width),'-o',str(out/f'{file}{suffix}.png'),str(svg)],check=True)
        manifest.append({'id':f'recreated-{style}-{name}','style':style,'width':w,'height':h,'file':file,'sourceDesignId':'DAHdKF6WVyg','sourcePage':1,'sourceGroups':[1,2,3,4] if style=='full' else [1,2]})
(out/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')