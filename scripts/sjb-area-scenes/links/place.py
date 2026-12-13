# Places unchanged Bowl artwork onto the flat magenta target of each generated setting.
# Artwork is scaled uniformly (never stretched); any spare target area is filled with a plain ground.
import numpy as np, sys
from PIL import Image, ImageFilter
A="/tmp/areas/gen/"; G="/tmp/sub/gen/"; R="/tmp/sub/art/"; S="/tmp/sub/shots/"
W=(255,255,255); K=(6,8,16)
JOBS={ # key: (setting, art, mode, ground, margin fraction, dim)
 "billboards":(G+"billboard.png",R+"billboard.png","contain",K,0,1),
 "event-signs":(G+"sign.png",R+"sign.png","contain",W,0,0.97),
 "sonesta-screen":(G+"sonesta.png",R+"sonesta.png","contain",K,0,1),
 "posters":(G+"poster.png",R+"poster.png","contain",W,0,0.96),
 "flyers":(G+"flyer.png",R+"flyer.png","contain",W,0,0.97),
 "tabletop":(G+"tabletop.png",R+"tabletop.png","contain",W,0,0.96),
 "napkins":(G+"napkin.png",R+"napkin.png","contain",W,0,0.96),
 "team-trifold":(G+"trifold.png",R+"trifold.jpg","contain",W,0,0.97),
 "app-cover":(G+"tablet.png","/tmp/areas/art/cover.png","contain",K,0,1),
 "team-south-alabama":(A+"teams.png",R+"sa-story.jpg","contain",K,0,1),
 "team-fresno-state":(A+"teams.png",R+"fs-story.jpg","contain",K,0,1),
 "player-cards":(A+"marketing.png",R+"sa-feed.jpg","contain",K,0,1),
 "gift-certificates":(A+"print.png",R+"gift50.jpg","contain",W,0.03,0.97),
 "brand-guide":(A+"share.png",S+"guide.png","contain",W,0,1),
 "single-colour":(G+"tablet.png",S+"single.png","contain",W,0,1),
 "designer-files":(A+"creator-references.png",S+"designer.png","contain",W,0,1),
 "master-assets":(A+"share.png",S+"assets.png","contain",W,0,1),
 "sponsor-ticketera":(G+"tablet.png",S+"ticketera.png","contain",W,0,1),
 "sponsor-share-com":(G+"tablet.png",S+"sharecom.png","contain",W,0,1),
 "social-sets":(A+"creator-references.png",S+"social-sets.png","contain",W,0,1),
 "ready-to-post":(G+"tablet.png",S+"ready.png","contain",W,0,1),
 "team-reveals":(A+"share.png",S+"reveals.png","contain",W,0,1),
 "frame-overlays":(G+"tablet.png",S+"overlays.png","contain",W,0,1),
 "ad-sizes":(A+"creator-references.png",S+"ads.png","contain",W,0,1),
 "email-banners":(A+"share.png",S+"email.png","contain",W,0,1),
 "share-designer":(G+"tablet.png",S+"sh-designer.png","contain",W,0,1),
 "share-social":(A+"share.png",S+"sh-social.png","contain",W,0,1),
 "share-app":(G+"tablet.png",S+"sh-app.png","contain",W,0,1),
 "share-billboards":(A+"creator-references.png",S+"sh-billboards.png","contain",W,0,1),
 "share-assets":(A+"share.png",S+"sh-assets.png","contain",W,0,1),
}
def run(k):
    setting,art,mode,ground,margin,dim=JOBS[k]
    sc=Image.open(setting).convert("RGB"); a=np.asarray(sc).astype(int)
    m=(a[...,0]>170)&(a[...,2]>170)&(a[...,1]<110)
    ys,xs=np.where(m); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    fill=m[y0:y1,x0:x1].mean(); assert fill>0.93, (k,fill)
    w,h=x1-x0,y1-y0
    im=Image.open(art); 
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
    top=max(0,min(top,y0-6,H-ch)) if y0<top+6 else min(H-ch,max(top,y1+6-ch))
    assert y0>=top and y1<=top+ch,(k,"target cropped",y0,y1,top,ch)
    res=res.crop((0,top,W,top+ch)).resize((1600,1000),Image.LANCZOS)
    res.save(f"out/sjb-area-link-{k}-scene-1600x1000.jpg",quality=88)  # fresh file: no source metadata carried
    r=np.asarray(res).astype(int); left=((r[...,0]>170)&(r[...,2]>170)&(r[...,1]<110)).sum()
    print(k,(w,h),round(w/h,3),"art",round(aw/ah,3),"fill",round(fill,3),"magenta left",left)
for k in (sys.argv[1:] or JOBS): run(k)
