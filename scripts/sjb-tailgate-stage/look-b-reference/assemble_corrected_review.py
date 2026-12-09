"""Versioned review on the supplied Look B template; never changes issued A/B/C.

Run with --source pointing at the extracted Test-Look-B package and --work at
the two inspected native decorative renders. PDF page units and dimensions are
read from the source. The supplied elev.py owns schematic placement.
"""
import argparse
import importlib.util
import io
import json
import shutil
import subprocess
import zipfile
from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image, ImageOps
from pypdf import PdfReader, PdfWriter
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

parser = argparse.ArgumentParser()
parser.add_argument('--source', type=Path, required=True)
parser.add_argument('--work', type=Path, required=True)
args = parser.parse_args()
root = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location('metadata', root / 'sjb-strip-ai-metadata.py')
metadata = importlib.util.module_from_spec(spec)
spec.loader.exec_module(metadata)
out = args.work / 'review-v3'
out.mkdir(parents=True, exist_ok=True)
elev = args.work / 'elevation-pieces'
elev.mkdir(exist_ok=True)
manifest_source = json.loads((args.source / 'manifest.json').read_text())
rows = []
combined = PdfWriter()
order = ['strip-outer-left', 'strip-outer-right', 'strip-inner-left',
         'strip-inner-right', 'pennant-left', 'pennant-right', 'front', 'badge']

def clean_save(image, path):
    image.save(path, dpi=(45, 45))
    before = image.tobytes()
    path.write_bytes(metadata.png(path.read_bytes()))
    with Image.open(path) as check:
        assert check.tobytes() == before, 'Metadata cleaning changed pixels'

def render(path, ppi, transparent=False):
    doc = pdfium.PdfDocument(str(path))
    page = doc[0]
    unit = float(PdfReader(path).pages[0].get('/UserUnit', 1))
    image = page.render(scale=ppi * unit / 72, fill_color=(0, 0, 0, 0) if transparent else (255, 255, 255, 255)).to_pil().convert('RGBA' if transparent else 'RGB')
    page.close()
    doc.close()
    return image

for key in order:
    source_id = f'tailgate-stage-{key}-b'
    original = args.source / 'pdf' / f'{source_id}.pdf'
    source = next(row for row in manifest_source if row['id'] == source_id)
    # Pennant grounds begin with unchanged A: no B toy football remains underneath.
    base = args.work / "base" / f"{key}.pdf" if key.startswith("pennant") else original
    page = PdfReader(base).pages[0]
    unit = float(page.get('/UserUnit', 1))
    width = float(page.mediabox.width) * unit / 72
    height = float(page.mediabox.height) * unit / 72
    dims = f'{width:.2f}x{height:.2f}in'.replace('.00', '')
    name = f'sjb-tailgate-{key}-b-template-v3-en-{dims}'
    pdf = out / f'{name}.pdf'
    raster = []
    if key == 'front':
        buffer = io.BytesIO()
        c = canvas.Canvas(buffer, pagesize=(float(page.mediabox.width), float(page.mediabox.height)))
        points = 72 / unit
        # Preserve original star/chevron/centre vectors, replace only side fields.
        x0, x1 = 3300 / 72, 10350 / 72
        rects = [(x0, 520 / 72, x1 - x0, (height * 72 - 1040) / 72),
                 (width - x1, 520 / 72, x1 - x0, (height * 72 - 1040) / 72)]
        image = Image.open(args.work / 'front-detail.png').convert('RGB')
        native_pixels = list(image.size)
        for index, (x, y, w, h) in enumerate(rects):
            # Crop uniformly to the source slot; never stretch or upscale pixels.
            crop_w = min(image.width, int(image.height * w / h))
            crop_h = min(image.height, int(image.width * h / w))
            fitted = ImageOps.fit(image, (crop_w, crop_h), method=Image.Resampling.LANCZOS)
            if key.endswith('right') or (key == 'front' and index == 1):
                fitted = ImageOps.mirror(fitted)
            c.saveState()
            clip = c.beginPath()
            clip.rect(x * points, y * points, w * points, h * points)
            c.clipPath(clip, stroke=0)
            c.drawImage(ImageReader(fitted), x * points, y * points, w * points, h * points)
            c.restoreState()
            raster.append({'nativePixels': native_pixels, 'embeddedPixels': list(fitted.size),
                           'widthIn': w, 'heightIn': h,
                           'effectivePpi': round(min(fitted.width / w, fitted.height / h), 2)})
        c.save()
        buffer.seek(0)
        page.merge_page(PdfReader(buffer).pages[0])
        writer = PdfWriter()
        writer.add_page(page)
        writer.write(pdf)
    else:
        shutil.copyfile(base, pdf)
    combined.add_page(PdfReader(pdf).pages[0])
    high = render(pdf, 45)
    high_file = out / f'{name}-detail.png'
    clean_save(high, high_file)
    detail_pixels = list(high.size)
    high.thumbnail((2400, 2400), Image.Resampling.LANCZOS)
    preview_file = out / f'{name}-preview.png'
    clean_save(high, preview_file)
    small = render(pdf, 12, transparent=True)
    small.save(elev / f'tailgate-stage-{key}.png')
    rows.append({'id': key, 'title': source['label'].replace(' · test look B', ''),
                 'pdf': pdf.name, 'image': preview_file.name, 'detail': high_file.name,
                 'widthIn': source['wIn'], 'heightIn': source['hIn'],
                 'pixels': detail_pixels, 'previewPixels': list(high.size), 'renderPpi': 45,
                 'kind': ('Unchanged A pennant placeholder; football correction unfinished' if key.startswith('pennant') else 'Original identity vectors + corrected pebbled field') if raster else 'Unchanged A pennant placeholder; football correction unfinished' if key.startswith('pennant') else 'Unchanged supplied B vector',
                 'rasterAreas': raster, 'note': 'Unchanged A pennant used temporarily; rejected B v2 decoration withheld. Reference-matched football/palm replacement still needed.' if key.startswith('pennant') else 'Continuous gold/navy pebbled field; floating footballs removed.' if key == 'front' else source['note']})
    del high, small

