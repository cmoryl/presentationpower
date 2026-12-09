import os
from pathlib import Path
from PIL import Image, ImageDraw
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from pypdf import PdfReader,PdfWriter,Transformation
import pypdfium2 as pdfium
import json,shutil,hashlib,importlib.util
ROOT=Path(os.environ.get('SJB_REVIEW_WORKDIR', '/tmp/sjb-look-b-match')); OUT=ROOT/'review'; OUT.mkdir(exist_ok=True)
A=Path(os.environ.get('SJB_SOURCE_PDFS', '/tmp/tg-rev2/SJB-Tailgate-Stage-Live-Layouts/pdf'))
spec=importlib.util.spec_from_file_location('metadata',str(Path(__file__).resolve().parents[2] / 'sjb-strip-ai-metadata.py')); mod=importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
rows=[]
def preview(pdf,path):
 doc=pdfium.PdfDocument(str(pdf)); pg=doc[0]; w,h=pg.get_size(); im=pg.render(scale=2000/max(w,h)).to_pil().convert('RGB'); im.save(path); path.write_bytes(mod.png(path.read_bytes())); return im
for kind in ['strip-outer-left','strip-outer-right','strip-inner-left','strip-inner-right','badge','front']:
 name='sjb-tailgate-'+kind+'-b-reference-en-'+('20x240in' if 'strip' in kind else '86x84in' if kind=='badge' else '384x60in')
 pdf=OUT/(name+'.pdf'); shutil.copyfile(A/('tailgate-stage-'+kind+'.pdf'),pdf); im=preview(pdf,OUT/(name+'.png'))
 w,h=(20,240) if 'strip' in kind else (86.33,84) if kind=='badge' else (384,60)
 rows.append(dict(id=kind,title=kind.replace('-',' ').title(),pdf=pdf.name,image=name+'.png',widthIn=w,heightIn=h,pixels=list(im.size),kind='Unchanged designer vector',note='Original A source reused unchanged; front remains the designer original, not the reference-matched navy five-panel redesign.' if kind=='front' else 'Original designer vector retained unchanged; no generated logo or lettering.'))
