import json,importlib.util,sys
from pathlib import Path
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parents[1];SRC=Path(sys.argv[1]);OUT=Path(sys.argv[2]);OUT.mkdir(parents=True,exist_ok=True)
spec=importlib.util.spec_from_file_location('studio',ROOT/'scripts/sjb-shirt-studio.py');studio=importlib.util.module_from_spec(spec);spec.loader.exec_module(studio)
facts=json.loads((SRC/'facts.json').read_text());FONT=str(ROOT/'public/fonts/Geist-Bold.ttf');ink=facts['ink']
FRONT=[(320,255,155,155),(960,267,132,134),(1600,305,105,108)]
BACK=[(320,840,215,218),(960,858,180,190),(1600,908,145,153)]
LEFT=studio.LEFT_CHEST
retired=['design-05-black','design-08-charcoal','design-09-charcoal','design-10-charcoal']

def artfile(key,light):
 if key=='colour-shield':key='colour-shield-light' if light else 'colour-shield-dark'
 return Image.open(SRC/'art'/f'{key}.png').convert('RGBA')
def trim(a):return a.crop(a.getbbox())
def put(a,b,cx,top,mw,mh):
 b=trim(b);s=min(mw/b.width,mh/b.height);b=b.resize((round(b.width*s),round(b.height*s)),Image.Resampling.LANCZOS);a.alpha_composite(b,(round(cx-b.width/2),top))
def text(a,s,x,y,size,color):
 d=ImageDraw.Draw(a);d.text((x,y),s,font=ImageFont.truetype(FONT,size),fill=color,anchor='mt')
def teams(light):
 a=Image.new('RGBA',(1000,420));c=ink['navy' if light else 'white']
 put(a,artfile('fresno-state-bulldogs',light),230,0,330,235);put(a,artfile('south-alabama-jaguars',light),770,0,330,235)
 text(a,'VS',500,88,58,ink['gold'] if not light else ink['navy'])
 text(a,facts['home'].upper(),230,255,46,c);text(a,facts['away'].upper(),770,255,46,c)
 text(a,facts['site'],500,355,40,c);return trim(a)
def composite(key,light,with_teams=True):
 original=trim(artfile(key,light));a=Image.new('RGBA',(1000,1300));put(a,original,500,0,820,735)
 if with_teams:put(a,teams(light),500,810,970,410)
 else:text(a,facts['site'],500,880,45,ink['navy' if light else 'white'])
 return trim(a)
def crest_front(light):
 a=Image.new('RGBA',(1000,1160));put(a,artfile('colour-shield',light),500,0,720,600);put(a,teams(light),500,670,970,410);return trim(a)
def matchback(light):
 a=Image.new('RGBA',(1000,1400));c=ink['navy' if light else 'white'];text(a,'GAME DAY',500,0,118,c)
 put(a,artfile('colour-shield',light),500,170,520,420);put(a,teams(light),500,640,970,410)
 text(a,facts['date'].upper(),500,1130,55,c);text(a,facts['venue'].upper(),500,1230,44,c);return trim(a)
def blank_flat(path,sidecount=2):
 im=cv2.imread(str(path));h,w=im.shape[:2];mask=np.zeros((h,w),np.uint8)
 if sidecount==2:
  for x1,y1,x2,y2 in [(245,120,555,430),(1030,85,1360,460)]:mask[round(y1*h/800):round(y2*h/800),round(x1*w/1600):round(x2*w/1600)]=255
 else:mask[round(.15*h):round(.65*h),round(.28*w):round(.72*w)]=255
 for y in range(h):
  xs=np.where(mask[y]>0)[0]
  if not len(xs):continue
  # Interpolate intact fabric across the erased print, never background pixels.
  groups=np.split(xs,np.where(np.diff(xs)>1)[0]+1)
  for g in groups:
   l,r=int(g[0]),int(g[-1]);v0=np.median(im[y,max(0,l-12):l],axis=0);v1=np.median(im[y,r+1:min(w,r+13)],axis=0)
   im[y,l:r+1]=np.linspace(v0,v1,r-l+1).astype('uint8')
 return Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB))
def print_to(base,a,box):studio.print_ink(base,a,*studio.fit_print(a.width,a.height,box))
def flat(source,fa,ba,left=False):
 b=blank_flat(source);w,h=b.size;sx=w/1600;sy=h/800
 for a,box in [(fa,(460 if left else 400,165 if left else 140,110 if left else 255,110 if left else 260)),(ba,(1200,120,330,370))]:
  print_to(b,a,(round(box[0]*sx),round(box[1]*sy),round(box[2]*sx),round(box[3]*sy)))
 return b
manifest={'pictures':{},'studios':{},'details':{},'retired':retired,'matchup':[]}; uploads=[]
def save(a,name):
 p=OUT/name;a.save(p,quality=95) if name.endswith('.jpg') else a.save(p)
 pointer='src/assets/sjb-shirt-audit/'+name+'.asset.json';uploads.append({'file':str(p),'pointer':pointer});return pointer
