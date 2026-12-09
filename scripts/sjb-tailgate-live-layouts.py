import re,subprocess,json
full=open('full.svg').read()
inner=re.search(r'<svg[^>]*>(.*)</svg>',full,re.S).group(1)
G='rgb(6.666565%, 7.450867%, 13.33313%)'
# element boxes in live-file inches (x0,y0,x1,y1)
BOX={'shield':(2.35,0.7,13.2,12.4),'text':(14.6,3.15,57.5,9.75)}
defs=f'<defs><g id="live">{inner}</g></defs>'
def el(name,x,y,h,rot=False):
    x0,y0,x1,y1=BOX[name];bw,bh=(x1-x0)*72,(y1-y0)*72;s=h/bh
    w=bw*s
    if rot:  # reads bottom-to-top, (x,y)=top-left of rotated box, h = box width on page
        return f'<g transform="translate({x},{y+w}) rotate(-90)"><svg width="{w}" height="{h}" viewBox="{x0*72} {y0*72} {bw} {bh}" overflow="hidden"><use href="#live"/></svg></g>'
    return f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="{x0*72} {y0*72} {bw} {bh}" overflow="hidden"><use href="#live"/></svg>'
def ratio(n): x0,y0,x1,y1=BOX[n];return (x1-x0)/(y1-y0)
SR,TR=ratio('shield'),ratio('text');T2S=(BOX['text'][3]-BOX['text'][1])/(BOX['shield'][3]-BOX['shield'][1])
def wide(w,h):
    sh=h*.86;th=sh*T2S;gap=h*.15
    while 2*sh*SR+th*TR+4*gap>w: sh*=.97;th=sh*T2S
    y=(h-sh)/2;sw=sh*SR;tw=th*TR
    return el('shield',gap,y,sh)+el('shield',w-gap-sw,y,sh)+el('text',(w-tw)/2,(h-th)/2,th)
def tall(w,h,point=False):
    sw=w*.84;sh=sw/SR;x=(w-sw)/2;ph=w*.5 if point else 0
    tl=h-2*sh-w*.5-ph-w*.3; th=min(w*.5,(tl)/TR); tw=th*TR
    out=el('shield',x,w*.12,sh)+el('text',(w-th)/2,w*.12+sh+(tl+w*.3-tw)/2+w*.06,th,rot=True)
    out+=el('shield',x,h-ph-sh-w*.12,sh)
    return out
def pennant(w,h):
    sw=w*.78;sh=sw/SR;tw=w*.84;th=tw/TR
    return el('shield',(w-sw)/2,h*.06,sh)+el('text',(w-tw)/2,h*.06+sh+h*.05,th)+el('shield',(w-sw)/2,h*.06+sh+h*.10+th,sh)
def wall(w,h):
    sh=h*.6;th=h*.16;return el('shield',(w-sh*SR)/2,h*.07,sh)+el('text',(w-th*TR)/2,h*.74,th)
def badge(w,h): sh=h*.94;return el('shield',(w-sh*SR)/2,h*.03,sh)
P=[('tailgate-live-stadium-header','Stadium entrance header',480,48,wide,1),
   ('tailgate-live-barrier','Lightweight barrier',90,36,wall,1),
   ('tailgate-live-stage-strip','Stage vertical strip',20,240,lambda w,h:tall(w,h),4),
   ('tailgate-live-stage-pennant','Stage pennant · provisional point',84,240,pennant,2),
   ('tailgate-live-stage-front','Tailgate stage lower front',384,60,wide,1),
   ('tailgate-live-stage-badge','Stage badge',None,84,badge,1),
   ('tailgate-live-photo-wall','Entry photo wall · structural-area study',240,144,wall,1)]
man=[]
for slug,label,wi,hi,fn,n in P:
    if wi is None: wi=round(hi*SR*.94/.94,2)
    w,h=wi*72,hi*72
    ground=f'<path fill="{G}" d="M0,0 H{w} V{h-w*.5} L{w/2},{h} L0,{h-w*.5} Z"/>' if 'pennant' in slug else f'<rect width="{w}" height="{h}" fill="{G}"/>'
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{wi}in" height="{hi}in" viewBox="0 0 {w} {h}">{defs}<g id="ARTWORK">{ground}{fn(w,h)}</g></svg>'
    open(f'out/{slug}.svg','w').write(svg)
    subprocess.run(['rsvg-convert','-f','pdf','-o',f'out/{slug}.pdf',f'out/{slug}.svg'],check=True)
    subprocess.run(['rsvg-convert','-w',str(1600 if wi>=hi else 600),'-o',f'out/{slug}.png',f'out/{slug}.svg'],check=True)
    man.append(dict(id=slug,label=label,wIn=wi,hIn=hi,count=n))
json.dump(man,open('out/manifest.json','w'),indent=1);print(man)
