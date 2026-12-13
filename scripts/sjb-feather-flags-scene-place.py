"""Place the three supplied feather-flag previews on the magenta flag faces at 24.5 x 105.5 in (1:4.306), never stretched."""
import sys,cv2,numpy as np
SPEC=105.5/24.5
s=cv2.imread(sys.argv[1]);out=sys.argv[2];arts=[cv2.imread(p) for p in sys.argv[3:6]]
hsv=cv2.cvtColor(s,cv2.COLOR_BGR2HSV);m=((hsv[:,:,0]>135)&(hsv[:,:,0]<170)&(hsv[:,:,1]>110)&(hsv[:,:,2]>90)).astype('uint8')*255
mo=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((25,25),'uint8'));n,l,st,_=cv2.connectedComponentsWithStats(mo);idx=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:3],key=lambda i:st[i,0]);assert len(idx)==3
placed=np.zeros(m.shape,'uint8');boxes=[]
for i,a in zip(idx,arts):
    x,y,w,h=st[i,:4];r=h/w;print('panel',w,h,'ratio %.3f spec %.3f'%(r,SPEC));assert abs(r/SPEC-1)<.08,r
    # cover the rendered face at the true ratio, anchored top-left (pole side)
    k=max(w,h/SPEC);W=int(round(k));H=int(round(k*SPEC));art=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA)
    W=min(W,s.shape[1]-x);H=min(H,s.shape[0]-y);art=art[:H,:W]
    v=hsv[y:y+H,x:x+W,2].astype(float);light=cv2.GaussianBlur(v,(0,0),30);light=np.clip(light/np.median(light),.82,1.06)
    s[y:y+H,x:x+W]=np.clip(art.astype(float)*light[:,:,None],0,255).astype('uint8');placed[y:y+H,x:x+W]=255;boxes.append((x,y,W,H,art))
# a puddle reflection of a placeholder becomes a dim mirror image of that flag's own artwork
for i in range(1,n):
    if i in idx or st[i,4]<1500: continue
    rx,ry,rw,rh=st[i,:4]
    for (x,y,W,H,art) in boxes:
        if abs(rx-x)<25 and ry>y+H:
            mir=cv2.flip(art,0);d=ry-(y+H);seg=mir[d:d+rh,:rw] if d+rh<=H else mir[:rh,:rw]
            seg=cv2.GaussianBlur(seg,(0,0),3).astype(float)*.42;hh,ww=seg.shape[:2]
            reg=(l[ry:ry+hh,rx:rx+ww]==i);tgt=s[ry:ry+hh,rx:rx+ww];tgt[reg]=seg[reg].astype('uint8');placed[ry:ry+hh,rx:rx+ww][reg]=255;print('reflection',rw,rh)
left=cv2.dilate(m,np.ones((5,5),'uint8'));left[placed>0]=0;print('leftover px',int((left>0).sum()))
if (left>0).any(): s=cv2.inpaint(s,left,4,cv2.INPAINT_TELEA)
cv2.imwrite(out,s,[cv2.IMWRITE_JPEG_QUALITY,93])
