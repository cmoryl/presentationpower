"""Append a registry-exported sponsor page without changing prior agency pages or links.

Usage: python3 scripts/sjb-master-pdf-sponsor-appendix.py existing.pdf sponsor.json output.pdf
"""
import io
import json
import sys
import urllib.request

from PIL import Image
from pypdf import PdfReader, PdfWriter
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfgen import canvas

ORIGIN = 'https://transperfectelement.lovable.app'
source, sponsor_path, output = sys.argv[1:]
sponsor = json.load(open(sponsor_path))
preview = next(file for file in sponsor['files'] if file['file'].endswith('.png'))
request = urllib.request.Request(ORIGIN + preview['url'], headers={'User-Agent': 'Mozilla/5.0'})
image = Image.open(io.BytesIO(urllib.request.urlopen(request, timeout=60).read())).convert('RGBA')
page = io.BytesIO()
c = canvas.Canvas(page, pagesize=(612, 792))
c.setFillColorRGB(0.012, 0, 0.173)
c.setFont('Helvetica', 10)
c.drawString(48, 744, 'SPONSORS')
c.setFont('Helvetica-Bold', 24)
c.drawString(48, 708, sponsor['name'] + ' · Logo downloads')
c.setFillColorRGB(0.95, 0.95, 0.95)
c.rect(48, 420, 516, 250, fill=1, stroke=0)
ratio = min(468 / image.width, 202 / image.height)
w, h = image.width * ratio, image.height * ratio
c.drawImage(ImageReader(image), 48 + (516 - w) / 2, 420 + (250 - h) / 2, w, h, mask='auto')
c.setFillColorRGB(0.25, 0.25, 0.25)
c.setFont('Helvetica', 10)
y = 397
for line in simpleSplit(sponsor['note'], 'Helvetica', 10, 516):
    c.drawString(48, y, line)
    y -= 14
y -= 18
links = [{'label': file['label'], 'url': file['url']} for file in sponsor['files']]
if sponsor.get('package'):
    links.append({'label': 'Download all ' + sponsor['name'] + ' logos · ZIP', 'url': sponsor['package']['url']})
links.append({'label': 'Online sponsor previews and downloads', 'url': '/share/san-juan-bowl/sponsors#' + sponsor['id']})
for link in links:
    c.setFillColorRGB(0, 0.247, 0.78)
    c.setFont('Helvetica', 11)
    c.drawString(48, y, link['label'])
    c.linkURL(ORIGIN + link['url'], (48, y - 3, 564, y + 12))
    y -= 23
writer = PdfWriter()
writer.append(PdfReader(source))
c.setFillColorRGB(0.4, 0.4, 0.4)
c.setFont('Helvetica', 8)
c.drawString(48, 24, 'San Juan Bowl · Master designer downloads · TransPerfect')
c.drawRightString(564, 24, str(len(writer.pages) + 1))
c.save()
writer.append(PdfReader(page))
writer.add_outline_item(sponsor['name'] + ' · Sponsor logos', len(writer.pages) - 1)
writer.add_metadata({'/Title': 'San Juan Bowl · Master designer downloads', '/Author': 'TransPerfect'})
writer.write(output)
print('Saved', len(writer.pages), 'pages; appended', len(links), 'sponsor links')