for side in ['left','right']:
 im=Image.open(ROOT/('pennant-'+side+'.png')).convert('RGB')
 # Remove only exterior white margins; never stretch the design.
 mask=im.point(lambda p:255 if p<230 else 0).convert('L'); bbox=mask.getbbox(); im=im.crop(bbox)
 # Reserve upper navy field by retaining lower decorative region only.
 motif=im.crop((0,int(im.height*.38),im.width,im.height))
 ground=Image.new('RGB',(2400,6857),im.getpixel((im.width//2,int(im.height*.15))))
 motif.thumbnail((2400,5000)); ground.paste(motif,((2400-motif.width)//2,6857-motif.height))
 # Clip the ground to the pennant point, with white exterior (no fake alpha print claim).
 mask=Image.new('L',ground.size,0); ImageDraw.Draw(mask).polygon([(0,0),(2399,0),(2399,5700),(1200,6856),(0,5700)],fill=255)
 final=Image.new('RGB',ground.size,'white'); final.paste(ground,mask=mask)
 name=f'sjb-tailgate-pennant-{side}-b-reference-en-84x240in'; raw=ROOT/'assembly'/(name+'-ground.png'); final.save(raw)
 pdf=OUT/(name+'.pdf'); c=canvas.Canvas(str(pdf),pagesize=(604.8,1728)); c.drawImage(ImageReader(final),0,0,604.8,1728); c.save()
 writer=PdfWriter(); page=PdfReader(pdf).pages[0]; badge=PdfReader(A/'tailgate-stage-badge.pdf').pages[0]
 # Vector original badge: 65in width, centrally above decorative ground.
 scale=(65*7.2)/float(badge.mediabox.width); page.merge_transformed_page(badge,Transformation().scale(scale).translate((604.8-65*7.2)/2,1728-65*7.2*.98-90))
 from pypdf.generic import NumberObject,NameObject
 page[NameObject('/UserUnit')]=NumberObject(10); writer.add_page(page); writer.write(pdf)
 im=preview(pdf,OUT/(name+'.png'))
 rows.append(dict(id='pennant-'+side,title='Pennant · '+side,pdf=pdf.name,image=name+'.png',widthIn=84,heightIn=240,pixels=[2400,6857],kind='Raster ground + original vector badge',note='New reference-inspired decorative raster, proportionally placed with extended navy ground; original badge remains vector. Ground effective detail is limited by the generated source; not a press master.'))
# Supporting drafts: no generated badges accepted. Crop offending header hardware and tiny rear logos.
for name in ['header-central','header-side']:
 im=Image.open(ROOT/(name+'.png')).convert('RGB')
 if name=='header-central': im=im.crop((0,0,im.width,int(im.height*.80)))
 if name=='rear-panels':
  # Tiny invented logo fragments at lower outer edges: remove by excluding bottom 12%.
  im=im.crop((0,0,im.width,int(im.height*.88)))
 out=OUT/('sjb-tailgate-'+name+'-b-ground-none-unsized.png'); im.save(out); out.write_bytes(mod.png(out.read_bytes()))
 rows.append(dict(id=name,title=name.replace('-',' ').title()+' · Decorative study',image=out.name,pixels=list(im.size),kind='Unsized decorative draft',note='No finished print size supplied. Generated sun/wave details are studies, not original logo artwork; typography and logos omitted. Not a press master.'))
# Schematic assembled from actual review pieces; not generated installation photo.
plate=Image.new('RGB',(2400,1500),'white')
by={r['id']:r for r in rows}
placements={'strip-outer-left':(50,300,55,660),'strip-inner-left':(590,300,55,660),'strip-inner-right':(1755,300,55,660),'strip-outer-right':(2295,300,55,660),'pennant-left':(150,300,280,800),'pennant-right':(1970,300,280,800),'front':(645,1130,1110,174)}
for key,(x,y,w,h) in placements.items():
 im=Image.open(OUT/by[key]['image']); im.thumbnail((w,h)); plate.paste(im,(x+(w-im.width)//2,y))
for key,(x,y,w,h) in {'header-central':(645,300,1110,160),'header-side':(100,170,400,100)}.items():
 im=Image.open(OUT/by[key]['image']); im.thumbnail((w,h)); plate.paste(im,(x+(w-im.width)//2,y))
im=Image.open(OUT/by['badge']['image']); im.thumbnail((360,350)); plate.paste(im,(1020,0))
plate.save(OUT/'sjb-tailgate-stage-b-reference-review-none-schematic.png')
combined=PdfWriter()
for row in rows:
 if 'pdf' in row: combined.add_page(PdfReader(OUT/row['pdf']).pages[0])
combined.write(OUT/'sjb-tailgate-stage-b-reference-review-en-combined.pdf')
manifest={'status':'Test look, not approved','reference':'AI-rendered screenshot, 1920 × 1085; no layered source','pieces':rows,'limits':'Original PDFs are vectors. New decorative grounds remain raster-limited. Full front/header/rear reference match and vendor dimensions remain pending.'}
(OUT/'manifest.json').write_text(json.dumps(manifest,indent=2))
(OUT/'README.txt').write_text('LOOK B REFERENCE REVIEW — NOT APPROVED FOR PRINT\nNew pennant decorative grounds with unchanged vector badges. Four strips, badge and front reused from original A; front is not yet the reference navy five-panel design. Header/rear/front grounds are unsized studies; generated decorative sun/waves are not original logos. No generated inner-strip shield is published. Raster dimensions are native/detail-limited; DPI metadata does not create detail. Vendor finished dimensions, bleed, substrate and effective PPI remain unconfirmed. A, B and C original files are unchanged.\n')
for f in OUT.glob('*.png'): f.write_bytes(mod.png(f.read_bytes()))
print(json.dumps(manifest,indent=2))
