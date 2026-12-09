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
    'pennant-left': (315, 398, 431, 1106),
    'pennant-right': (1505, 399, 1620, 1106),
    'front': (517, 952, 1421, 1106),
}

def build(reference, sources, output, team_logos=None, band_fraction=0.45):
    output.mkdir(parents=True, exist_ok=True)
    original = Image.open(reference).convert('RGB')
    if original.size != (1920, 1183):
        raise ValueError('Mapping requires the exact supplied 1920 x 1183 diagram')
    # Clean example plate: remove sizing strokes/text, preserving the screen and badge.
    import numpy as np
    pixels=np.array(original)
    yy,xx=np.indices(pixels.shape[:2])
    keep=((xx>=670)&(xx<=1270)&(yy>=475)&(yy<=830)) | ((xx>=800)&(xx<=1160)&(yy>=80)&(yy<=405))
    structure=(pixels.max(axis=2)-pixels.min(axis=2)<8)&(pixels.min(axis=2)>180)&(pixels.max(axis=2)<240)&(yy>=195)&(yy<=404)
    pixels[~(keep|structure)]=255
    dark=(pixels.max(axis=2)<160)
    red=(pixels[:,:,0]>150)&(pixels[:,:,1]<140)&(pixels[:,:,2]<140)
    pixels[red]=255
    # Badge callout sits above/left of the shield.
    pixels[0:158,0:825]=255
    original=Image.fromarray(pixels)
    receipts=[]
    team_sides=json.loads((Path(__file__).resolve().parents[2]/'src/lib/sjb-tailgate-pennant-teams.json').read_text())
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
            # Extended pennants use an inserted plain band, not stretched logos or tips.
            if piece.startswith('pennant'):
                target_h=(y2-y1)*scale
                extra=target_h-art.height
                if extra>0:
                    split=int(art.height*band_fraction)
                    band=art.crop((0,split,art.width,split+1)).resize((art.width,extra))
                    extended=Image.new('RGBA',(art.width,target_h))
                    extended.paste(art.crop((0,0,art.width,split)),(0,0))
                    extended.paste(band,(0,split))
                    extended.paste(art.crop((0,split,art.width,art.height)),(0,split+extra))
                    art=extended
                    proof.alpha_composite(art,(left,top))
                if team_logos:
                    side=piece.removeprefix('pennant-')
                    logo=Image.open(team_logos[team_sides[side]]).convert('RGBA')
                    alpha=logo.getchannel('A').getbbox()
                    if alpha:
                        logo=logo.crop(alpha)
                    logo.thumbnail((int(art.width*0.76),int(art.height*0.22)),Image.Resampling.LANCZOS)
                    logo_x=left+(art.width-logo.width)//2
                    logo_y=top+int(art.height*0.52)-logo.height//2
                    proof.alpha_composite(logo,(logo_x,logo_y))
            # No measurement overlays belong in clean stage examples.
            placements.append({'piece':piece,'slotPixels':box,'renderPixels':art.size,'uniformScale':ratio,'sourceSha256':hashlib.sha256(path.read_bytes()).hexdigest()})
            bitmap.close();page.close();doc.close()
        # The supplied badge and all non-placeholder pixels remain the source diagram.
        detail=output/f'sjb-tailgate-stage-{look}-none-diagram-detail.png'
        proof.convert('RGB').save(detail)
        preview=output/f'sjb-tailgate-stage-{look}-none-diagram-preview.png'
        proof.convert('RGB').resize((1920,1183),Image.Resampling.LANCZOS).save(preview)
        receipts.append({'id':look,'image':preview.name,'detail':detail.name,'pixels':[5760,3549],'kind':'Mapped schematic proof, not a print master','placements':placements,'pennantTeams':team_sides if team_logos else None})
    manifest={'referenceSha256':hashlib.sha256(Path(reference).read_bytes()).hexdigest(),'referencePixels':[1920,1183],'note':'Screen, grey structure and badge preserved; sizing lines, arrows and labels removed. Pennants extend to the allowed bottom with plain-band insertion, not stretched identity artwork. Screenshot spacing is not to scale; each artwork PDF is fitted uniformly, not stretched. Detailed images are review proofs, not new native print detail. A remains current; B and C remain tests.','looks':receipts}
    (output/'manifest.json').write_text(json.dumps(manifest,indent=2))
    return manifest

if __name__=='__main__':
    build(Path(sys.argv[1]),json.loads(Path(sys.argv[2]).read_text()),Path(sys.argv[3]),json.loads(Path(sys.argv[4]).read_text()) if len(sys.argv)>4 else None)
