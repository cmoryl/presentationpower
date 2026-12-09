from PIL import Image, ImageDraw, ImageFont
import sys
P=int(sys.argv[1]) if len(sys.argv)>1 else 6
PRE=sys.argv[3] if len(sys.argv)>3 else '/tmp/e-'
ft=lambda v: int(round(v*12*P))
im=Image.new('RGB',(ft(62),ft(30)),'#eef1f5');d=ImageDraw.Draw(im)
base=ft(27.5)
try: F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',max(10,P*7))
except: F=None
def put(name,xft,top_ft):
    p=Image.open(f'{PRE}{name}.png').convert('RGBA'); im.paste(p,(ft(xft),base-ft(top_ft)),p)
X0=2
d.rectangle([ft(X0),base-ft(22.5),ft(X0+58),base-ft(20)],fill='#cfd4da')
d.rectangle([ft(X0+21),base-ft(16.5),ft(X0+37),base-ft(8)],fill='#2b2f36')
d.text((ft(X0+29),base-ft(12.25)),'LED screen (venue)',fill='#9aa3ad',font=F,anchor='mm')
put('tailgate-stage-strip-outer-left',X0,20); put('tailgate-stage-pennant-left',X0+3,20)
put('tailgate-stage-strip-inner-left',X0+11.33,20); put('tailgate-stage-front',X0+13,5)
put('tailgate-stage-strip-inner-right',X0+45,20); put('tailgate-stage-pennant-right',X0+48,20)
put('tailgate-stage-strip-outer-right',X0+56.33,20)
b=Image.open(f'{PRE}tailgate-stage-badge.png').convert('RGBA'); im.paste(b,(ft(X0+29)-b.width//2,base-ft(27)),b)
d.line([0,base,im.width,base],fill='#9aa3ad',width=max(2,P//2))
d.text((ft(1),base+ft(1)),'Schematic elevation · El Gran Combo tailgate stage · pieces at supplied sizes, spacing not to vendor drawing',fill='#6b7480',font=F,anchor='lm')
im.save(sys.argv[2] if len(sys.argv)>2 else 'stage-out/tailgate-stage-elevation.png')
