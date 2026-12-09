"""Two screenshot-led registration reviews; exact supplied glyph paths and unchanged shield.
No native Illustrator save, vendor bleed or production approval is claimed.
Usage: python3 scripts/sjb-registration-cubes.py supplied-sky.pdf shield.svg output-dir
"""
from pathlib import Path
from lxml import etree as E
from PIL import Image
import sys, subprocess, re, copy, json, zipfile
source, shield, out = map(Path, sys.argv[1:]); out.mkdir(parents=True, exist_ok=True)
subprocess.run(['pdftocairo','-svg',str(source),str(out/'source.svg')],check=True)
root=E.parse(out/'source.svg').getroot(); paths=[]; coords=[]
for node in root:
    if E.QName(node).localname != 'path': continue
    numbers=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?',node.get('d',''))]
    if numbers and max(numbers[1::2]) < 650:
        paths.append(copy.deepcopy(node)); coords.extend(zip(numbers[::2],numbers[1::2]))
if not paths: raise ValueError('Supplied registration lettering not found')
x0=min(x for x,y in coords); y0=min(y for x,y in coords); x1=max(x for x,y in coords); y1=max(y for x,y in coords)
ns='http://www.w3.org/2000/svg'
letters=E.Element('{%s}svg'%ns,nsmap={None:ns},viewBox=f'{x0} {y0} {x1-x0} {y1-y0}');letters.extend(paths)
logo=E.parse(shield).getroot()
# Screenshot colours are reference-specific, not new brand palette values.
colours={'sky':'#4D9BC5','gold':'#E8CE43','white':'#E6E6E2','navy':'#111322'}
manifest=[]
for style in ('sky','gold'):
    slug=f'table-wrap-side-cube-registration-{style}-diagonal-review'
    doc=E.Element('{%s}svg'%ns,nsmap={None:ns},width='2160pt',height='2160pt',viewBox='0 0 2160 2160')
    def rect(x,y,w,h,fill): E.SubElement(doc,'{%s}rect'%ns,x=str(x),y=str(y),width=str(w),height=str(h),fill=fill)
    def path(d,fill): E.SubElement(doc,'{%s}path'%ns,d=d,fill=fill)
    rect(0,0,2160,2160,colours[style])
    if style=='sky':
        rect(0,0,80,2160,colours['gold']);rect(80,0,15,2160,colours['sky']);rect(95,0,25,2160,colours['white'])
        path('M120 1000 L970 2160 H120 Z',colours['white']);path('M120 1480 L660 2160 H120 Z',colours['navy'])
        lx,ly,lw=440,90,1300; tx,ty,tw=840,1540,1180
    else:
        rect(2040,0,25,2160,colours['white']);rect(2065,0,15,2160,colours['gold']);rect(2080,0,80,2160,colours['sky'])
        path('M2040 1000 L1190 2160 H2040 Z',colours['white']);path('M2040 1480 L1500 2160 H2040 Z',colours['navy'])
        lx,ly,lw=90,800,1300; tx,ty,tw=770,285,1180
    l=copy.deepcopy(logo);l.set('x',str(lx));l.set('y',str(ly));l.set('width',str(lw));l.set('height',str(lw));doc.append(l)
    t=copy.deepcopy(letters);t.set('x',str(tx));t.set('y',str(ty));t.set('width',str(tw));t.set('height',str(tw*(y1-y0)/(x1-x0)));doc.append(t)
    svg=out/(slug+'.svg');svg.write_bytes(E.tostring(doc,xml_declaration=True,encoding='UTF-8'))
    subprocess.run(['rsvg-convert','-f','pdf',str(svg),'-o',str(out/(slug+'.pdf'))],check=True)
    subprocess.run(['rsvg-convert','-w','1200',str(svg),'-o',str(out/(slug+'.png'))],check=True)
    p=out/(slug+'.png');im=Image.open(p);im.save(p)
    manifest.append({'file':slug,'wIn':30,'hIn':30,'status':'In progress · Not for release','source':'Screenshot-led composition; supplied vector glyphs and unchanged official shield','nativeAI':False,'bleed':'Unconfirmed'})
(out/'README.txt').write_text('San Juan Bowl registration cube reviews: two 30 x 30 inch faces, matching the existing face size. Screenshot-led layouts, exact supplied outlined lettering, unchanged official shield. SVG is editable vector artwork; PDF is a vector review. These are not native AI files. Save SVG as AI inside Illustrator if needed; no native save has been verified. No bleed, substrate, finishing or print approval is assumed. Existing three supplied faces remain unchanged.\n')
(out/'manifest.json').write_text(json.dumps(manifest,indent=2))
with zipfile.ZipFile(out/'registration-diagonal-review-sources.zip','w',zipfile.ZIP_DEFLATED) as z:
    for row in manifest:
        for ext in ('svg','pdf','png'): z.write(out/(row['file']+'.'+ext),row['file']+'.'+ext)
    for name in ('README.txt','manifest.json'): z.write(out/name,name)
print('Created two separate vector review sets')
