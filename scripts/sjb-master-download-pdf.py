"""Master designer download PDF built from the curated public designer-file projection (/tmp/mpdf/files.json)."""
import json, io, sys, urllib.request, subprocess
from PIL import Image
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader, simpleSplit
ORIGIN = 'https://transperfectelement.lovable.app'; LOCAL = 'http://localhost:8080'
NAVY = (0x03/255, 0, 0x2C/255); BLUE = (0, 0x3F/255, 0xC7/255); GRAY = (0.4, 0.4, 0.4); RED = (0.9, 0.24, 0.18)
fp = lambda q: subprocess.check_output(['fc-match', '-f', '%{file}', q], text=True).strip()
pdfmetrics.registerFont(TTFont('F', fp('DejaVu Sans'))); pdfmetrics.registerFont(TTFont('FB', fp('DejaVu Sans:bold')))
files = json.load(open('/tmp/mpdf/files.json')); out = sys.argv[1]
NATIVE = len(sys.argv) > 2 and sys.argv[2] == '--native'
if NATIVE:  # agency list: only Illustrator / Photoshop live sources
    import re as _re
    nat = lambda l: _re.search(r'\.(ai|psd|eps)(\?|$)', l['url'].lower()) or 'illustrator' in l['label'].lower() or 'psd' in l['label'].lower()
    files = [dict(f, files=[l for l in f['files'] if nat(l)]) for f in files]; files = [f for f in files if f['files']]
TITLE = 'Illustrator & Photoshop live files' if NATIVE else 'Master designer downloads'
W, H = letter; M = 48
def img(url):
    for base in (LOCAL, ORIGIN):
        try:
            req = urllib.request.Request(base + url, headers={'User-Agent': 'Mozilla/5.0'})
            data = urllib.request.urlopen(req, timeout=60).read()
            if url.endswith('.svg'): data = subprocess.run(['rsvg-convert', '-w', '1400'], input=data, capture_output=True, check=True).stdout
            src = Image.open(io.BytesIO(data)).convert('RGBA'); im = Image.new('RGB', src.size, (242, 242, 242)); im.paste(src, mask=src); im.thumbnail((1400, 1400)); return im
        except Exception as e: print('no image', base, url, e)
    return None
c = canvas.Canvas(out, pagesize=letter); c.setTitle('San Juan Bowl · ' + TITLE); c.setAuthor('TransPerfect')
def footer(n):
    c.setFont('F', 7.5); c.setFillColorRGB(*GRAY); c.drawString(M, 24, 'San Juan Bowl · ' + TITLE + ' · TransPerfect'); c.drawRightString(W - M, 24, str(n))
# cover
c.setFillColorRGB(*NAVY); c.rect(0, 0, W, H, fill=1, stroke=0)
c.setFillColorRGB(1, 1, 1); c.setFont('FB', 30); c.drawString(M, H - 200, 'SAN JUAN BOWL'); c.setFont('FB', 20); c.drawString(M, H - 232, TITLE)
c.setFont('F', 11); y = H - 270
for line in ['Visual examples and live source files for outside designers.', f'{len(files)} file sets · {sum(len(f["files"]) for f in files)} downloads · every link opens the hosted file.', ('No Photoshop (PSD) masters are public; Illustrator files and Illustrator-ready PDFs only.' if NATIVE else 'No Canva access? Import a PPTX into Canva to make an editable copy.'), 'Illustrator packages contain editable SVG vector editions, not native AI masters.', 'Credentials and contract-restricted artist files are not included.', 'Items marked "Not for release" are review files, not approved print masters.']:
    c.drawString(M, y, line); y -= 18
c.setFont('F', 9); c.drawString(M, 60, f'Online version: {ORIGIN}/share/san-juan-bowl'); c.linkURL(f'{ORIGIN}/share/san-juan-bowl', (M, 55, M + 330, 70)); c.showPage()
# contents
areas = []
for f in files:
    if f['area'] not in areas: areas.append(f['area'])
