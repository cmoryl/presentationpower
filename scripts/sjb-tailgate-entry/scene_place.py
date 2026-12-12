"""Place the final entry-area print files on the magenta placeholder panels of a rendered scene.
Each panel is found by colour, fitted with a four-corner quad and the real artwork is warped onto it;
people or objects in front of a panel stay in front. Prints each panel's measured width:height so the
scene can be checked against the print spec (header 16:3 = 5.33, barricade cover 7.5:3 = 2.5, portal 40:4 = 10).
Usage: place.py scene.png out.jpg header.png [barrier.png]"""
import sys, os, cv2, numpy as np
scene=cv2.imread(sys.argv[1]); H,W=scene.shape[:2]
import os
FIT=os.environ.get('FIT','1')=='1'
header=cv2.imread(sys.argv[3]); barrier=cv2.imread(sys.argv[4]) if len(sys.argv)>4 and sys.argv[4]!='-' else None
hsv=cv2.cvtColor(scene,cv2.COLOR_BGR2HSV)
m=((hsv[...,0]>138)&(hsv[...,0]<162)&(hsv[...,1]>170)&(hsv[...,2]>90)).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3) if os.environ.get('UNION')=='1' else (5,5),np.uint8))
if os.environ.get('UNION')=='1':   # one panel partly hidden by people: treat every placeholder pixel as the same panel
    lab=(m>0).astype(np.int32); n=2; st=np.zeros((2,5),np.int64); st[1,4]=int((m>0).sum())
else: n,lab,st,_=cv2.connectedComponentsWithStats(m)
out=scene.astype(np.float32); V=hsv[...,2].astype(np.float32)
panels=[]
for i in range(1,n):
    if st[i,4]<0.0025*W*H: continue
    comp=(lab==i).astype(np.uint8)*255
    solid=cv2.morphologyEx(comp,cv2.MORPH_CLOSE,np.ones((41,41),np.uint8))
    c=max(cv2.findContours(solid,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)[0],key=cv2.contourArea)
    hull=cv2.convexHull(c); q=None
    for e in np.linspace(0.01,0.08,15):
        a=cv2.approxPolyDP(hull,e*cv2.arcLength(hull,True),True)
        if len(a)==4: q=a.reshape(4,2).astype(np.float32); break
    if q is None: q=cv2.boxPoints(cv2.minAreaRect(hull)).astype(np.float32)
    s=q.sum(1); d=q[:,0]-q[:,1]
    q=np.float32([q[s.argmin()],q[d.argmax()],q[s.argmax()],q[d.argmin()]])   # TL TR BR BL
    w=(np.linalg.norm(q[1]-q[0])+np.linalg.norm(q[2]-q[3]))/2; h=(np.linalg.norm(q[3]-q[0])+np.linalg.norm(q[2]-q[1]))/2
    panels.append((w/h,q,comp,st[i,4]))
big=max(panels,key=lambda p:p[3] if barrier is None else p[0])
for ar,q,comp,area in panels:
    art=header if (barrier is None or q is big[1]) else barrier
    ah,aw=art.shape[:2]
    grow=None
    if FIT:
        r=ar/(aw/ah)
        if r>1.1:      # panel rendered too thin: restore the spec height about its centre line (covers the truss chords, as a hung banner does)
            k=r; c0=(q[0]+q[3])/2; c1=(q[1]+q[2])/2
            q=np.float32([c0+(q[0]-c0)*k,c1+(q[1]-c1)*k,c1+(q[2]-c1)*k,c0+(q[3]-c0)*k]); grow=q
        elif r>1:      # slightly too wide: pad the artwork left/right with its own edge colour
            p=int(round((r-1)*aw/2)); art=cv2.copyMakeBorder(art,0,0,p,p,cv2.BORDER_REPLICATE)
        else:          # slightly too tall: pad top/bottom
            p=int(round((1/r-1)*ah/2)); art=cv2.copyMakeBorder(art,p,p,0,0,cv2.BORDER_REPLICATE)
        ah,aw=art.shape[:2]
    Hm=cv2.getPerspectiveTransform(np.float32([[0,0],[aw,0],[aw,ah],[0,ah]]),q)
    warp=cv2.warpPerspective(art,Hm,(W,H),flags=cv2.INTER_AREA if aw>W else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    a=cv2.dilate(comp,np.ones((9,9),np.uint8)); 
    if grow is not None:
        g=np.zeros((H,W),np.uint8); cv2.fillConvexPoly(g,grow.astype(np.int32),255); a=cv2.max(a,g)
    a=cv2.GaussianBlur(a,(0,0),1.2).astype(np.float32)/255
    # light falling on the placeholder -> same light on the print
    med=np.median(V[comp>0]); sh=cv2.GaussianBlur(np.where(comp>0,V,med).astype(np.float32),(0,0),25)/med
    out=out*(1-a[...,None])+np.clip(warp*np.clip(sh,0.7,1.1)[...,None],0,255)*a[...,None]
    print('placed','rendered w:h',round(float(ar),2),'drawn w:h',round(float((np.linalg.norm(q[1]-q[0])+np.linalg.norm(q[2]-q[3]))/(np.linalg.norm(q[3]-q[0])+np.linalg.norm(q[2]-q[1]))),2),'quad',q.astype(int).tolist())
cv2.imwrite(sys.argv[2],out.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93])
