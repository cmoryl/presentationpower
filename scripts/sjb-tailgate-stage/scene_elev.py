from PIL import Image, ImageDraw
import numpy as np, json
P=40  # px per foot
ft=lambda v:int(round(v*P))
N={'01':'01_Strip-Outer-LEFT_TRANSPERFECT_20in-x-20ft','02':'02_Strip-Inner-LEFT_SJB-sky_20in-x-20ft','03':'03_Strip-Inner-RIGHT_SJB-sky_20in-x-20ft','04':'04_Strip-Outer-RIGHT_TRANSPERFECT_20in-x-20ft','05':'05_Pennant-LEFT_South-Alabama_7ft-x-20ft','06':'06_Pennant-RIGHT_Fresno-State_7ft-x-20ft','07':'07_Lower-Front_32ft-x-5ft','08':'08_Top-Badge_7ft-high-die-cut'}
SIZE={'01':(20,240,1),'02':(20,240,1),'03':(20,240,1),'04':(20,240,1),'05':(84,240,1),'06':(84,240,1),'07':(384,60,1),'08':(85.8,84,.5)}
def piece(n):
    im=Image.open(N[n]+'.png').convert('RGB'); w,h,b=SIZE[n]
    px=im.width/(w+2*b); c=int(round(b*px))
    im=im.crop((c,c,im.width-c,im.height-c)).convert('RGBA')
    if n in('05','06','08'):
        from PIL import ImageDraw as D
        a=np.asarray(im).copy(); rgb=Image.fromarray(a[...,:3])
        m=Image.new('L',rgb.size,0)
        # flood the white outside the die-cut from all four corners
        work=rgb.copy()
        for xy in [(0,0),(rgb.width-1,0),(0,rgb.height-1),(rgb.width-1,rgb.height-1),(rgb.width//2,0),(rgb.width//2,rgb.height-1),(0,rgb.height//2),(rgb.width-1,rgb.height//2)]:
            if sum(work.getpixel(xy))>740: D.floodfill(work,xy,(255,0,255),thresh=30)
        w_=np.asarray(work); out=(w_[...,0]==255)&(w_[...,1]==0)&(w_[...,2]==255)
        a[...,3]=np.where(out,0,255); im=Image.fromarray(a)
    return im.resize((ft(w/12),ft(h/12)),Image.LANCZOS)
M=4; W=ft(58+2*M); H=ft(34); base=ft(30.5)
im=Image.new('RGB',(W,H),(196,204,214)); d=ImageDraw.Draw(im)
d.rectangle([0,base,W,H],fill=(120,120,118))
X=lambda v:ft(M+v); Y=lambda top:base-ft(top)
G=(70,74,80)
# truss towers and roof beam
for x in (1.9,10.3,12.9,44.4,47.0,55.4): d.rectangle([X(x),Y(22),X(x+.7),base],fill=G)
d.rectangle([X(-.3),Y(23),X(58.3),Y(20.2)],fill=G)
# stage deck + dark upstage + LED screen
d.rectangle([X(13),Y(20),X(45),Y(5)],fill=(22,24,30))
d.rectangle([X(21),Y(16.5),X(37),Y(8)],fill=(8,10,16)); d.rectangle([X(21.2),Y(16.3),X(36.8),Y(8.2)],outline=(60,70,90),width=3)
place={'01':(0,20),'05':(3,20),'02':(11.33,20),'07':(13,5),'03':(45,20),'06':(48,20),'04':(56.33,20)}
boxes={}
for n,(x,top) in place.items():
    p=piece(n); im.paste(p,(X(x),Y(top)),p); boxes[n]=[X(x),Y(top),p.width,p.height]; p.save(f'piece-{n}.png')
b=piece('08'); bx=X(29)-b.width//2; im.paste(b,(bx,Y(27.2)),b); boxes['08']=[bx,Y(27.2),b.width,b.height]; b.save('piece-08.png')
im.save('elevation.png'); json.dump(boxes,open('boxes.json','w')); print(im.size,boxes)
