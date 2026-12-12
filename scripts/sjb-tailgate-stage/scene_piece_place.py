"""Place one final Tailgate stage piece on the magenta placeholder of its own rendered scene.
The placeholder's bounding box sets the position; the artwork keeps its own proportions (never stretched):
height follows the rendered placeholder, width follows the print spec, centred. Die-cut pieces keep their cut
outline; leftover placeholder colour is filled from the surroundings. Prints rendered vs spec width:height.
Usage: scene_piece_place.py scene.png art.png out.jpg"""
import sys, cv2, numpy as np
scene=cv2.imread(sys.argv[1]); art=cv2.imread(sys.argv[2],cv2.IMREAD_UNCHANGED); H,W=scene.shape[:2]
hsv=cv2.cvtColor(scene,cv2.COLOR_BGR2HSV); V=hsv[...,2].astype(np.float32)
m=((hsv[...,0]>135)&(hsv[...,0]<165)&(hsv[...,1]>150)&(hsv[...,2]>80)).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(m); i=1+int(np.argmax(st[1:,4])); comp=(lab==i).astype(np.uint8)*255
x,y,w,h=st[i,:4]; ah,aw=art.shape[:2]; spec=aw/ah
if spec<1: nh=h; nw=h*spec          # hung pieces: length is the truth
else: nw=w; nh=w/spec               # wide pieces: width is the truth
cx=x+w/2; x0=cx-nw/2; y0=y if spec<1 else y+h-nh
q=np.float32([[x0,y0],[x0+nw,y0],[x0+nw,y0+nh],[x0,y0+nh]])
Hm=cv2.getPerspectiveTransform(np.float32([[0,0],[aw,0],[aw,ah],[0,ah]]),q)
fl=cv2.INTER_AREA if aw>nw else cv2.INTER_CUBIC
warp=cv2.warpPerspective(art[...,:3],Hm,(W,H),flags=fl,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
a=cv2.warpPerspective(art[...,3],Hm,(W,H),flags=cv2.INTER_LINEAR).astype(np.float32)/255
# anything left of the placeholder outside the artwork is filled from its surroundings
wide=((hsv[...,0]>122)&(hsv[...,0]<176)&(hsv[...,1]>45)&(hsv[...,2]>60)).astype(np.uint8)*255   # soft edges of the placeholder
near=cv2.dilate(m,np.ones((45,45),np.uint8)); allm=cv2.dilate(cv2.bitwise_and(wide,near),np.ones((9,9),np.uint8)); left=((allm>0)&(a<0.5)).astype(np.uint8)*255
base=cv2.inpaint(scene,allm,7,cv2.INPAINT_TELEA)   # fill the whole placeholder so no placeholder colour bleeds into the fill
med=np.median(V[comp>0]); sh=cv2.GaussianBlur(np.where(comp>0,V,med).astype(np.float32),(0,0),30)/med
a=cv2.GaussianBlur(a,(0,0),1.0)
out=base.astype(np.float32)*(1-a[...,None])+np.clip(warp*np.clip(sh,0.72,1.08)[...,None],0,255)*a[...,None]
cv2.imwrite(sys.argv[3],out.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93])
print('rendered w:h',round(w/h,3),'spec',round(spec,3),'drawn',round(nw/nh,3),'box',[int(x),int(y),int(w),int(h)],'leftover px',int((left>0).sum()))
