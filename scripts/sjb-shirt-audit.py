import json,importlib.util,sys
from pathlib import Path
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parents[1];SRC=Path(sys.argv[1]);OUT=Path(sys.argv[2]);OUT.mkdir(parents=True,exist_ok=True)
spec=importlib.util.spec_from_file_location('studio',ROOT/'scripts/sjb-shirt-studio.py');studio=importlib.util.module_from_spec(spec);spec.loader.exec_module(studio)
facts=json.loads((SRC/'facts.json').read_text());FONT=str(ROOT/'public/fonts/Geist-Bold.ttf');ink=facts['ink']
FRONT=[(320,252,180,200),(960,269,148,173),(1600,303,126,143)]
BACK=[(320,838,225,258),(960,858,182,220),(1600,903,154,187)]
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
def composite(key,light,with_teams=True):
 original=trim(artfile(key,light));a=Image.new('RGBA',(1200,1080));c=ink['navy' if light else 'white']
 scale=min(700/original.width,760/original.height)
 height=round(original.height*scale)
 put(a,original,600,0,700,760)
 # Smaller flanking marks nest beside the lower third of the original piece.
 # Clear space stays outside its bounds; no mark is recoloured, masked or mirrored.
 if with_teams:
  top=max(0,round(height*.68)-90)
  put(a,artfile('fresno-state-bulldogs',light),125,top,180,150)
  put(a,artfile('south-alabama-jaguars',light),1075,top,180,150)
  baseline=height+36
  d=ImageDraw.Draw(a)
  d.line((170,baseline,1030,baseline),fill=c,width=3)
  text(a,facts['home'].upper()+'  vs.  '+facts['away'].upper(),600,baseline+24,43,c)
  text(a,facts['site'],600,baseline+91,34,c)
 else:text(a,facts['site'],600,height+48,34,c)
 return trim(a)
def crest_front(light):
 return composite('colour-shield',light)
