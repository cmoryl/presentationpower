"""To-scale front elevations, one per final Tailgate stage piece, with the piece as a flat magenta placeholder.
Also writes art-NN.png: the print preview trimmed of bleed, die-cut pieces with a transparent outside."""
from PIL import Image, ImageDraw
import numpy as np
S='/tmp/stage/'
N={'01':'01_Strip-Outer-LEFT_TRANSPERFECT_20in-x-20ft','02':'02_Strip-Inner-LEFT_SJB-sky_20in-x-20ft','05':'05_Pennant-LEFT_South-Alabama_7ft-x-20ft','06':'06_Pennant-RIGHT_Fresno-State_7ft-x-20ft','07':'07_Lower-Front_32ft-x-5ft','08':'08_Top-Badge_7ft-high-die-cut'}
SIZE={'01':(20,240,1),'02':(20,240,1),'05':(84,240,1),'06':(84,240,1),'07':(384,60,1),'08':(85.8,84,.5)}
MAG=(255,0,255); G=(72,76,82); SKY=(196,204,214); GR=(122,122,120); DK=(20,22,28)
def art(n):
    im=Image.open(S+N[n]+'.png').convert('RGB'); w,h,b=SIZE[n]
    px=im.width/(w+2*b); c=int(round(b*px)); im=im.crop((c,c,im.width-c,im.height-c)).convert('RGBA')
    if n in('05','06','08'):
        a=np.asarray(im).copy(); work=Image.fromarray(a[...,:3])
        for xy in [(0,0),(work.width-1,0),(0,work.height-1),(work.width-1,work.height-1),(work.width//2,0),(work.width//2,work.height-1),(0,work.height//2),(work.width-1,work.height//2)]:
            if sum(work.getpixel(xy))>740: ImageDraw.floodfill(work,xy,MAG,thresh=30)
        w_=np.asarray(work); out=(w_[...,0]==255)&(w_[...,1]==0)&(w_[...,2]==255)
        a[...,3]=np.where(out,0,255); im=Image.fromarray(a)
    im.save(f'art-{n}.png'); return im
def ph(n,P):
    a=art(n); w,h,_=SIZE[n]; a=a.resize((int(round(w/12*P)),int(round(h/12*P))),Image.LANCZOS)
    m=Image.new('RGBA',a.size,MAG+(255,)); m.putalpha(a.split()[3].point(lambda v:255 if v>127 else 0)); return m
def truss(d,x0,y0,x1,y1,P):
    d.rectangle([x0,y0,x1,y1],fill=G)
def canvas(W,H,P,gnd):
    im=Image.new('RGB',(W,H),SKY); d=ImageDraw.Draw(im); base=H-int(gnd*P); d.rectangle([0,base,W,H],fill=GR); return im,d,base
def strip(n,name,deck_side):
    P=112; W,H=1536,2752; im,d,base=canvas(W,H,P,1.7); f=lambda v:int(round(v*P))
    cx=W//2-f(1.2) if deck_side=='R' else W//2
    d.rectangle([0,base-f(23.4),W,base-f(21)],fill=G)                       # roof beam
    d.rectangle([cx-f(1.15),base-f(21),cx+f(1.15),base],fill=G)              # tower
    if deck_side=='R':
        d.rectangle([cx+f(1.15),base-f(21),W,base-f(5)],fill=DK); d.rectangle([cx+f(1.15),base-f(5),W,base],fill=(34,36,42))
    p=ph(n,P); im.paste(p,(cx-p.width//2,base-f(21)),p); im.save(name)
def pennant(n,name):
    P=112; W,H=1536,2752; im,d,base=canvas(W,H,P,1.7); f=lambda v:int(round(v*P)); cx=W//2
    d.rectangle([0,base-f(23.4),W,base-f(21)],fill=G)
    for x in (-4.9,4.2): d.rectangle([cx+f(x),base-f(21),cx+f(x+.7),base],fill=G)
    p=ph(n,P); im.paste(p,(cx-p.width//2,base-f(21)),p); im.save(name)
def front():
    P=72; W,H=2752,1536; im,d,base=canvas(W,H,P,3.2); f=lambda v:int(round(v*P)); cx=W//2
    d.rectangle([cx-f(16),0,cx+f(16),base-f(5)],fill=DK)                     # upstage
    d.rectangle([cx-f(8),base-f(16.5),cx+f(8),base-f(8)],fill=(8,10,16)); d.rectangle([cx-f(7.8),base-f(16.3),cx+f(7.8),base-f(8.2)],outline=(60,70,90),width=3)
    for x in (-17.6,16.2): d.rectangle([cx+f(x),0,cx+f(x+1.4),base],fill=G)
    d.rectangle([cx-f(16),base-f(5.25),cx+f(16),base-f(5)],fill=(90,92,96))  # deck edge
    p=ph('07',P); im.paste(p,(cx-p.width//2,base-f(5)),p); im.save('elev-07.png')
def badge():
    P=128; W,H=2752,1536; im=Image.new('RGB',(W,H),SKY); d=ImageDraw.Draw(im); f=lambda v:int(round(v*P)); cx=W//2
    by=H-f(1.6)                                                             # beam underside
    d.rectangle([0,by-f(2.8),W,by],fill=G); d.rectangle([0,by,W,H],fill=DK)
    for x in (-9.5,8.8): d.rectangle([cx+f(x),by,cx+f(x+.7),H],fill=G)
    p=ph('08',P); im.paste(p,(cx-p.width//2,by-f(7)-f(.2)),p); im.save('elev-08.png')
strip('01','elev-01.png','N'); strip('02','elev-02.png','R'); pennant('05','elev-05.png'); pennant('06','elev-06.png'); front(); badge()
