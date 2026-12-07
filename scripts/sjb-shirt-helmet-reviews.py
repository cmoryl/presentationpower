"""Compose review-only helmet shirts from Chris's reference and exact supplied logos.
Usage: python3 scripts/sjb-shirt-helmet-reviews.py --reference <image> --helmets <blank> --sources <clean plates/art> --facts <event JSON> --output <temporary folder>
No logo redraw, no historical placeholder copy, no press dimensions implied.
"""
import argparse, json, importlib.util
from pathlib import Path
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('studio',ROOT/'scripts/sjb-shirt-studio.py')
studio=importlib.util.module_from_spec(spec);spec.loader.exec_module(studio)
FRONT=[(320,244,208,250),(960,258,165,215),(1600,292,140,176)]
BACK=[(320,828,224,290),(960,845,184,262),(1600,884,156,216)]
CROPS=[(140,180,500,620),(805,200,1115,620),(1460,250,1740,620)]
BACK_CROPS=[(140,785,500,1230),(805,805,1115,1230),(1460,850,1740,1230)]
WEARERS=['men','women','kids']
def place(canvas,art,cx,y,w,h):
 art=art.crop(art.getbbox());s=min(w/art.width,h/art.height);art=art.resize((round(art.width*s),round(art.height*s)),Image.Resampling.LANCZOS);canvas.alpha_composite(art,(round(cx-art.width/2),y))
def drawline(canvas,copy,y,size,ink,width=1060):
 font=ImageFont.truetype(str(ROOT/'public/fonts/Geist-Bold.ttf'),size)
 while font.getlength(copy)>width:
  size-=1;font=ImageFont.truetype(str(ROOT/'public/fonts/Geist-Bold.ttf'),size)
 ImageDraw.Draw(canvas).text((600,y),copy,font=font,fill=ink,anchor='mt')
def build(args):
 facts=json.loads(args.facts.read_text());ink=facts['ink'];out=args.output;out.mkdir(parents=True,exist_ok=True)
 ref=Image.open(args.reference).convert('RGBA').resize((768,832),Image.Resampling.LANCZOS)
 # Preserve Chris's actual campaign lettering/fortress pixels, not an AI restyle.
 top=ref.crop((60,45,730,550));raw=np.array(top);navy=np.array(Image.new('RGB',(1,1),ink['navy']))[0,0]
 background=(np.max(np.abs(raw[:,:,:3].astype(int)-navy),axis=2)<16).astype('uint8')
 count,labels=cv2.connectedComponents(background)
 edge=set(np.concatenate((labels[0],labels[-1],labels[:,0],labels[:,-1])).tolist());edge.discard(0)
 raw[:,:,3]=np.where(np.isin(labels,list(edge)),0,255)
 # Remove only the old helmets entering the bottom outside the BOWL lettering.
 raw[477:,:205,3]=0;raw[477:,455:,3]=0;top=Image.fromarray(raw)
 helmets=Image.open(args.helmets).convert('RGBA');r=np.array(helmets)
 chroma=(r[:,:,0].astype(float)+r[:,:,2])/2-r[:,:,1]
 alpha=np.clip((95-chroma)/30,0,1);r[:,:,3]=(alpha*255).astype('uint8')
 # Preserve real shell colours; alpha removes the magenta key, never recolour shells.
 helmets=Image.fromarray(r)
 # Exact logo pixels placed proportionally on the outward-facing shell panels.
 place(helmets,Image.open(args.sources/'art/fresno-state-bulldogs.png').convert('RGBA'),230,330,195,190)
 place(helmets,Image.open(args.sources/'art/south-alabama-jaguars.png').convert('RGBA'),1260,330,210,185)
 art=Image.new('RGBA',(1200,1390));place(art,top,600,0,1120,850)
 place(art,helmets,600,805,1080,450)
 d=ImageDraw.Draw(art);d.rectangle((45,1180,1155,1258),fill=ink['gold']);drawline(art,facts['home'].upper()+'  VS.  '+facts['away'].upper(),1198,48,ink['navy'])
 drawline(art,facts['date'].upper()+'  ·  '+facts['venue'].upper(),1280,30,ink['white'])
 drawline(art,facts['site'],1332,35,ink['white'])
 art=art.crop(art.getbbox());art.save(out/'helmet-campaign-dark.png')
 light=art.copy();raw=np.array(light);white=np.all(raw[:,:,:3]==np.array([255,255,255]),axis=2)&(raw[:,:,3]>0)
 # Only supporting live footer copy changes ink; supplied campaign artwork stays intact.
 light=Image.new('RGBA',(1200,1390));place(light,top,600,0,1120,850);place(light,helmets,600,805,1080,450)
 d=ImageDraw.Draw(light);d.rectangle((45,1180,1155,1258),fill=ink['gold']);drawline(light,facts['home'].upper()+'  VS.  '+facts['away'].upper(),1198,48,ink['navy']);drawline(light,facts['date'].upper()+'  ·  '+facts['venue'].upper(),1280,30,ink['navy']);drawline(light,facts['site'],1332,35,ink['navy']);light=light.crop(light.getbbox());light.save(out/'helmet-campaign-light.png')
 rows=[];uploads=[]
 def save(im,name):
  p=out/name;im.save(p,quality=96) if name.endswith('.jpg') else im.save(p)
  ptr='src/assets/sjb-shirt-helmet-reviews/'+name+'.asset.json';uploads.append({'file':str(p),'pointer':ptr});return ptr
 for key,label,colour,position in [('navy-front','Navy · Full chest','navy','front'),('black-back','Black · Pocket front / statement back','black','back'),('white-front','White · Full chest','white','front'),('charcoal-back','Charcoal · Pocket front / statement back','charcoal','back')]:
  sheet=Image.open(args.sources/f'{colour}-models.jpg').convert('RGB');campaign=light if colour=='white' else art
  crest=Image.open(args.sources/'art'/('colour-shield-light.png' if colour=='white' else 'colour-shield-dark.png')).convert('RGBA')
  for image,boxes in [(campaign,FRONT if position=='front' else BACK),(crest,studio.LEFT_CHEST if position=='back' else [(320,838,94,110),(960,858,80,98),(1600,903,68,84)])]:
   for box in boxes:studio.print_ink(sheet,image,*studio.fit_print(image.width,image.height,box))
  wearers={}
  for i,who in enumerate(WEARERS):
   f=sheet.crop(CROPS[i]);b=sheet.crop(BACK_CROPS[i]);pair=Image.new('RGB',(f.width+b.width,max(f.height,b.height)),sheet.getpixel((0,0)));pair.paste(f,(0,0));pair.paste(b,(f.width,0));wearers[who]=save(pair,f'{key}-{who}.jpg')
  rows.append({'id':key,'label':label,'pair':wearers['men'],'wearers':wearers,'studio':save(sheet,key+'-studio.jpg'),'artwork':save(campaign,key+'-art.png'),'placement':position})
 (out/'manifest.json').write_text(json.dumps(rows,indent=2));(out/'uploads.json').write_text(json.dumps(uploads));print('Rendered',len(rows),'reviews;',len(uploads),'assets')
if __name__=='__main__':
 p=argparse.ArgumentParser()
 for key in ['reference','helmets','sources','facts','output']:p.add_argument('--'+key,type=Path,required=True)
 build(p.parse_args())