def matchback(light):
 original=composite('colour-shield',light)
 a=Image.new('RGBA',(original.width,original.height+100));a.alpha_composite(original,(0,0))
 text(a,facts['date'].upper(),a.width//2,original.height+24,34,ink['navy' if light else 'white'])
 return trim(a)
# Every crop and studio sheet comes from the SAME clean fabric plate.
# Pixel envelopes are illustrative fits, not a vendor size chart or press dimensions.
AUDIENCES=['men','women','kids']
CROPS=[(170,185,470,620),(825,210,1095,620),(1480,265,1720,620)]
BACK_CROPS=[(170,795,470,1230),(825,820,1095,1230),(1480,870,1720,1230)]
def print_to(base,a,box):studio.print_ink(base,a,*studio.fit_print(a.width,a.height,box))
def clean_plate(colour,source=None):
 basecolour=colour if colour in ['white','charcoal','black','navy'] else 'white'
 sheet=Image.open(SRC/f'{basecolour}-models.jpg').convert('RGB')
 if colour!=basecolour:
  if source is None:raise ValueError('Colour sample source required')
  original=np.asarray(Image.open(source).convert('RGB'))
  h,w=original.shape[:2]
  target=np.median(original[round(h*.64):round(h*.75),round(w*.19):round(w*.28)].reshape(-1,3),axis=0)
  raw=np.asarray(sheet).astype(float)
  brightness=raw.mean(axis=2)
  # Hand-measured garment silhouettes, including shaded side panels and sleeves.
  polygons=[[(270,187),(370,187),(448,218),(496,334),(454,356),(438,338),(445,564),(195,564),(202,338),(180,356),(138,334),(195,218)],
   [(909,208),(1008,208),(1078,240),(1118,320),(1080,342),(1054,325),(1070,530),(850,530),(866,325),(840,342),(802,320),(840,240)],
   [(1560,257),(1640,257),(1704,287),(1738,367),(1702,384),(1690,368),(1698,575),(1502,575),(1510,368),(1497,384),(1460,367),(1496,287)]]
  backs=[[(267,796),(369,796),(445,830),(493,949),(454,968),(438,951),(445,1183),(195,1183),(202,951),(180,968),(138,949),(195,830)],
   [(907,813),(1010,813),(1081,848),(1121,943),(1080,968),(1057,949),(1071,1186),(849,1186),(863,949),(838,968),(798,943),(839,848)],
   [(1560,861),(1640,861),(1708,891),(1740,973),(1704,997),(1690,979),(1698,1190),(1502,1190),(1510,979),(1497,997),(1460,973),(1495,891)]]
  mask=np.zeros(brightness.shape,dtype='uint8')
  raw8=raw.astype('uint8')
  for poly in polygons+backs:
   seed=np.zeros(brightness.shape,dtype='uint8');cv2.fillPoly(seed,[np.array(poly,dtype='int32')],255)
   broad=cv2.dilate(seed,np.ones((55,55),np.uint8))>0
   core=cv2.erode(seed,np.ones((35,35),np.uint8))>0
   neutral=raw.max(axis=2)-raw.min(axis=2)<48
   gc=np.full(brightness.shape,cv2.GC_BGD,dtype='uint8')
   gc[broad]=cv2.GC_PR_BGD
   gc[broad&neutral&(brightness>145)]=cv2.GC_PR_FGD
   gc[core&neutral&(brightness>180)]=cv2.GC_FGD
   cv2.grabCut(raw8,gc,None,np.zeros((1,65)),np.zeros((1,65)),3,cv2.GC_INIT_WITH_MASK)
   mask[(gc==cv2.GC_FGD)|(gc==cv2.GC_PR_FGD)]=255
  alpha=cv2.GaussianBlur(mask,(3,3),0).astype(float)[:,:,None]/255
  tinted=np.clip((brightness[:,:,None]/225)*target,0,255)
  raw=raw*(1-alpha)+tinted*alpha
  sheet=Image.fromarray(raw.astype('uint8'))
 return sheet

def render(colour,fa,ba,left=False,source=None):
 sheet=clean_plate(colour,source)
 for a,boxes in [(fa,LEFT if left else FRONT),(ba,BACK)]:
  if a is not None:
   for box in boxes:print_to(sheet,a,box)
 return sheet

def pair(sheet,audience,back=True):
 i=AUDIENCES.index(audience);f=sheet.crop(CROPS[i]);b=sheet.crop(BACK_CROPS[i])
 # Preserve native pixels, consistent crop width and garment-relative framing.
 h=max(f.height,b.height);out=Image.new('RGB',(f.width+(b.width if back else 0),h),sheet.getpixel((0,0)))
 out.paste(f,(0,0))
 if back:out.paste(b,(f.width,0))
 return out

manifest={'pictures':{},'studios':{},'details':{},'retired':retired,'matchup':[],'wearers':{},'placement':{'front':FRONT,'back':BACK,'leftChest':LEFT}}; uploads=[]
def save(a,name):
 p=OUT/name;a.save(p,quality=95) if name.endswith('.jpg') else a.save(p)
 pointer='src/assets/sjb-shirt-integrated/'+name+'.asset.json';uploads.append({'file':str(p),'pointer':pointer});return pointer
for colour in ['navy','white','charcoal']:
 light=colour=='white';fa=crest_front(light);ba=matchback(light)
 plate=render(colour,fa,ba)
 fits={audience:save(pair(plate,audience),f'matchup-{colour}-{audience}.jpg') for audience in AUDIENCES}
 manifest['matchup'].append({'id':colour,'label':colour.title(),'pair':fits['men'],'wearers':fits,'studio':save(plate,f'matchup-{colour}-studio.jpg'),'artwork':save(ba,f'matchup-{colour}-art.png')})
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
  light=name.endswith('white');colour=name.split('-')[-1];fa=composite(key,light);ba=None
 source=SRC/(name+'.jpg');plate=render(colour,fa,ba,left,source)
 manifest['pictures'][name]=save(pair(plate,audience,ba is not None),name+'.jpg')
 manifest['wearers'][name]={who:save(pair(plate,who,ba is not None),name+'-'+who+'.jpg') for who in AUDIENCES}
 manifest['details'][name]=[save(fa,name+'-front.png')]+([save(ba,name+'-back.png')] if ba is not None else [])
 manifest['studios'][name]=save(plate,'studio-'+name+'.jpg')
# Preserve cleaned jersey separate from all school identity marks.
manifest['pictures']['distressed-jersey-navy-gold']=save(Image.open(SRC/'refreshed/jersey-no-conference-marks.jpg'),'jersey-no-conference-marks.jpg')
(OUT/'manifest.json').write_text(json.dumps(manifest,indent=2));(OUT/'uploads.json').write_text(json.dumps(uploads));print('pictures',len(manifest['pictures']),'studios',len(manifest['studios']),'retired',len(manifest['retired']),'assets',len(uploads))
files=list(OUT.glob('*.jpg'));sheet=Image.new('RGB',(1500,((len(files)+4)//5)*210),'white');d=ImageDraw.Draw(sheet)
for i,p in enumerate(files):
 im=Image.open(p);im.thumbnail((290,175));x=i%5*300;y=i//5*210;sheet.paste(im,(x,y));d.text((x,y+177),p.stem[:43],fill='black')
sheet.save('/tmp/shirt-audit/contact.jpg')
