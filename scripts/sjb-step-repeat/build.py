import re
U=100  # units per inch
W=H=96*U
def sym(path,sid):
    s=open(path).read()
    s=re.sub(r'<\?xml[^>]*>|<!--.*?-->','',s,flags=re.S)
    vb=re.search(r'viewBox="([^"]+)"',s).group(1)
    body=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    body=re.sub(r'\.(st\d+)',lambda m:f'.{sid}-{m.group(1)}',body)
    body=re.sub(r'class="([^"]+)"',lambda m:'class="'+' '.join(f'{sid}-{c}' for c in m.group(1).split())+'"',body)
    body=re.sub(r'id="([^"]+)"',lambda m:f'id="{sid}-{m.group(1)}"',body)
    body=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{sid}-{m.group(1)})',body)
    body=re.sub(r'href="#([^"]+)"',lambda m:f'href="#{sid}-{m.group(1)}"',body)
    vw,vh=map(float,vb.split()[2:])
    return f'<symbol id="{sid}" viewBox="{vb}">{body}</symbol>',vw/vh
defs=[];ar={}
for f,i in [('tpw.svg','tp'),('sjb-logo-color.svg','bowl'),('share-logo_navy-pink-dot_transparent.svg','share')]:
    d,a=sym(f,i);defs.append(d);ar[i]=a
# target sizes (inches): width for wordmarks, height for badge
size={'tp':(12,None),'bowl':(None,8.5),'share':(10.5,None)}
CW,CH=16*U,12*U
order=['bowl','tp','share']
uses=[]
for r in range(8):
    for c in range(6):
        k=order[(c+r)%3]
        w,h=size[k]
        if w: w*=U;h=w/ar[k]
        else: h*=U;w=h*ar[k]
        x=c*CW+(CW-w)/2;y=r*CH+(CH-h)/2
        uses.append(f'<use href="#{k}" xlink:href="#{k}" x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}"/>')
svg=f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="96in" height="96in" viewBox="0 0 {W} {H}">
<title>San Juan Bowl step and repeat 8 x 8 ft - TransPerfect, San Juan Bowl, Share.com</title>
<defs>{''.join(defs)}</defs>
<rect id="BACKGROUND" width="{W}" height="{H}" fill="#FFFFFF"/>
<g id="LOGOS">{''.join(uses)}</g>
</svg>'''
open('sjb-step-repeat-8x8ft.svg','w').write(svg)
