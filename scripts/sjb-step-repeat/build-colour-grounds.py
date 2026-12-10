import re,subprocess
U=100
def sym(path,sid):
    s=open(path).read()
    s=re.sub(r'<\?xml[^>]*>|<!--.*?-->','',s,flags=re.S)
    vb=re.search(r'viewBox="([^"]+)"',s).group(1)
    body=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    body=re.sub(r'\.(st\d+|cls-\d+)',lambda m:f'.{sid}-{m.group(1)}',body)
    body=re.sub(r'class="([^"]+)"',lambda m:'class="'+' '.join(f'{sid}-{c}' for c in m.group(1).split())+'"',body)
    body=re.sub(r'id="([^"]+)"',lambda m:f'id="{sid}-{m.group(1)}"',body)
    body=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{sid}-{m.group(1)})',body)
    body=re.sub(r'href="#([^"]+)"',lambda m:f'href="#{sid}-{m.group(1)}"',body)
    vw,vh=map(float,vb.split()[2:])
    return f'<symbol id="{sid}" viewBox="{vb}">{body}</symbol>',vw/vh
V={
 'sky':('#00AAE7','Light blue',{'bowl':'bowl.svg','tp':'tp-black.svg','share':'share-navy-pink-dot.svg','cdm':'cdm-navy.svg'}),
 'yellow':('#FFD600','Yellow',{'bowl':'bowl.svg','tp':'tp-black.svg','share':'share-navy-pink-dot.svg','cdm':'cdm-navy.svg'}),
 'navy':('#0D0E21','Navy',{'bowl':'bowl-dark.svg','tp':'tp-white.svg','share':'share-cream-pink-dot.svg','cdm':'cdm-white.svg'}),
}
size={'tp':(12,None),'bowl':(None,8.5),'share':(10.5,None),'cdm':(10.5,None)}
order=['bowl','tp','share','cdm']
for k,(bg,name,files) in V.items():
    defs=[];ar={}
    for i,f in files.items():
        d,a=sym(f,i);defs.append(d);ar[i]=a
    uses=[]
    for r in range(8):
        for c in range(6):
            i=order[(c+r)%4];w,h=size[i]
            if w: w*=U;h=w/ar[i]
            else: h*=U;w=h*ar[i]
            x=c*1600+(1600-w)/2;y=r*1200+(1200-h)/2
            uses.append(f'<use href="#{i}" xlink:href="#{i}" x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}"/>')
    svg=f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="96in" height="96in" viewBox="0 0 9600 9600">
<title>San Juan Bowl step and repeat 8 x 8 ft - {name} - TransPerfect, San Juan Bowl, Share.com, Casino del Mar</title>
<defs>{''.join(defs)}</defs><rect id="ground" width="9600" height="9600" fill="{bg}"/><g id="logos">{''.join(uses)}</g>
</svg>
'''
    n=f'sjb-step-repeat-8x8ft-{k}'
    open(n+'.svg','w').write(svg)
    subprocess.run(['rsvg-convert','-f','pdf',n+'.svg','-o',n+'.pdf'],check=True)
    subprocess.run(['rsvg-convert','-w','4800',n+'.svg','-o',n+'.png'],check=True)
    from PIL import Image
    im=Image.open(n+'.png').convert('RGB'); im.save(n+'-preview.jpg',quality=90); im.resize((900,900)).save(k+'-small.jpg')
    subprocess.run(['zip','-qj',n+'.zip',n+'.svg',n+'.pdf',n+'-preview.jpg'],check=True)
    print(n, open(n+'.svg').read().count('<image'))
