"""Team-specific variants of the Option B checkerboard: every other Bowl shield swaps for the supplied team logo (unchanged, unflipped)."""
import re, subprocess, sys, zipfile
from pathlib import Path
from PIL import Image
SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2])
TEAMS = {'south-alabama': 'usa.svg', 'fresno-state': 'fs.svg'}
def team_symbol(team, path):
    s = Path(path).read_text()
    s = re.sub(r'<\?xml[^>]*>|<!--.*?-->', '', s, flags=re.S)
    p = 'tm-' + team + '-'
    s = re.sub(r'\.st(\d+)', lambda m: '.' + p + 'st' + m.group(1), s)
    s = re.sub(r'class="st(\d+)"', lambda m: f'class="{p}st{m.group(1)}"', s)
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    inner = re.sub(r'^\s*<svg[^>]*>|</svg>\s*$', '', s.strip(), flags=re.S)
    return f'<symbol id="team" viewBox="{vb}">{inner}</symbol>', [float(v) for v in vb.split()]
for colour in ['white', 'sky', 'yellow', 'navy']:
    base = (SRC / f'{colour}.svg').read_text()
    for team, f in TEAMS.items():
        sym, (_, _, vw, vh) = team_symbol(team, SRC / f)
        svg = base.replace('</defs>', sym + '</defs>', 1) if '</defs>' in base else base
        rows = {}
        def swap(m):
            x, y = float(m.group(1)), float(m.group(2))
            r = rows.setdefault(y, []); i = len(r); r.append(x)
            if (round(y / 1600) + i) % 2 == 0: return m.group(0)
            cx, cy, box = x + 475, y + 475, 1050
            w, h = (box, box * vh / vw) if vw >= vh else (box * vw / vh, box)
            return f'<use href="#team" xlink:href="#team" x="{cx-w/2:.0f}" y="{cy-h/2:.0f}" width="{w:.0f}" height="{h:.0f}"/>'
        svg = re.sub(r'<use href="#bowl" xlink:href="#bowl" x="([\d.]+)" y="([\d.]+)" width="950" height="950"/>', swap, svg)
        assert svg.count("<use href=\"#team\"") == 9, svg.count('href="#team"')
        stem = f'sjb-step-repeat-8x8ft-{colour}-grid-b-{team}'
        (OUT / (stem + '.svg')).write_text(svg)
        subprocess.run(['rsvg-convert', '-f', 'pdf', str(OUT / (stem + '.svg')), '-o', str(OUT / (stem + '.pdf'))], check=True)
        subprocess.run(['rsvg-convert', '-w', '2400', str(OUT / (stem + '.svg')), '-o', '/tmp/_t.png'], check=True)
        Image.open('/tmp/_t.png').convert('RGB').save(OUT / (stem + '-preview.jpg'), quality=88)
        with zipfile.ZipFile(OUT / (stem + '.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
            for ext in ['.svg', '.pdf', '-preview.jpg']: z.write(OUT / (stem + ext), stem + ext)
            z.writestr('README.txt', 'In progress / Not for release. 96 x 96 in. Option B checkerboard with the supplied team logo (unchanged, not flipped) replacing every other Bowl shield. Team logo use still needs school approval.')
        print(stem)
