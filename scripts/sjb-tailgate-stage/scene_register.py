"""Register each real print piece onto an AI-rendered stage scene and place the real artwork over the AI's copy.
AI never supplies the final logo or lettering: the real piece is perspective-warped (homography only) and takes
only the scene's low-frequency lighting. Usage: overlay.py scene.png out.jpg"""
import sys, json, cv2, numpy as np
scene=cv2.imread(sys.argv[1]); H,W=scene.shape[:2]
elev=cv2.imread('elevation.png'); boxes=json.load(open('boxes.json'))
sift=cv2.SIFT_create(nfeatures=0,contrastThreshold=0.02)
def feats(img,mask=None): return sift.detectAndCompute(cv2.cvtColor(img,cv2.COLOR_BGR2GRAY),mask)
def homog(k1,d1,k2,d2,thr=5.0,ratio=0.8):
    if d1 is None or d2 is None or len(k1)<4 or len(k2)<4: return None,0
    m=cv2.BFMatcher().knnMatch(d1,d2,k=2); good=[a for a,b in (p for p in m if len(p)==2) if a.distance<ratio*b.distance]
    if len(good)<8: return None,len(good)
    src=np.float32([k1[g.queryIdx].pt for g in good]); dst=np.float32([k2[g.trainIdx].pt for g in good])
    Hm,inl=cv2.findHomography(src,dst,cv2.RANSAC,thr)
    return Hm,int(inl.sum()) if inl is not None else 0
ks,ds=feats(scene)
ke,de=feats(elev)
HG,gi=homog(ke,de,ks,ds,thr=12.0)
print('facade inliers',gi)
out=scene.astype(np.float32); report={}
for n,(x,y,w,h) in sorted(boxes.items()):
    art=cv2.imread(f'piece-{n}.png',cv2.IMREAD_UNCHANGED); alpha=art[...,3] if art.shape[2]==4 else np.full(art.shape[:2],255,np.uint8)
    # features from the real piece (upscaled so small strips carry enough detail)
    s=2 if w<400 else 1
    big=cv2.resize(art[...,:3],None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    kp,dp=feats(big)
    for k in kp: k.pt=(k.pt[0]/s,k.pt[1]/s)
    # prediction from the whole-facade registration, then a guided per-piece match inside that area
    pq=cv2.perspectiveTransform(np.float32([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]).reshape(-1,1,2),HG).reshape(-1,2)
    c=pq.mean(0); grow=(pq-c)*1.35+c
    sel=[i for i,k in enumerate(ks) if cv2.pointPolygonTest(grow.astype(np.float32),k.pt,False)>=0]
    ok=None; tol=0.045*np.hypot(W,H)
    for r in (0.8,0.9):
        if len(sel)<8: break
        Hm,inl=homog(kp,dp,[ks[i] for i in sel],ds[sel],ratio=r)
        if Hm is None: continue
        q=cv2.perspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]).reshape(-1,1,2),Hm).reshape(-1,2)
        if inl>=10 and cv2.isContourConvex(q.astype(np.float32)) and np.abs(q-pq).max()<tol: ok=(inl,Hm,q); break
    if not ok: report[n]='NOT PLACED'; continue
    inl,Hm,q=ok
    warp=cv2.warpPerspective(art[...,:3],Hm,(W,H),flags=cv2.INTER_AREA if cv2.contourArea(q)<w*h else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    a=cv2.warpPerspective(alpha,Hm,(W,H),flags=cv2.INTER_LINEAR).astype(np.float32)/255
    a=cv2.erode(a,np.ones((3,3),np.uint8)); a=cv2.GaussianBlur(a,(0,0),1.0)
    # low-frequency lighting from the scene, applied to the real artwork
    sig=max(6,int(0.02*np.sqrt(cv2.contourArea(q))*4))
    la=cv2.GaussianBlur(cv2.cvtColor(out.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),sig)
    lw=cv2.GaussianBlur(cv2.cvtColor(warp.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),sig)
    shade=np.clip((la+8)/(lw+8),0.55,1.2)[...,None]
    placed=np.clip(warp*shade,0,255)
    out=out*(1-a[...,None])+placed*a[...,None]
    report[n]=f'inliers {inl:.0f}, quad {q.round().astype(int).tolist()}'
cv2.imwrite(sys.argv[2],out.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93])
for k,v in report.items(): print(k,v)
