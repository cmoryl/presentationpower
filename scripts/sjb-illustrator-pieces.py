"""Exact drawing extraction; no tracing, recolouring or native layer-tree claims."""
from pathlib import Path
from lxml import etree as E
from PIL import Image,ImageDraw
import subprocess,copy,json,zipfile,hashlib,importlib.util
import argparse
parser=argparse.ArgumentParser(description='Extract exact vectors from supplied PDF-compatible Bowl Illustrator originals.')
parser.add_argument('source_dir', type=Path); parser.add_argument('social_dir', type=Path); parser.add_argument('output_dir', type=Path); args=parser.parse_args()
source=args.source_dir; out=args.output_dir;out.mkdir(parents=True,exist_ok=True);rows=[];uploads=[]
spec=importlib.util.spec_from_file_location('scrub','scripts/sjb-strip-ai-metadata.py');scrub=importlib.util.module_from_spec(spec);spec.loader.exec_module(scrub)
def save(root,slug,label,source,note):
 slug=slug+'-v2';p=out/(slug+'.svg');b=scrub.svg(E.tostring(root,xml_declaration=True,encoding='UTF-8'));p.write_bytes(b)
 preview=out/(slug+'.png');subprocess.run(['rsvg-convert','--keep-aspect-ratio','-w','1000','-h','700',str(p),'-o',str(preview)],check=True)
 rows.append(dict(id=slug,label=label,source=source,note=note,svg=p.name,preview=preview.name,sha256=hashlib.sha256(b).hexdigest()))
 for f in [p,preview]:uploads.append({'file':str(f),'pointer':'src/assets/sjb-illustrator-pieces/'+f.name+'.asset.json'})
for name,count in [('flags',3),('tailgate',1),('lanyards',1),('lettering',1)]:
 for page in range(1,count+1):
  svg=source/f'{name}-{page}.svg';subprocess.run(['pdftocairo','-svg','-f',str(page),'-l',str(page),str(source/(name+'.ai')),str(svg)],check=True);root=E.parse(svg).getroot();save(root,f'{name}-artboard-{page}',f'{name.title()} · Complete artboard {page}',name+'.ai', 'PDF-compatible Illustrator artboard converted to SVG; source paths, drawing order and embedded images retained. Not a native Illustrator layer-tree export.')
  if name=='flags':
   selection = [(0,'Sky background'),(1,'Top colour panel'),(3,'White diagonal stripe'),(4,'Gold diagonal stripe'),(5,'Navy lower corner')] if page == 1 else [(0,'Sky background'),(1,'Top colour panel'),(2,'White diagonal stripe'),(3,'Sky diagonal stripe' if page == 2 else 'Gold diagonal stripe'),(4,'White lower corner' if page == 2 else 'Navy lower corner')]
   for idx,label in selection:
    part=E.Element(root.tag,nsmap=root.nsmap,attrib=dict(root.attrib));part.append(copy.deepcopy(root[idx]));save(part,f'flag-{page}-object-{idx}',f'Flag {page} · {label}',name+'.ai',f'Unchanged source drawing object {idx+1}; full artboard coordinates and transparent surrounding area retained. Inspection/reuse source; do not distort.')
(out/'pieces.json').write_text(json.dumps(rows,indent=2))
pack=out/'illustrator-pieces-v2.zip'
with zipfile.ZipFile(pack,'w',zipfile.ZIP_DEFLATED) as z:
 for r in rows:z.write(out/r['svg'],r['svg'])
 z.writestr('manifest.json',json.dumps(rows,indent=2));z.writestr('README.txt','Exact source paths and proportions retained. Complete artboards are distinct from isolated drawing objects. Native Illustrator layer editing remains in the supplied originals. No vendor or designer production approval implied.\n')
uploads.append({'file':str(pack),'pointer':'src/assets/sjb-illustrator-pieces/illustrator-pieces.zip.asset.json'})
master=out/'san-juan-bowl-master-assets-v2.zip'
with zipfile.ZipFile(master,'w',zipfile.ZIP_STORED) as z:
 for r in rows:z.write(out/r['svg'],'Illustrator-extracts/'+r['svg'])
 for p in args.social_dir.glob('*.png'):
  if '-preview' not in p.name:z.write(p,'Social-imagery/'+p.name)
 for name in ['flags','tailgate','lanyards','lettering']:z.write(source/(name+'.ai'),'Supplied-Illustrator-originals/'+name+'.ai')
 z.write(args.social_dir/'records.json','Social-imagery/manifest.json');z.writestr('Illustrator-extracts/manifest.json',json.dumps(rows,indent=2));z.writestr('README.txt','San Juan Bowl curated master asset snapshot, 2026-12-08. Includes 134 social source pieces, 21 vector Illustrator extracts, and four unchanged supplied Illustrator originals. Existing artwork remains authoritative. Logo construction pieces are inspection references, not permission to restyle logos. Restricted standalone stock/artist originals, certificates and private records excluded. Fused artwork remains fused. Not certified press-ready.\n')
uploads.append({'file':str(master),'pointer':'src/assets/sjb-illustrator-pieces/san-juan-bowl-master-assets.zip.asset.json'})
(out/'uploads.json').write_text(json.dumps(uploads));print(len(rows),'vector assets; master bytes',master.stat().st_size)
