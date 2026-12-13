import cv2, numpy as np, sys
def mag(s):
    h=cv2.cvtColor(s,cv2.COLOR_BGR2HSV); return ((h[...,0]>132)&(h[...,0]<172)&(h[...,1]>120)&(h[...,2]>120)).astype('uint8')*255
def panels(k, arts, ground=(255,255,255), margin=0.0, dim=1.0):
    s=cv2.imread(f'gen/{k}.png'); m=mag(s); mo=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((15,15),'uint8'))
    n,l,st,_=cv2.connectedComponentsWithStats(mo); idx=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:len(arts)],key=lambda i:st[i,0])
    res=s.astype(float)
    for i,a in zip(idx,arts):
        x,y,w,h=st[i,:4]; fill=st[i,4]/(w*h); assert fill>0.95,(k,fill)
        art=cv2.imread(a,cv2.IMREAD_UNCHANGED); ah,aw=art.shape[:2]
        sc=min(w*(1-2*margin)/aw,h*(1-2*margin)/ah); nw,nh=round(aw*sc),round(ah*sc); assert abs((nw/nh)/(aw/ah)-1)<0.005
        art=cv2.resize(art,(nw,nh),interpolation=cv2.INTER_AREA).astype(float)
        p=np.zeros((h,w,3)); p[:]=ground; ox,oy=(w-nw)//2,(h-nh)//2
        if art.shape[2]==4:
            al=art[...,3:]/255; p[oy:oy+nh,ox:ox+nw]=p[oy:oy+nh,ox:ox+nw]*(1-al)+art[...,:3]*al
        else: p[oy:oy+nh,ox:ox+nw]=art
        print(k,'slot',w,h,round(w/h,3),'art',round(aw/ah,3),'fill',round(fill,3))
        pad=8; pp=np.pad(p*dim,((pad,pad),(pad,pad),(0,0)),mode='edge'); Y,X=y-pad,x-pad
        shape=cv2.dilate(((l==i)|(m>0)).astype('uint8')[Y:Y+h+2*pad,X:X+w+2*pad]*255,np.ones((7,7),'uint8'))
        al=cv2.GaussianBlur(shape,(0,0),1.2).astype(float)[...,None]/255
        res[Y:Y+h+2*pad,X:X+w+2*pad]=res[Y:Y+h+2*pad,X:X+w+2*pad]*(1-al)+pp*al
    out=np.clip(res,0,255).astype('uint8'); lm=cv2.dilate(mag(out),np.ones((5,5),'uint8'))
    if lm.any(): out=cv2.inpaint(out,lm,4,cv2.INPAINT_TELEA)
    print(k,'magenta left',int((mag(out)>0).sum())); return out
def finish(img,name):
    h,w=img.shape[:2]; tw=round(h*2880/1237)
    if tw<=w: img=img[:, (w-tw)//2:(w-tw)//2+tw]
    else: th=round(w*1237/2880); img=img[(h-th)//2:(h-th)//2+th]
    img=cv2.resize(img,(2880,1237),interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'out/{name}.webp',img,[cv2.IMWRITE_WEBP_QUALITY,88])
def tailgate():
    g=cv2.imread('gen/tailgate.png'); o=cv2.imread('stage-Blue-hour.jpg')
    sift=cv2.SIFT_create(6000); k1,d1=sift.detectAndCompute(cv2.cvtColor(o,cv2.COLOR_BGR2GRAY),None); k2,d2=sift.detectAndCompute(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY),None)
    mt=[a for a,b in cv2.BFMatcher().knnMatch(d1,d2,k=2) if a.distance<0.7*b.distance]
    M,inl=cv2.estimateAffinePartial2D(np.float32([k1[m.queryIdx].pt for m in mt]),np.float32([k2[m.trainIdx].pt for m in mt]),ransacReprojThreshold=3)
    print('tailgate matches',len(mt),'inliers',int(inl.sum()),'scale',round(float(np.hypot(M[0,0],M[0,1])),4),'rot',round(float(np.degrees(np.arctan2(M[1,0],M[0,0]))),3))
    H,W=g.shape[:2]; w=cv2.warpAffine(o,M,(W,H),flags=cv2.INTER_AREA)
    oh,ow=o.shape[:2]; mk=np.zeros((oh,ow),'uint8'); mk[int(oh*.02):int(oh*.86),int(ow*.03):int(ow*.97)]=255
    mk=cv2.GaussianBlur(cv2.warpAffine(mk,M,(W,H)),(0,0),18).astype(float)[...,None]/255
    return np.clip(g*(1-mk)+w*mk,0,255).astype('uint8')
A='/tmp/areas/art/'
finish(panels('merch',['list1.jpg','list2.jpg'],dim=0.97),'merch')
finish(panels('creator',[A+'logo.png'],margin=0.1,dim=0.96),'creator')
finish(cv2.imread('out/beach-full.jpg'),'beach')
finish(cv2.imread('gen/gameday.png'),'gameday')
finish(tailgate(),'tailgate')