combined.write(out / 'sjb-tailgate-stage-b-template-v3-en-combined.pdf')
elevation_path = out / 'sjb-tailgate-stage-b-template-v3-none-elevation.png'
subprocess.run(['python3', str(root / 'sjb-tailgate-stage' / 'elev.py'), '12',
                str(elevation_path), str(elev) + '/'], check=True)
elevation_path.write_bytes(metadata.png(elevation_path.read_bytes()))
with Image.open(elevation_path) as im:
    elevation_pixels = list(im.size)
    im.thumbnail((3000, 3000))
    preview_elevation = out / 'sjb-tailgate-stage-b-template-v3-none-elevation-preview.png'
    clean_save(im, preview_elevation)
manifest = {'status': 'Test look, not approved', 'revision': 'B template review v3',
            'template': 'Supplied piece dimensions; A pennant identity plus corrected B decoration; December 9 supplied diagram mapping',
            'elevationPixels': elevation_pixels, 'pieces': rows, 'corrections': ['Rejected football excluded; replacement football remains unfinished', 'Rejected B v2 pennant decoration withheld; unchanged A vectors used temporarily', 'Continuous organic pebbled gold/navy lower-front fields without footballs'],
            'limits': '45 PPI full-area renders, not 45 PPI native detail for every raster region. Original source vectors remain vector in PDFs; new raster areas report actual effective detail. Mixed CMYK source vectors and RGB decorative images, no silent colour conversion. Bleed, safe zones, substrate, minimum vendor PPI, pennant tip and approval unconfirmed. No extra header or rear-panel print faces invented.'}
(out / 'manifest.json').write_text(json.dumps(manifest, indent=2))
(out / 'README.txt').write_text('LOOK B — SUPPLIED TEMPLATE REVIEW V3 — NOT APPROVED FOR PRINT\n' + manifest['limits'] + '\nOriginal A/B/C files unchanged. Reference styling is decorative review work; not recovered source artwork or installation photography.\n')
zip_path = args.work / 'sjb-tailgate-stage-b-template-v3-none-package.zip'
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as archive:
    for path in sorted(out.iterdir()):
        archive.write(path, path.name)
    archive.write(Path(__file__), 'scripts/assemble_template_review.py')
print(json.dumps({'files': len(list(out.iterdir())), 'zip': str(zip_path), 'manifest': manifest}, indent=2))