c.setFillColorRGB(*NAVY); c.setFont('FB', 18); c.drawString(M, H - M - 10, 'Contents'); y = H - M - 44; page = 3; toc = []
for a in areas:
    c.setFont('FB', 11); c.setFillColorRGB(*BLUE); c.drawString(M, y, a); y -= 14
    for f in [f for f in files if f['area'] == a]:
        c.setFont('F', 9); c.setFillColorRGB(*NAVY); t = f['title'][:85]; c.drawString(M + 12, y, t); c.drawRightString(W - M, y, str(page)); c.linkRect('', f['id'], (M, y - 3, W - M, y + 10), relative=0); y -= 12; page += 1
    y -= 6
footer(2); c.showPage()
for n, f in enumerate([f for a in areas for f in files if f['area'] == a], start=3):
    c.bookmarkPage(f['id']); c.addOutlineEntry(f['title'], f['id'])
    c.setFont('F', 8); c.setFillColorRGB(*BLUE); c.drawString(M, H - M, f['area'].upper())
    c.setFillColorRGB(*NAVY); y = H - M - 20
    for line in simpleSplit(f['title'], 'FB', 16, W - 2 * M): c.setFont('FB', 16); c.drawString(M, y, line); y -= 20
    nfr = 'not for' in f['state'].lower() or 'progress' in f['state'].lower() or 'test' in f['state'].lower() or 'superseded' in f['state'].lower()
    c.setFont('FB' if nfr else 'F', 9); c.setFillColorRGB(*(RED if nfr else GRAY)); c.drawString(M, y, ('REVIEW · NOT FOR RELEASE — ' if nfr else '') + f['state'][:100]); y -= 14
    im = img(f['image']) if f.get('image') else None
    if im:
        bw, bh = W - 2 * M, 270; s = min(bw / im.width, bh / im.height); iw, ih = im.width * s, im.height * s
        c.setFillColorRGB(0.95, 0.95, 0.95); c.rect(M, y - bh, bw, bh, fill=1, stroke=0); c.drawImage(ImageReader(im), M + (bw - iw) / 2, y - bh + (bh - ih) / 2, iw, ih)
        if nfr:
            c.saveState(); c.setFillColorRGB(*RED); c.setFillAlpha(0.85); c.rect(M, y - 22, 150, 22, fill=1, stroke=0); c.setFillColorRGB(1, 1, 1); c.setFont('FB', 9); c.drawString(M + 8, y - 15, 'NOT FOR RELEASE'); c.restoreState()
        y -= bh + 14
    c.setFont('F', 8.5); c.setFillColorRGB(*GRAY)
    for line in simpleSplit(f['note'], 'F', 8.5, W - 2 * M)[:6]: c.drawString(M, y, line); y -= 11
    y -= 6; c.setFont('FB', 10); c.setFillColorRGB(*NAVY); c.drawString(M, y, f'Downloads ({len(f["files"])})'); y -= 14
    links = f['files']; cols = 2 if len(links) > 14 else 1; cw = (W - 2 * M) / cols; rows = -(-len(links) // cols)
    size = 8 if rows * 11 < y - 40 else max(5.5, (y - 40) / rows - 2.5); lh = size + 2.5
    for i, l in enumerate(links):
        x = M + (i // rows) * cw; ly = y - (i % rows) * lh; label = '↓ ' + l['label']
        while pdfmetrics.stringWidth(label, 'F', size) > cw - 8: label = label[:-2]
        c.setFont('F', size); c.setFillColorRGB(*BLUE); c.drawString(x, ly, label)
        url = l['url'] if l['url'].startswith('http') else ORIGIN + l['url']; c.linkURL(url, (x, ly - 2, x + cw - 8, ly + size), relative=0)
    footer(n); c.showPage()
c.save(); print('ok', out)
