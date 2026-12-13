"""Place the three supplied feather-flag previews on the magenta feather-shaped faces.
The artwork is scaled once to the 24.5 x 105.5 in page (1:4.306), never stretched; the feather outline only trims it."""
import sys,cv2,numpy as np
SPEC=105.5/24.5
s=cv2.imread(sys.argv[1]);out=sys.argv[2];arts=[cv2.imread(p) for p in sys.argv[3:6]]
hsv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV);m=((hsv[:,:,0]>132)&(hsv[:,:,0]<172)&(hsv[:,:,1]>90)&(hsv[:,:,2]>80)).astype('uint8')*255
mo=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((21,21),'uint8'));n,l,st,_=cv2.connectedComponentsWithStats(mo)
idx=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:3],key=lambda i:st[i,0]);assert len(idx)==3
res=s.astype(float);cover=np.zeros(m.shape,'uint8')
for i,a in zip(idx,arts):
    x,y,w,h=st[i,:4];r=h/w;print('face',w,h,'ratio %.3f spec %.3f'%(r,SPEC));assert abs(r/SPEC-1)<.08,r
    k=max(w,h/SPEC);W=int(round(k));H=int(round(k*SPEC));art=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA)
    W=min(W,s.shape[1]-x);H=min(H,s.shape[0]-y);art=art[:H,:W].astype(float)
    shape=cv2.dilate(((l[y:y+H,x:x+W]==i)|(m[y:y+H,x:x+W]>0)).astype('uint8')*255,np.ones((5,5),'uint8'))
    alpha=cv2.GaussianBlur(shape,(0,0),1.2).astype(float)[:,:,None]/255
    v=hsv[y:y+H,x:x+W,2].astype(float);light=cv2.GaussianBlur(v,(0,0),30);light=np.clip(light/np.median(light[shape>0]),.8,1.06)[:,:,None]
    res[y:y+H,x:x+W]=res[y:y+H,x:x+W]*(1-alpha)+np.clip(art*light,0,255)*alpha;cover[y:y+H,x:x+W]=shape
s=np.clip(res,0,255).astype('uint8');left=cv2.dilate(m,np.ones((5,5),'uint8'));left[cover>0]=0;print('leftover px',int((left>0).sum()))
if (left>0).any(): s=cv2.inpaint(s,left,4,cv2.INPAINT_TELEA)
cv2.imwrite(out,s,[cv2.IMWRITE_JPEG_QUALITY,93])
