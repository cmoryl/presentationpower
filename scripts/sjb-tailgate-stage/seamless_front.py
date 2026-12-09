"""Versioned single-strip reviews. Issued artwork is retained, never overwritten.
Uses original vector lettering/chevrons and supplied shield; no AI generation.
"""
import io, json, shutil, sys
from pathlib import Path
from PIL import Image, ImageOps
from pypdf import PdfReader, PdfWriter, Transformation
from pypdf.generic import NumberObject, NameObject
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from svglib.svglib import svg2rlg
from reportlab.graphics import renderPDF
import pypdfium2 as pdfium

ROOT=Path(sys.argv[1]); OUT=ROOT/'output'; OUT.mkdir(exist_ok=True)
W,H=2764.8,432  # UserUnit 10: 384 x 60 inches

def base(ink):
 b=io.BytesIO(); c=canvas.Canvas(b,pagesize=(W,H)); c.setFillColorCMYK(*ink); c.rect(0,0,W,H,fill=1,stroke=0); return b,c

def finish(b,c):
 c.save(); b.seek(0); page=PdfReader(b).pages[0]; page[NameObject("/UserUnit")]=NumberObject(10); return page

def logo(c,x,height):
 d=svg2rlg(str(ROOT/'source/badge.svg')); scale=height/d.height
 c.saveState();c.translate(x,height*0+((H-height)/2));c.scale(scale,scale);renderPDF.draw(d,c,0,0);c.restoreState()

def write(page,look):
 name=f'sjb-tailgate-front-{look}-continuous-none-384x60in'
 writer=PdfWriter();writer.add_page(page);writer.write(OUT/(name+'.pdf'))
 doc=pdfium.PdfDocument(str(OUT/(name+'.pdf')));im=doc[0].render(scale=45*10/72).to_pil().convert('RGB');im.save(OUT/(name+'-detail.png'))
 im.thumbnail((2400,2400));im.save(OUT/(name+'-preview.png'))

# A: continuous source sky ground, same vector white lettering, two supplied dark-ground shields.
b,c=base((.71484375,.16015625,0,0)); c.setFillColorCMYK(.01171875,.1328125,1,0)
c.rect(0,0,W,9,fill=1,stroke=0);c.rect(0,H-9,W,9,fill=1,stroke=0)
logo(c,65,330);logo(c,W-65-330*1.04,330)
a=finish(b,c)
source=PdfReader(ROOT/'source/a.pdf').pages[0]
# Crop only the white source wordmark inside the left blue panel, uniformly enlarge.
x0,y0,x1,y1=75*7.2,21*7.2,126*7.2,40*7.2
source.mediabox.lower_left=(x0,y0);source.mediabox.upper_right=(x1,y1)
scale=2.55;dx=(W-(x1-x0)*scale)/2-x0*scale;dy=(H-(y1-y0)*scale)/2-y0*scale
a.merge_transformed_page(source,Transformation().scale(scale).translate(dx,dy));write(a,'a')
# B: a full-height continuous pebbled field, no inset rectangles or white centre tile.
b,c=base((.83203125,.76953125,.55859375,.74609375))
texture=Image.open(ROOT/'texture.png').convert('RGB')
# Exact accepted texture is cropped uniformly, not stretched or invented.
left=ImageOps.fit(texture,(texture.width, int(texture.width/(W/2/H))),method=Image.Resampling.LANCZOS)
c.drawImage(ImageReader(left),0,0,W/2,H)
c.drawImage(ImageReader(ImageOps.mirror(left)),W/2,0,W/2,H)
# Flat end chevrons and stars, no isolated panel backgrounds.
import math
for mirror in [False,True]:
 c.saveState()
 if mirror: c.translate(W,0);c.scale(-1,1)
 c.setFillColorCMYK(.83203125,.76953125,.55859375,.74609375)
 path=c.beginPath()
 for i in range(10):
  angle=math.pi/2+i*math.pi/5; radius=66 if i%2==0 else 28
  x=115+math.cos(angle)*radius;y=H/2+math.sin(angle)*radius
  (path.moveTo if i==0 else path.lineTo)(x,y)
 path.close();c.drawPath(path,fill=1,stroke=0)
 c.setStrokeColorCMYK(.71484375,.16015625,0,0);c.setLineWidth(15)
 for x in [225,270]:
  path=c.beginPath();path.moveTo(x,55);path.lineTo(x+52,H/2);path.lineTo(x,H-55);c.drawPath(path,stroke=1,fill=0)
 c.restoreState()
logo(c,(W-370*1.04)/2,370)
bp=finish(b,c)
write(bp,'b')
# C already uses one continuous native vector strip; keep it byte-identical.
cp=PdfReader(ROOT/'source/c.pdf').pages[0];write(cp,'c')
(OUT/'manifest.json').write_text(json.dumps({'widthIn':384,'heightIn':60,'pieces':1,'status':'Review adaptation · Not approved for print','renderPpi':45,'source':'Existing supplied vector artwork and accepted B texture; no new AI renders','limits':'B has raster decorative texture; 45 PPI renders do not create native detail. Vendor bleed, finishing and approval remain unresolved.'},indent=2))
