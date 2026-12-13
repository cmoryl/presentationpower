# Home-banner key-art refresh (2026-12-13): new far backgrounds from the clean renders, plus a combined
# performers slide assembled from the existing people and lettering layers (scaled uniformly, never redrawn).
import numpy as np, cv2
from PIL import Image
W,H=2880,1237
def rgba(p): return Image.open(p).convert('RGBA')
def bg(key, plate, out):
    old=np.array(Image.open(f'out/{key}-background.webp').convert('RGB')).astype(np.float32)
    new=cv2.cvtColor(cv2.imread(plate),cv2.COLOR_BGR2RGB).astype(np.float32)
    new=cv2.resize(new,(W,H),interpolation=cv2.INTER_AREA)
    new=cv2.GaussianBlur(new,(0,0),5)
    navy=np.array([10,14,40],np.float32)
    lum=lambda a:(a@np.array([.299,.587,.114],np.float32)).mean()
    f=min(0.6,lum(old)/lum(new)*1.05)
    xs=np.linspace(0,1,W,dtype=np.float32)[None,:,None]
    k=f*(0.8+0.35*xs)                       # a touch brighter towards the artwork side
    res=new*k+navy*(1-k)*0.55
    # soft continuation under the artwork, like the original cut
    M=np.clip((np.arange(W,dtype=np.float32)-1560)/160,0,1)[None,:,None]
    res=res*(1-M)+cv2.GaussianBlur(res,(0,0),45)*M
    Image.fromarray(np.clip(res,0,255).astype(np.uint8)).save(out,quality=88,method=6)
    print(key,'bg factor',round(float(f),3),'old lum',round(float(lum(old)),1),'new lum',round(float(lum(res)),1))
def place(canvas, layer, scale, x, y):
    a=np.array(layer)[...,3]>40; ys,xs=np.where(a); box=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
    c=layer.crop(box); nw,nh=round(c.width*scale),round(c.height*scale)
    assert abs((nw/nh)/(c.width/c.height)-1)<0.01
    c=c.resize((nw,nh),Image.LANCZOS); canvas.alpha_composite(c,(x,y)); print('  placed',(x,y,x+nw,y+nh)); return (x,y,x+nw,y+nh)
for key,plate in (('vs','out/gameday.webp'),('halftime','out/gameday.webp'),('pregame','out/tailgate.webp')):
    bg(key,plate,f'up/sjb-hero-{key}-layer-background-clean-2880x1237.webp')
# combined performers slide
bg('halftime','out/gameday.webp','up/sjb-hero-performers-layer-background-clean-2880x1237.webp')
rgba('out/halftime-artwork.webp').save('up/sjb-hero-performers-layer-artwork-2880x1237.webp',quality=88,method=6)
people=Image.new('RGBA',(W,H),(0,0,0,0)); letter=Image.new('RGBA',(W,H),(0,0,0,0))
m=place(people,rgba('out/halftime-people.webp'),0.85,2186,H-round(976*0.85))
grp=rgba('out/pregame-people.webp'); ga=np.array(grp); yy=np.arange(H,dtype=np.float32)[:,None]
ga[...,3]=(ga[...,3]*np.clip((1021-yy)/120,0,1)).astype(np.uint8)   # soft lower edge, as on the pre-game slide's haze
g=place(people,Image.fromarray(ga,'RGBA'),0.58,1680,352)
l1=place(letter,rgba('out/pregame-lettering.webp'),0.55,1700,118)
l2=place(letter,rgba('out/halftime-lettering.webp'),0.80,1770,770)
people.save('up/sjb-hero-performers-layer-people-2880x1237.webp',quality=90,method=6)
letter.save('up/sjb-hero-performers-layer-lettering-2880x1237.webp',quality=90,method=6)
# review stacks
for key in ('vs','halftime','pregame','performers'):
    s=Image.open(f'up/sjb-hero-{key}-layer-background-clean-2880x1237.webp').convert('RGBA')
    for l in ('artwork','people','lettering'):
        p=f'up/sjb-hero-{key}-layer-{l}-2880x1237.webp' if key=='performers' else f'out/{key}-{l}.webp'
        s=Image.alpha_composite(s,rgba(p))
    s.convert('RGB').resize((1440,618)).save(f'rs-{key}.jpg')
o=Image.new('RGB',(1440,4*618))
for i,k in enumerate(('performers','halftime','pregame','vs')): o.paste(Image.open(f'rs-{k}.jpg'),(0,i*618))
o.crop((0,0,1440,1236)).save('rs1.jpg'); o.crop((0,1236,1440,2472)).save('rs2.jpg')
