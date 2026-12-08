"""Extract only real image media; dependencies: Pillow, psd-tools, lxml. Never fetch or change live Canva files."""
import io,json,zipfile,hashlib,re,importlib.util
from pathlib import Path
from PIL import Image
from psd_tools import PSDImage
spec=importlib.util.spec_from_file_location('scrub','scripts/sjb-strip-ai-metadata.py');scrub=importlib.util.module_from_spec(spec);spec.loader.exec_module(scrub)
import argparse
parser=argparse.ArgumentParser(description='Extract Bowl development imagery from manually exported PPTX masters and supplied Varsity PSDs.')
parser.add_argument('source_dir', type=Path); parser.add_argument('output_dir', type=Path); args=parser.parse_args()
source_dir=args.source_dir
out=args.output_dir;out.mkdir(exist_ok=True); records=[];uploads=[]
def save(setid,label,im,source,note):
 if isinstance(im,bytes): im=Image.open(io.BytesIO(im))
 im=im.convert('RGBA'); name=re.sub('[^a-z0-9]+','-',label.lower()).strip('-'); fn=f'{setid}-{name}.png';p=out/fn;im.save(p);b=scrub.image(p.read_bytes());p.write_bytes(b);assert not scrub.flagged(b)
 preview=out/(fn.replace('.png','-preview.png'));mini=im.copy();mini.thumbnail((600,600));mini.save(preview)
 records.append(dict(setId=setid,label=label,file=fn,width=im.width,height=im.height,source=source,note=note,sha256=hashlib.sha256(b).hexdigest()))
 for f in [p,preview]:uploads.append(dict(file=str(f),pointer='src/assets/sjb-development-imagery/'+f.name+'.asset.json'))
for p in sorted(Path('public/downloads/sjb-social-varsity/psd').glob('*.zip')):
 z=zipfile.ZipFile(p);psd=PSDImage.open(io.BytesIO(z.read(z.namelist()[0])));fmt=p.stem.replace('SJB-Varsity-','').replace('-layered','')
 for layer in psd.descendants():
  if layer.name.split(' ')[0] not in ['01','02','03','04','10','30','31','32','40']:continue
  im=layer.topil()
  if im:save('varsity-cream',fmt+' · '+layer.name,im,p.name,'Extracted supplied PSD layer; native bounds. Text/date/example layers omitted.')
labels={
'light':{1:'Campaign background',2:'Frame overlay',3:'Bowl shield'},
'set2':{1:'Campaign background',2:'Bowl shield'},
'set3':{1:'Campaign background',2:'Player silhouette',3:'Bowl shield',5:'Palm left',6:'Palm right'},
'set4':{1:'Campaign background',2:'Bowl shield'},
'varsity-white':{1:'White background',2:'Sky gradient',3:'Palm fronds',4:'Bowl shield',5:'CBS Sports Network',6:'Ticketera',7:'Website artwork',8:'White frame'},
'email':{1:'Night stadium',3:'Navy glow',4:'Blue glow',7:'Chamber partner mark',8:'Ribbon',10:'Gold smoke',11:'CBS Sports Network',12:'Ticketera',14:'Bowl wordmark',16:'Bowl shield',19:'Ribbon alternate',22:'Smoke texture',27:'Smoke texture alternate',28:'Football background'},
'feed':{1:'Stadium ground',2:'Goalposts',3:'Dark shadow',6:'Bowl shield',7:'VS lettering',9:'Ticketera',10:'Ribbon',11:'CBS Sports Network',15:'Stadium alternate',18:'Dark glow',19:'Gold smoke',20:'Ribbon alternate',22:'CBS alternate',24:'Light stadium ground',25:'Navy glow'}}
for setid,names in labels.items():
 z=zipfile.ZipFile(source_dir/f'{setid}.pptx')
 for n in z.namelist():
  if not n.startswith('ppt/media/') or Path(n).suffix.lower() not in ['.png','.jpg','.jpeg','.webp']:continue
  m=re.search(r'image(\d+)\.',n)
  if m and int(m[1]) in names:save(setid,names[int(m[1])],z.read(n),(source_dir/(setid+'.pptx')).name+' / '+n,'Canva embedded image; fused details remain fused. Not a vector redraw.')
for setid in sorted(set(r['setId'] for r in records)):
 rows=[r for r in records if r['setId']==setid];p=out/(setid+'-imagery.zip')
 with zipfile.ZipFile(p,'w',zipfile.ZIP_STORED) as z:
  for r in rows:z.write(out/r['file'],r['file'])
  z.writestr('manifest.json',json.dumps(rows,indent=2));z.writestr('README.txt','Bowl development imagery snapshot, 2026-12-08. Native pixels, no invented layers. Existing artwork remains unchanged. No press or campaign approval implied. Obsolete conference marks, retired team ads, live text/date placeholders and restricted standalone stock/artist originals excluded. Additional imagery fused into backgrounds cannot be extracted as separate original layers.\n')
 uploads.append(dict(file=str(p),pointer='src/assets/sjb-development-imagery/'+p.name+'.asset.json'))
(out/'records.json').write_text(json.dumps(records,indent=2));(out/'uploads.json').write_text(json.dumps(uploads));print('Extracted',len(records),'pieces;',len(uploads),'uploads');print({s:sum(r['setId']==s for r in records) for s in labels})
