import json,requests,base64,io,os
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from pptx import Presentation
from pptx.util import Inches,Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from xml.sax.saxutils import escape
root=Path(os.environ.get('SJB_PLAYER_PROFILE_DIR','/tmp/bowl-player-profiles')); c=json.loads((root/'config.json').read_text()); colors={x['id']:x['hex'] for x in c['colours']}; navy=colors['navy'];gold=colors['gold'];sky=colors['sky']; white='#FFFFFF'
origin='https://transperfectelement.lovable.app'
manifest=[]
for team in c['teams']:
 url=team['logo']['url']; data=requests.get(url if url.startswith('https:') else origin+url).content
 logo=Image.open(io.BytesIO(data)).convert('RGBA'); lp=root/(team['id']+'-logo.png');logo.save(lp)
 for fmt,H in [('feed',1350),('story',1920)]:
  W=1080; stem=f"sjb-player-profile-{team['id']}-{fmt}-en-1080x{H}"; prs=Presentation();prs.slide_width=Inches(W/144);prs.slide_height=Inches(H/144)
  for example in [False,True]:
   svg=[]; img=Image.new('RGB',(W,H),navy);d=ImageDraw.Draw(img); slide=prs.slides.add_slide(prs.slide_layouts[6]);slide.background.fill.solid();slide.background.fill.fore_color.rgb=RGBColor.from_string(navy[1:])
   def rect(x,y,w,h,color,name):
    d.rectangle((x,y,x+w,y+h),fill=color);svg.append(f'<g id="{name}"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{color}"/></g>');sh=slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x/144),Inches(y/144),Inches(w/144),Inches(h/144));sh.name=name;sh.fill.solid();sh.fill.fore_color.rgb=RGBColor.from_string(color[1:]);sh.line.fill.background()
   def text(value,x,y,size,color,name,bold=False,w=940):
    font=ImageFont.truetype('/dev-server/public/fonts/Geist-Bold.ttf' if bold else '/dev-server/public/fonts/Geist-Regular.ttf',size);d.text((x,y),value,font=font,fill=color);svg.append(f'<g id="{name}"><text x="{x}" y="{y+size}" fill="{color}" font-family="Geist" font-size="{size}" font-weight="{700 if bold else 400}">{escape(value)}</text></g>');sh=slide.shapes.add_textbox(Inches(x/144),Inches(y/144),Inches(w/144),Inches((size*1.7)/144));sh.name=name;tf=sh.text_frame;tf.margin_left=0;tf.margin_right=0;tf.margin_top=0;tf.margin_bottom=0;p=tf.paragraphs[0];p.text=value;p.font.name='Geist';p.font.size=Pt(size/2);p.font.bold=bold;p.font.color.rgb=RGBColor.from_string(color[1:])
   rect(0,0,W,12,gold,'top-rule');text('SAN JUAN BOWL / PLAYER PROFILE',64,48,26,sky,'event-title',True)
   text(team['name'].upper(),64,106,48,white,'team-name',True,w=720);text(team['mascot'].upper(),64,166,26,gold,'mascot',True)
   rect(852,104,164,130,white,'logo-plate');thumb=logo.copy();thumb.thumbnail((136,102));img.paste(thumb,(934-thumb.width//2,169-thumb.height//2),thumb);slide.shapes.add_picture(str(lp),Inches((934-thumb.width/2)/144),Inches((169-thumb.height/2)/144),width=Inches(thumb.width/144),height=Inches(thumb.height/144));svg.append(f'<g id="official-team-logo"><image href="data:image/png;base64,{base64.b64encode(data).decode()}" x="866" y="118" width="136" height="102" preserveAspectRatio="xMidYMid meet"/></g>')
   ph=H-870;rect(64,270,952,ph,white,'replaceable-player-photo-frame');text('PLAYER PHOTO',104,300,36,navy,'photo-placeholder-title',True);text('Cleared portrait goes here',104,355,26,navy,'photo-placeholder-note');text('No player likeness or roster data supplied',104,ph+200,22,navy,'photo-rights-note')
   y=270+ph+40;text('SAMPLE PLAYER' if example else 'PLAYER NAME',64,y,68,white,'player-name',True);text('#00  /  POSITION TBD',64,y+90,36,gold,'number-position',True)
   text('YEAR —   /   HOMETOWN —',64,y+151,26,white,'year-hometown');rect(64,y+215,952,4,sky,'stats-rule')
   for i,label in enumerate(['STAT 01','STAT 02','STAT 03']):
    x=64+i*325;text(label,x,y+249,23,sky,f'stat-{i}-label',True,w=300);text('—',x,y+288,62,white,f'stat-{i}-value',True,w=300)
   text('SOURCE / SEASON: TO BE CONFIRMED',64,H-172,22,white,'stats-source')
   rect(0,H-100,W,100,gold,'footer-band');text('SANJUANBOWL.COM',64,H-76,30,navy,'website',True);text('SAMPLE · NOT FOR RELEASE' if example else 'TEMPLATE · NOT FOR RELEASE',64,H-35,18,navy,'review-status',True)
   out=root/(stem+('-example' if example else '-blank'));img.save(str(out)+'.png');(Path(str(out)+'.svg')).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="{H}" viewBox="0 0 1080 {H}"><g id="background"><rect width="1080" height="{H}" fill="{navy}"/></g>'+''.join(svg)+'</svg>')
  prs.save(root/(stem+'.pptx'))
  for suffix in ['-example.png','-blank.svg','-example.svg','.pptx']:
   fn=stem+suffix;manifest.append({'file':str(root/fn),'pointer':'src/assets/sjb-player-profiles/'+fn+'.asset.json'})
(root/'uploads.json').write_text(json.dumps(manifest))
