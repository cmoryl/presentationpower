import subprocess,json,os
OUT='/tmp/pf/out'
SIZES=[(1080,1080),(1080,1350),(1080,1920),(1200,628),(1728,512),(840,400),(1100,800),(720,720),(1291,918),(1210,450),(1032,336),(640,172),(720,338)]
def f(v):return f"{v:.2f}".rstrip('0').rstrip('.')
def poly(pts):return 'M'+' L'.join(f"{f(x)} {f(y)}" for x,y in pts)+' Z'
def band_tl(a,b):return poly([(a,0),(b,0),(0,b),(0,a)])
def band_br(W,H,a,b):return poly([(W-a,H),(W,H-a),(W,H-b),(W-b,H)])
def chring(W,H,i,c):return poly([(c-i,i),(W-i,i),(W-i,H-(c-i)),(W-(c-i),H-i),(i,H-i),(i,c-i)])
def scale(W,H):return max(min(W,H)/1080,0.32)
def talent(W,H):
  s=scale(W,H);i=15.5*s;kw=max(4.5*s,2);ci=164*s
  ring=chring(W,H,i,ci)+' '+chring(W,H,i+kw,ci+kw*1.5)
  blue=[(139*s,160*s),(177*s,190*s)]
  L=[('KEYLINE','#FFDA00',ring,'evenodd')]
  L.append(('CORNER-SLASHES','#00AAE7',' '.join(band_tl(a,b)+' '+band_br(W,H,a,b) for a,b in blue),'nonzero'))
  return L
def matchup(W,H):
  s=scale(W,H)*1.5
  i=24*s;kw=max(3*s,2);ci=156*s
  ring=chring(W,H,i,ci)+' '+chring(W,H,i+kw,ci+kw*1.67)
  L=[('FRAME','#FFD600',ring+' '+band_tl(138*s,156*s)+' '+band_br(W,H,138*s,156*s),'evenodd')]
  L.append(('CORNER-SLASH-DARK','#0D0E21',band_tl(105*s,116*s)+' '+band_br(W,H,105*s,116*s),'nonzero'))
  dash=[];cx=W*(329/720) if W/H<1.3 else W/2;x0=cx-49*s
  for k in range(8):
    x=x0+13*s*k;y=H-17*s
    dash.append(poly([(x,y),(x+7*s,y),(x+s,y+10*s),(x-6*s,y+10*s)]))
  L.append(('CORNER-SLASH-BLUE','#00AAE7',band_tl(121*s,133*s)+' '+band_br(W,H,121*s,133*s)+' '+' '.join(dash),'nonzero'))
  return L
LOOKS={'talent':('Talent banner',talent),'matchup':('Matchup ad',matchup)}
man=[]
for key,(nm,fn) in LOOKS.items():
  for W,H in SIZES:
    g=''.join(f'<g id="{n}"><path fill="{c}" fill-rule="{r}" d="{d}"/></g>' for n,c,d,r in fn(W,H))
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><title>San Juan Bowl · {nm} performer frame · {W}x{H} · TransPerfect</title>{g}</svg>'
    b=f'sjb-performer-frame-{key}-{W}x{H}'
    open(f'{OUT}/{b}.svg','w').write(svg)
    subprocess.run(['rsvg-convert','-w',str(W),'-h',str(H),'-o',f'{OUT}/{b}.png',f'{OUT}/{b}.svg'],check=True)
    man.append(dict(look=key,w=W,h=H,base=b))
json.dump(man,open('/tmp/pf/manifest.json','w'))
print(len(man))
