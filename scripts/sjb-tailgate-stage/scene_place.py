"""Spec-true placement: every hung piece is drawn at ONE scale (px per foot taken from the 32 ft lower front),
so the four strips and both pennants are exactly 20 ft long and 20 in / 7 ft wide relative to the 32 x 5 ft front.
The real print artwork is placed; the scene only supplies low-frequency lighting. Usage: place.py scene.png out.jpg"""
import sys, json, re, cv2, numpy as np
scene=cv2.imread(sys.argv[1]); H,W=scene.shape[:2]
Q={}
for l in open('front-quads.txt'):
    m=re.match(r'(\d\d) inliers \d+, quad (.*)',l)
    if m: Q[m.group(1)]=np.float32(json.loads(m.group(2)))
f=Q['07']; S=((f[1,0]-f[0,0])+(f[2,0]-f[3,0]))/2/32.0   # px per foot
ground=(f[2,1]+f[3,1])/2; fcx=f[:,0].mean()
top=np.mean([Q[n][:2,1].mean() for n in ('05','06')])       # hang line under the roof beam
SIZE={'01':(20/12,20),'02':(20/12,20),'03':(20/12,20),'04':(20/12,20),'05':(7,20),'06':(7,20)}
quads={}
for n,(wf,hf) in SIZE.items():
    cx=Q[n][:,0].mean(); w=wf*S; h=hf*S
    quads[n]=np.float32([[cx-w/2,top],[cx+w/2,top],[cx+w/2,top+h],[cx-w/2,top+h]])
quads['07']=np.float32([[fcx-16*S,ground-5*S],[fcx+16*S,ground-5*S],[fcx+16*S,ground],[fcx-16*S,ground]])
b=Q['08']; bcx=b[:,0].mean(); bcy=b[:,1].mean(); bh=7*S; bw=85.8/12*S
quads['08']=np.float32([[bcx-bw/2,bcy-bh/2],[bcx+bw/2,bcy-bh/2],[bcx+bw/2,bcy+bh/2],[bcx-bw/2,bcy+bh/2]])
out=scene.astype(np.float32)
for n in ('01','04','02','03','05','06','07','08'):
    q=quads[n]; art=cv2.imread(f'piece-{n}.png',cv2.IMREAD_UNCHANGED); h,w=art.shape[:2]
    # re-cut from the full-size preview for sharpness is not needed: pieces are already above scene scale
    Hm=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),q)
    warp=cv2.warpPerspective(art[...,:3],Hm,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    a=cv2.warpPerspective(art[...,3],Hm,(W,H),flags=cv2.INTER_LINEAR).astype(np.float32)/255
    a=cv2.GaussianBlur(a,(0,0),0.8)
    sig=max(6,int(0.08*np.sqrt(cv2.contourArea(q))))
    la=cv2.GaussianBlur(cv2.cvtColor(scene,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),sig)
    lw=cv2.GaussianBlur(cv2.cvtColor(warp.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),sig)
    shade=np.clip((la+8)/(lw+8),0.6,1.15)[...,None]
    out=out*(1-a[...,None])+np.clip(warp*shade,0,255)*a[...,None]
    print(n,'ft:',round((q[1,0]-q[0,0])/S,2),'x',round((q[2,1]-q[1,1])/S,2),'top',int(q[0,1]),'bottom',int(q[2,1]))
print('px/ft',round(S,2),'ground',ground)
cv2.imwrite(sys.argv[2],out.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,92])
