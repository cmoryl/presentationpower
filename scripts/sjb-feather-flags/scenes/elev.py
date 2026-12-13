from PIL import Image, ImageDraw
W,H=2752,1536; PX=112  # px per ft
im=Image.new('RGB',(W,H),(205,214,222)); d=ImageDraw.Draw(im)
gy=1400; d.rectangle([0,gy,W,H],fill=(150,150,150))
fw=24.5/12*PX; fh=105.5/12*PX; gap=1.0*PX   # flag bottom 1 ft above ground
for cx in (W/2-5.2*PX, W/2, W/2+5.2*PX):
    x0=cx-fw/2; y1=gy-gap; y0=y1-fh
    # pole on left edge + top arm + cross base
    d.rectangle([x0-10,y0-8,x0-2,gy],fill=(25,25,25)); d.rectangle([x0-10,y0-8,x0+fw,y0-2],fill=(25,25,25))
    d.rectangle([x0-60,gy-6,x0+50,gy],fill=(25,25,25))
    d.rectangle([x0,y0,x0+fw,y1],fill=(255,0,255))
im.save('elev.png'); print(fw,fh,fh/fw)
