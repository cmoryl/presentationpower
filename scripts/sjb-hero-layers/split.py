# Cuts a finished 2880x1237 Bowl key-art slide into four full-artboard layers that restack to the
# original picture: far background, artwork (burst + colour), people, and lettering/logos.
import sys, json, numpy as np, cv2
from PIL import Image
from rembg import remove, new_session
S = 1.44
CFG = {
 "vs":       ("08-vs-keyart.png",            [(1525,385,1715,570),(1295,580,1445,695),(1770,585,1925,695)]),
 "pregame":  ("10-pregame-el-gran-combo.png",[(1710,45,1940,240),(1460,270,1935,345)]),
 "halftime": ("09-halftime-myke-towers.png", [(1245,362,1605,650)]),
}
sess = new_session("birefnet-general-lite")
def feather(m, px): return cv2.GaussianBlur(m, (0,0), px)
def inpaint_lowres(img, mask, f=4, r=6):
    h,w = mask.shape; small = cv2.resize(img,(w//f,h//f),interpolation=cv2.INTER_AREA)
    sm = cv2.resize(mask,(w//f,h//f),interpolation=cv2.INTER_NEAREST)
    out = cv2.inpaint(small, (sm>0).astype(np.uint8)*255, r, cv2.INPAINT_TELEA)
    return cv2.resize(out,(w,h),interpolation=cv2.INTER_CUBIC)
def run(key):
    file, boxes = CFG[key]
    I = np.array(Image.open(file).convert("RGB")); H,W = I.shape[:2]; If = I.astype(np.float32)
    # lettering / logos by grabCut inside each box
    T = np.zeros((H,W),np.float32)
    for (x0,y0,x1,y1) in boxes:
        x0,y0,x1,y1 = [int(v*S) for v in (x0,y0,x1,y1)]
        pad=40; cx0,cy0,cx1,cy1 = max(0,x0-pad),max(0,y0-pad),min(W,x1+pad),min(H,y1+pad)
        crop = cv2.cvtColor(I[cy0:cy1,cx0:cx1],cv2.COLOR_RGB2BGR)
        gm = np.zeros(crop.shape[:2],np.uint8); bg=np.zeros((1,65),np.float64); fg=np.zeros((1,65),np.float64)
        cv2.grabCut(crop,gm,(x0-cx0,y0-cy0,x1-x0,y1-y0),bg,fg,6,cv2.GC_INIT_WITH_RECT)
        m = ((gm==1)|(gm==3)).astype(np.uint8)
        m = cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
        T[cy0:cy1,cx0:cx1] = np.maximum(T[cy0:cy1,cx0:cx1], m)
    Tm = feather(cv2.dilate(T,np.ones((5,5),np.uint8)),1.5)
    Thole = cv2.dilate((T>0).astype(np.uint8),np.ones((21,21),np.uint8))
    # people (cut from the picture with the lettering already lifted off)
    x0 = 1400
    noT = inpaint_lowres(I, Thole, f=2, r=5).astype(np.float32)
    k = feather(Thole.astype(np.float32),4)[...,None]; subj_rgb = If*(1-k)+noT*k
    sub = np.array(remove(Image.fromarray(np.clip(subj_rgb,0,255).astype(np.uint8)[:,x0:]), session=sess, only_mask=True)).astype(np.float32)/255
    P = np.zeros((H,W),np.float32); P[:,x0:] = sub
    # artwork without people or lettering
    hole = cv2.dilate(((P>0.05)|(Thole>0)).astype(np.uint8),np.ones((25,25),np.uint8))
    clean = inpaint_lowres(I, hole, f=6, r=8).astype(np.float32)
    clean = cv2.GaussianBlur(clean,(0,0),14)
    k = feather(hole.astype(np.float32),10)[...,None]; art_src = If*(1-k)+clean*k
    # far background: the photo, continued softly under the artwork
    xs = np.arange(W,dtype=np.float32)
    M = np.clip((xs-1560)/160,0,1)[None,:].repeat(H,0)
    far = cv2.GaussianBlur(inpaint_lowres(I,(M>0).astype(np.uint8),f=12,r=10).astype(np.float32),(0,0),45)
    B = If*(1-M[...,None]) + far*M[...,None]
    a1 = np.clip((xs-1300)/220,0,1)[None,:].repeat(H,0); a1 = a1*a1*(3-2*a1)
    C = np.where(a1[...,None]>0.02, (art_src-(1-a1[...,None])*B)/np.maximum(a1[...,None],0.02), art_src)
    def save(name, rgb, a=None):
        rgb = np.clip(rgb,0,255).astype(np.uint8)
        im = Image.fromarray(rgb) if a is None else Image.fromarray(np.dstack([rgb,(np.clip(a,0,1)*255).astype(np.uint8)]),"RGBA")
        im.save(f"out/{key}-{name}.webp", quality=88, method=6); return im
    b = save("background",B); a = save("artwork",C,a1); p = save("people",subj_rgb,P); t = save("lettering",If,Tm)
    stack = b.convert("RGBA")
    for l in (a,p,t): stack = Image.alpha_composite(stack,l)
    d = np.abs(np.array(stack.convert("RGB")).astype(int)-I.astype(int))
    print(key,"restack max diff",d.max(),"mean",round(d.mean(),2))
    stack.convert("RGB").save(f"out/{key}-restack.png")
    # review sheet on a checker
    chk = np.indices((H,W)).sum(0)//40%2; chk = np.dstack([np.where(chk,90,140)]*3).astype(np.uint8)
    sheet = Image.new("RGB",(W,H*3))
    for n,l in enumerate((a,p,t)):
        c = Image.fromarray(chk).convert("RGBA"); sheet.paste(Image.alpha_composite(c,l).convert("RGB"),(0,H*n))
    sheet.resize((W//2,H*3//2)).save(f"out/{key}-sheet.jpg",quality=85)
    b.resize((W//2,H//2)).save(f"out/{key}-bg.jpg")
for k in (sys.argv[1:] or CFG): run(k)