for colour in ['navy','white','charcoal']:
 light=colour=='white';fa=crest_front(light);ba=matchback(light);plate=Image.open(SRC/f'{colour}-models.jpg').convert('RGB')
 for a,boxes in [(fa,FRONT),(ba,BACK)]:
  for box in boxes:print_to(plate,a,box)
 # Front/back flat on original true flat shirt blanks, not cropped model torsos.
 source=SRC/('set-men-white-colour-shield-front-blue-helmet-back.jpg' if light else 'set-men-navy-colour-shield-front-white-playbook-back.jpg' if colour=='navy' else 'set-men-charcoal-white-shield-front-stacked-flag-back.jpg')
 manifest['matchup'].append({'id':colour,'label':colour.title(),'pair':save(flat(source,fa,ba),f'matchup-{colour}-pair.jpg'),'studio':save(plate,f'matchup-{colour}-studio.jpg'),'artwork':save(ba,f'matchup-{colour}-art.png')})
for p in sorted((ROOT/'src/assets/sjb-shirts').glob('*.asset.json')):
 name=p.name.removesuffix('.jpg.asset.json')
 if '-sjb-' in name or name in retired or not name.startswith(('set-','colour-','role-','design-','distressed-')):continue
 light=False;left=False;with_teams=True;audience='men';colour='navy'
 if name.startswith(('set-','colour-')):
  if name.startswith('set-'):_,audience,colour,rest=name.split('-',3)
  else:_,colour,rest=name.split('-',2)
  front,back=rest.split('-front-');back=back.removesuffix('-back');left=front.endswith('-left-chest');front=front.removesuffix('-left-chest')
  if back=='stacked-flag':manifest['retired'].append(name);continue
  light=colour in ['white','gold','heather','sky'];fa=trim(artfile(front,light));ba=composite(back,light)
 elif name.startswith('distressed-'):
  if name=='distressed-jersey-navy-gold':continue
  _,audience,colour=name.split('-');fa=trim(artfile('distressed-colour',False));ba=composite('distressed-colour',False)
 elif name.startswith('role-'):
  _,role,colour=name.split('-');light=colour in ['white','sky'];c=ink['navy' if light else 'white'];fa=trim(artfile('navy-shield' if light else 'white-shield',light));left=True
  ba=Image.new('RGBA',(1000,560));text(ba,role.upper(),500,10,135 if len(role)<6 else 105,c);text(ba,facts['site'],500,235,50,c);ba=trim(ba)
  if role=='media':fa=ba.copy();left=False
  if role=='vip':fa=trim(artfile('colour-shield',False));ba=composite('distressed-colour',False,False);left=True
 elif name.startswith('design-'):
  parts=name.split('-');key={'01':'wordmark','02':'white-shield','03':'aqua-helmet','04':'blue-helmet','06':'white-playbook','07':'black-playbook','11':'distressed-colour','color':'colour-shield','dark':'colour-shield'}[parts[1]]
  light=name.endswith('white');fa=composite(key,light);source=SRC/(name+'.jpg');b=blank_flat(source,1);w,h=b.size;print_to(b,fa,(w//2,round(h*.17),round(w*.42),round(h*.5)));manifest['pictures'][name]=save(b,name+'.jpg');manifest['details'][name]=[save(fa,name+'-front.png')];continue
 source=SRC/(name+'.jpg');b=flat(source,fa,ba,left);manifest['pictures'][name]=save(b,name+'.jpg');manifest['details'][name]=[save(fa,name+'-front.png'),save(ba,name+'-back.png')]
 if name.startswith('set-'):
  plate=Image.open(SRC/f'{colour}-models.jpg').convert('RGB')
  for box in LEFT if left else FRONT:print_to(plate,fa,box)
  for box in BACK:print_to(plate,ba,box)
  manifest['studios'][name]=save(plate,'studio-'+name+'.jpg')
# Preserve cleaned jersey separate from all school identity marks.
manifest['pictures']['distressed-jersey-navy-gold']=save(Image.open(SRC/'refreshed/jersey-no-conference-marks.jpg'),'jersey-no-conference-marks.jpg')
(OUT/'manifest.json').write_text(json.dumps(manifest,indent=2));(OUT/'uploads.json').write_text(json.dumps(uploads));print('pictures',len(manifest['pictures']),'studios',len(manifest['studios']),'retired',len(manifest['retired']),'assets',len(uploads))
files=list(OUT.glob('*.jpg'));sheet=Image.new('RGB',(1500,((len(files)+4)//5)*210),'white');d=ImageDraw.Draw(sheet)
for i,p in enumerate(files):
 im=Image.open(p);im.thumbnail((290,175));x=i%5*300;y=i//5*210;sheet.paste(im,(x,y));d.text((x,y+177),p.stem[:43],fill='black')
sheet.save('/tmp/shirt-audit/contact.jpg')
