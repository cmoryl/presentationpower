"""Composite unchanged square backdrop art onto a generated square placeholder; never regenerate logos."""
import sys,cv2,numpy as np
s=cv2.imread(sys.argv[1]);a=cv2.imread(sys.argv[2]);h,w=s.shape[:2];hsv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV);m=((hsv[:,:,0]>135)&(hsv[:,:,0]<165)&(hsv[:,:,1]>130)&(hsv[:,:,2]>100)).astype('uint8')*255
n,l,st,_=cv2.connectedComponentsWithStats(m);assert n>1;i=1+np.argmax(st[1:,4]);x,y,pw,ph=st[i,:4];assert abs(pw/ph-1)<.06,(pw,ph)
# Restore a true square within the observed fabric face, preserving source aspect and complete artwork.
side=min(pw,ph);x+=int((pw-side)/2);y+=int((ph-side)/2);art=cv2.resize(a,(side,side),interpolation=cv2.INTER_AREA);roi=s[y:y+side,x:x+side];v=cv2.cvtColor(roi,cv2.COLOR_BGR2HSV)[:,:,2].astype(float);light=cv2.GaussianBlur(v,(0,0),25);light=np.clip(light/np.median(light),.86,1.05)
s[y:y+side,x:x+side]=np.clip(art.astype(float)*light[:,:,None],0,255).astype('uint8')
# Remove remaining thin magenta edge and floor reflection using neutral luminance, never affect artwork.
mask=m.copy();mask[y:y+side,x:x+side]=0;gray=cv2.cvtColor(s,cv2.COLOR_BGR2GRAY);s[mask>0]=np.stack([gray[mask>0]]*3,axis=1)
cv2.imwrite(sys.argv[3],s,[cv2.IMWRITE_JPEG_QUALITY,94]);print('square art',a.shape,'panel',pw,ph,'placed',side,side,'output',w,h)
