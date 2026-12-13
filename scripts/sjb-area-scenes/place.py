# Places unchanged Bowl artwork onto the flat magenta target of each generated setting.
# Artwork is scaled uniformly (never stretched); any spare target area is filled with a plain ground.
import numpy as np, sys
from PIL import Image, ImageFilter
JOBS={ # key: (art, mode, ground, margin fraction, dim)
 "brand":("logo.png","contain",(255,255,255),0.10,0.97),
 "marketing":("m-set1-1080x1920-en.png","contain",(8,10,20),0,1),
 "app":("splash.png","cover",(0,0,0),0,1),
 "print":("gift.jpg","contain",(255,255,255),0.03,0.97),
 "creator-references":("coach.png","contain",(10,10,12),0,1),
 "creator-zone":("logo.png","contain",(255,255,255),0.14,0.96),
 "teams":("m-set2-1080x1920-en.png","contain",(4,6,14),0,1),
 "venue":("policies.png","contain",(255,255,255),0,0.95),
 "event-materials":("shirt.png","contain",(255,255,255),0.06,0.96),
 "share":("share.png","contain",(255,255,255),0,1),
}
def run(k):
    art,mode,ground,margin,dim=JOBS[k]
    sc=Image.open(f"gen/{k}.png").convert("RGB"); a=np.asarray(sc).astype(int)
    m=(a[...,0]>170)&(a[...,2]>170)&(a[...,1]<110)
    ys,xs=np.where(m); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    fill=m[y0:y1,x0:x1].mean(); assert fill>0.93, (k,fill)
    w,h=x1-x0,y1-y0
    im=Image.open(f"art/{art}"); 
    if im.mode!="RGBA": im=im.convert("RGBA")
    aw,ah=im.size; iw,ih=w*(1-2*margin),h*(1-2*margin)
    s=max(iw/aw,ih/ah) if mode=="cover" else min(iw/aw,ih/ah)
    if mode=="cover": assert abs((aw/ah)/(w/h)-1)<0.06,(k,aw/ah,w/h)
    nw,nh=round(aw*s),round(ah*s); assert abs((nw/nh)/(aw/ah)-1)<0.004
    im=im.resize((nw,nh),Image.LANCZOS)
    panel=Image.new("RGBA",(w,h),ground+(255,)); panel.alpha_composite(im,((w-nw)//2,(h-nh)//2)) if mode!="cover" else panel.paste(im,((w-nw)//2,(h-nh)//2))
    p=np.asarray(panel.convert("RGB")).astype(float)*dim
    # alpha: the magenta mask grown slightly to cover its fringe, soft edge
    mk=Image.fromarray((m*255).astype("uint8")).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.2))
    al=np.asarray(mk).astype(float)/255
    out=a.astype(float).copy(); X0,Y0=max(x0-4,0),max(y0-4,0)
    full=np.zeros_like(out); full[y0:y1,x0:x1]=p
    # extend panel edge pixels outward so the grown mask has colour to use
    fullim=Image.fromarray(full.astype("uint8")); 
    pad=np.asarray(Image.fromarray(np.pad(p,((6,6),(6,6),(0,0)),mode="edge").astype("uint8")))
    Y0,X0=y0-6,x0-6; H,W=out.shape[:2]
    ys0,xs0=max(Y0,0),max(X0,0); ye,xe=min(y1+6,H),min(x1+6,W)
    full[ys0:ye,xs0:xe]=pad[ys0-Y0:ye-Y0,xs0-X0:xe-X0]
    out=out*(1-al[...,None])+full*al[...,None]
    res=Image.fromarray(out.clip(0,255).astype("uint8"))
    H,W=out.shape[:2]; ch=round(W/1.6); top=(H-ch)//2
    assert y0>=top and y1<=top+ch,(k,"target cropped")
    res=res.crop((0,top,W,top+ch)).resize((1600,1000),Image.LANCZOS)
    res.save(f"out/sjb-area-{k}-scene-1600x1000.jpg",quality=88)  # fresh file: no source metadata carried
    r=np.asarray(res).astype(int); left=((r[...,0]>170)&(r[...,2]>170)&(r[...,1]<110)).sum()
    print(k,(w,h),round(w/h,3),"art",round(aw/ah,3),"fill",round(fill,3),"magenta left",left)
for k in (sys.argv[1:] or JOBS): run(k)
