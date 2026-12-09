"""Map unchanged stage PDF art onto the supplied schematic, never generate scenery.
Usage: python map_supplied_diagram.py reference.png sources.json output-directory
sources.json maps a/b/c to seven piece PDF paths; B uses the updated v2 review.
The supplied screenshot is not proportional: fit each PDF uniformly inside its
placeholder; preserve grey structure, LED screen, badge and dimension labels.
"""
import json, sys, hashlib
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import pypdfium2 as pdfium

# Pixel coordinates on the supplied 1920 x 1183 diagram, not vendor dimensions.
SLOTS = {
    'strip-outer-left': (140, 409, 201, 1106),
    'strip-inner-left': (456, 402, 517, 1106),
    'strip-inner-right': (1421, 402, 1482, 1106),
    'strip-outer-right': (1737, 396, 1797, 1106),
    'pennant-left': (315, 398, 431, 795),
    'pennant-right': (1505, 399, 1620, 795),
    'front': (517, 952, 1421, 1106),
}

def build(reference, sources, output):
    output.mkdir(parents=True, exist_ok=True)
    original = Image.open(reference).convert('RGB')
    if original.size != (1920, 1183):
        raise ValueError('Mapping requires the exact supplied 1920 x 1183 diagram')
    receipts=[]
    for look, files in sources.items():
        scale=3
        proof=original.resize((original.width*scale, original.height*scale), Image.Resampling.LANCZOS).convert('RGBA')
        draw=ImageDraw.Draw(proof)
        placements=[]
        for piece, box in SLOTS.items():
            x1,y1,x2,y2=box
            bounds=tuple(v*scale for v in box)
            # Clear only the coloured placeholder. Nothing outside it is redrawn.
            draw.rectangle((bounds[0],bounds[1],bounds[2]-1,bounds[3]-1), fill='white')
            path=Path(files[piece])
            doc=pdfium.PdfDocument(path)
            page=doc[0]
            w,h=page.get_size()
            ratio=min((x2-x1)*scale/w,(y2-y1)*scale/h)
            bitmap=page.render(scale=ratio,fill_color=(0,0,0,0))
            art=bitmap.to_pil().convert('RGBA')
            left=x1*scale+((x2-x1)*scale-art.width)//2
            top=y1*scale
            proof.alpha_composite(art,(left,top))
            # Original measurement strokes are retained with a white contrast halo.
            crop=original.crop(box)
            mask=crop.convert('RGB').point(lambda v: v)
            import numpy as np
            pixels=np.asarray(mask)
            dark=Image.fromarray((pixels.max(axis=2)<100).astype('uint8')*255).resize(((x2-x1)*scale,(y2-y1)*scale),Image.Resampling.NEAREST)
            if dark.getbbox():
                halo=dark.filter(ImageFilter.MaxFilter(9))
                proof.paste('white',(x1*scale,y1*scale,x2*scale,y2*scale),halo)
                proof.paste('black',(x1*scale,y1*scale,x2*scale,y2*scale),dark)
            placements.append({'piece':piece,'slotPixels':box,'renderPixels':art.size,'uniformScale':ratio,'sourceSha256':hashlib.sha256(path.read_bytes()).hexdigest()})
            bitmap.close();page.close();doc.close()
        # The supplied badge and all non-placeholder pixels remain the source diagram.
        detail=output/f'sjb-tailgate-stage-{look}-none-diagram-detail.png'
        proof.convert('RGB').save(detail)
        preview=output/f'sjb-tailgate-stage-{look}-none-diagram-preview.png'
        proof.convert('RGB').resize((1920,1183),Image.Resampling.LANCZOS).save(preview)
        receipts.append({'id':look,'image':preview.name,'detail':detail.name,'pixels':[5760,3549],'kind':'Mapped schematic proof, not a print master','placements':placements})
    manifest={'referenceSha256':hashlib.sha256(Path(reference).read_bytes()).hexdigest(),'referencePixels':[1920,1183],'note':'Original screen, grey structure, badge and measurement annotations preserved. Screenshot spacing is not to scale; each artwork PDF is fitted uniformly, not stretched. Detailed images are review proofs, not new native print detail. A remains current; B and C remain tests.','looks':receipts}
    (output/'manifest.json').write_text(json.dumps(manifest,indent=2))
    return manifest

if __name__=='__main__':
    build(Path(sys.argv[1]),json.loads(Path(sys.argv[2]).read_text()),Path(sys.argv[3]))
