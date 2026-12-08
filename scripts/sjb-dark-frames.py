"""Dark review counterparts of saved light SVG frames; geometry stays unchanged."""
import json
import pathlib
import re
import subprocess
import sys
from lxml import etree

out = pathlib.Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
master = pathlib.Path('src/lib/san-juan-bowl.ts').read_text()
palette = dict(re.findall(r'id: "(navy|white)"[\s\S]*?hex: "(#[A-Fa-f0-9]+)"', master))
if set(palette) != {'navy', 'white'}:
    raise ValueError('Missing master frame colours')
frames = json.loads(pathlib.Path('src/lib/sjb-recreated-frames.json').read_text())
manifest, uploads = [], []
for frame in frames:
    source = out / f'{frame["file"]}-source.svg'
    subprocess.run(['lovable-assets', 'get', '--file', f'src/assets/sjb-social-frames/{frame["file"]}.svg.asset.json', '--output', str(source), '--overwrite'], check=True, stdout=subprocess.DEVNULL)
    root = etree.parse(str(source))
    for path in root.findall('.//{http://www.w3.org/2000/svg}path'):
        if path.get('id') == 'source-group-1':
            path.set('fill', palette['navy'])
        elif path.get('id') == 'source-group-4':
            path.set('fill', palette['white'])
    file = frame['file'].replace('recreated-frame-', 'recreated-frame-dark-')
    svg = out / f'{file}.svg'
    root.write(str(svg), encoding='utf-8')
    for suffix, width in [('', frame['width']), ('-2x', frame['width'] * 2)]:
        subprocess.run(['rsvg-convert', '-w', str(width), '-o', str(out / f'{file}{suffix}.png'), str(svg)], check=True)
    manifest.append({**frame, 'id': frame['id'].replace('recreated-', 'recreated-dark-'), 'file': file, 'tone': 'dark'})
    for ext in ['.svg', '.png', '-2x.png']:
        uploads.append({'file': str(out / f'{file}{ext}'), 'pointer': f'src/assets/sjb-social-frames/{file}{ext}.asset.json'})
(out / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
(out / 'uploads.json').write_text(json.dumps(uploads))