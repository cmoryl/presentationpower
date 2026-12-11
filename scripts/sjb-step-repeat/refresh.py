"""Refresh existing four grounds with the unchanged official share.com vector."""
import json
import subprocess
import sys
import requests
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET
from PIL import Image
import os
from pattern import VARIANTS
placements = VARIANTS[os.environ.get("SJB_PATTERN", "current")]

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1])
LOGO = Path(sys.argv[2])
NS = 'http://www.w3.org/2000/svg'
XLINK = 'http://www.w3.org/1999/xlink'
ET.register_namespace('', NS)
ET.register_namespace('xlink', XLINK)
SOURCE = 'https://share.com/assets/share-header-logo-D_aYexg4.svg'

OUT.mkdir(parents=True, exist_ok=True)
for key, old in [('white', 'sjb-step-repeat-8x8ft-v3'), ('sky', 'sjb-step-repeat-8x8ft-sky'),
                 ('yellow', 'sjb-step-repeat-8x8ft-yellow'), ('navy', 'sjb-step-repeat-8x8ft-navy')]:
    pointer = json.loads((ROOT / 'src/assets/sjb-step-repeat' / (old + '.svg.asset.json')).read_text())
    response = requests.get('http://localhost:8080' + pointer['url'], timeout=60)
    response.raise_for_status()
    root = ET.fromstring(response.content)
    defs = root.find(f'{{{NS}}}defs')
    assert defs is not None
    previous = next(symbol for symbol in defs if symbol.get('id') == 'share')
    defs.remove(previous)
    official = ET.parse(LOGO).getroot()
    symbol = ET.SubElement(defs, f'{{{NS}}}symbol', {'id': 'share', 'viewBox': official.get('viewBox')})
    symbol.extend(list(official))
    # Dec 11 2026: approved light-ground version = navy letters, official pink dot, no box.
    light = ET.SubElement(defs, f'{{{NS}}}symbol', {'id': 'share-light', 'viewBox': official.get('viewBox')})
    for child in ET.parse(LOGO).getroot():
        if child.get('fill', '').upper() == '#FBF8F3':
            child.set('fill', '#0D0E21')
        light.append(child)
    uses = [u for u in root.findall(f'.//{{{NS}}}use') if (u.get('href') or u.get(f'{{{XLINK}}}href')).lstrip('#') in ('share','tp','bowl','cdm')]
    assert len(uses) == 48, len(uses)
    sizes = {}
    for use in uses:
        logo = (use.get('href') or use.get(f'{{{XLINK}}}href')).lstrip('#')
        sizes[logo] = float(use.get('width')), float(use.get('height'))
    sizes['share'] = (1050, 1050 * 32 / 234)
    parent = next(g for g in root.findall(f'{{{NS}}}g') if len(g.findall(f'{{{NS}}}use')) == 48)
    for use in uses:
        parent.remove(use)
    for logo, cx, cy in placements():
        w, h = sizes[logo]
        ref = 'share-light' if logo == 'share' and key in os.environ.get('SJB_NAVY_SHARE_KEYS', 'white').split(',') else logo
        ET.SubElement(parent, f'{{{NS}}}use', {'href': '#' + ref, f'{{{XLINK}}}href': '#' + ref,
            'x': str(cx - w / 2), 'y': str(cy - h / 2), 'width': str(w), 'height': str(h)})
    ET.SubElement(root, f'{{{NS}}}metadata').text = 'December 11, 2026: ' + os.environ.get('SJB_PATTERN', 'current') + ' pattern, 2.5 in minimum logo clear space; share.com logo from ' + SOURCE + ' (white ground: navy letters, pink dot; other grounds: official white letters, pink dot; no box; team-approved Dec 11); In progress / Not for release.'
    stem = f'sjb-step-repeat-8x8ft-{key}-' + os.environ.get('SJB_VERSION', 'v4')
    svg = OUT / (stem + '.svg')
    ET.ElementTree(root).write(svg, encoding='utf-8', xml_declaration=True)
    subprocess.run(['rsvg-convert', '-f', 'pdf', str(svg), '-o', str(OUT / (stem + '.pdf'))], check=True)
    png = OUT / (stem + '.png')
    subprocess.run(['rsvg-convert', '-w', '4800', str(svg), '-o', str(png)], check=True)
    Image.open(png).convert('RGB').save(OUT / (stem + '-preview.jpg'), quality=90)
    Image.open(png).convert('RGB').resize((800, 800)).save(OUT / (key + '-review.jpg'), quality=90)
    with zipfile.ZipFile(OUT / (stem + '.zip'), 'w', zipfile.ZIP_DEFLATED) as archive:
        for ext in ['.svg', '.pdf', '-preview.jpg']:
            archive.write(OUT / (stem + ext), stem + ext)
        archive.writestr('README.txt', 'In progress / Not for release. 96 x 96 inches; bleed/finishing unconfirmed. share.com logo from ' + SOURCE + '; white ground uses navy letters, other grounds the official white letters, all with the pink dot and no box (team-approved Dec 11, 2026). Existing original files preserved.')
    print(key, '48 placements, official logo, SVG/PDF/JPG/ZIP generated')