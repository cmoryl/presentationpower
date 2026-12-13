"""To-scale guide: three feather (beach) flags, 24.5 x 105.5 in each, curved top and tapered bottom, flat magenta faces."""
from PIL import Image, ImageDraw
import math
W,H=2752,1536; PX=104; S=3
im=Image.new('RGB',(W*S,H*S),(205,214,222)); d=ImageDraw.Draw(im)
gy=1440; d.rectangle([0,gy*S,W*S,H*S],fill=(150,150,150))
fw=24.5/12*PX; fh=105.5/12*PX; gap=2.0*PX
def outline(x0,y0):
    pts=[]
    # top: pole arcs up from the left edge, over the peak and down to the outer edge
    for t in range(0,41):
        a=t/40; x=a*fw; y=0.42*fw*(1-math.sin(math.pi*a*0.62)/math.sin(math.pi*0.62*0.806)) if a<0.806 else 0.42*fw*0+ (a-0.806)/0.194*0.55*fw*((a-0.806)/0.194)
        pts.append((x0+x,y0+max(0,y)))
    pts.append((x0+fw,y0+fh-1.75*fw))            # outer edge runs down
    for t in range(1,41):                         # bottom tapers back in to the pole
        a=t/40; pts.append((x0+fw*(1-a)**0.0+ -fw*(a**1.6), y0+fh-1.75*fw+1.75*fw*a**0.85))
    return pts
for cx in (W/2-5.4*PX, W/2, W/2+5.4*PX):
    x0=cx-fw/2; y0=gy-gap-fh; pts=outline(x0,y0)
    top=pts[:41]
    d.line([(p[0]*S-4*S,p[1]*S-4*S) for p in top],fill=(25,25,25),width=6*S)   # curved pole tip
    d.rectangle([(x0-7)*S,(y0+0.42*fw)*S,(x0-1)*S,gy*S],fill=(25,25,25))        # pole
    d.rectangle([(x0-55)*S,(gy-6)*S,(x0+47)*S,gy*S],fill=(25,25,25))            # cross base
    d.polygon([(p[0]*S,p[1]*S) for p in pts],fill=(255,0,255))
im=im.resize((W,H),Image.LANCZOS); im.save('elev2.png'); im.resize((1376,768)).save('v-elev2.jpg'); print(fw,fh)
