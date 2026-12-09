"""Preserve existing PDF operators in 1:10 Illustrator template handoffs.

Usage: source-registry.json source-directory output-directory [bleed-inches]
The optional bleed is a guide allowance only, not a vendor-approved die line.
No .ai suffix is applied to a PDF: native .ai saving happens in Illustrator.
"""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import zipfile
from pypdf import PdfReader, PdfWriter, Transformation
from pypdf.generic import ArrayObject, BooleanObject, DecodedStreamObject, DictionaryObject, FloatObject, NameObject, RectangleObject, TextStringObject

SCALE = 10

def box_geometry(width_in, height_in, bleed_in):
    if width_in <= 0 or height_in <= 0 or (bleed_in is not None and bleed_in < 0):
        raise ValueError('Invalid physical dimensions')
    w, h = width_in * 72 / SCALE, height_in * 72 / SCALE
    b = (bleed_in or 0) * 72 / SCALE
    margin = max(b + 7.2, 14.4)
    return {'width': w, 'height': h, 'bleed': b, 'margin': margin,
            'trim': [margin, margin, margin+w, margin+h],
            'bleedBox': None if bleed_in is None else [margin-b, margin-b, margin+w+b, margin+h+b]}

def ocg(writer, name, printable=True):
    return writer._add_object(DictionaryObject({
        NameObject('/Type'): NameObject('/OCG'), NameObject('/Name'): TextStringObject(name),
        NameObject('/Usage'): DictionaryObject({NameObject('/Print'): DictionaryObject({NameObject('/PrintState'): NameObject('/ON' if printable else '/OFF')})}),
    }))

def template(source, destination, piece, bleed_in):
    reader = PdfReader(source)
    if len(reader.pages) != 1:
        raise ValueError(f'{source}: expected one source page')
    original = reader.pages[0]
    uu = float(original.get('/UserUnit', 1))
    actual = [float(original.mediabox.width)*uu/72, float(original.mediabox.height)*uu/72]
    if any(abs(x-y) > .02 for x, y in zip(actual, [piece['wIn'], piece['hIn']])):
        raise ValueError(f'{source}: dimensions disagree {actual}')
    geometry = box_geometry(actual[0], actual[1], bleed_in)
    writer = PdfWriter()
    page = writer.add_blank_page(geometry['width']+2*geometry['margin'], geometry['height']+2*geometry['margin'])
    factor = uu / SCALE
    transform = Transformation().scale(factor).translate(geometry['margin']-float(original.mediabox.left)*factor, geometry['margin']-float(original.mediabox.bottom)*factor)
    page.merge_transformed_page(original, transform)
    artwork = page.get_contents().get_data()
    layer_art = ocg(writer, 'ARTWORK · Source vectors / embedded images')
    layer_trim = ocg(writer, 'TRIM ENVELOPE · Guide only', False)
    layer_bleed = ocg(writer, 'BLEED GUIDE · Pending vendor artwork extension', False)
    properties = DictionaryObject({NameObject('/Artwork'): layer_art, NameObject('/Trim'): layer_trim, NameObject('/Bleed'): layer_bleed})
    page['/Resources'][NameObject('/Properties')] = properties
    x, y, x1, y1 = geometry['trim']
    guides = f'\n/OC /Trim BDC q 0.15 0.65 0.25 RG 0.4 w {x} {y} {x1-x} {y1-y} re S Q EMC\n'.encode()
    if geometry['bleedBox'] is not None:
        bx, by, bx1, by1 = geometry['bleedBox']
        guides += f'/OC /Bleed BDC q 0.85 0.1 0.25 RG 0.4 w [2 2] 0 d {bx} {by} {bx1-bx} {by1-by} re S Q EMC\n'.encode()
        page[NameObject('/BleedBox')] = RectangleObject(geometry['bleedBox'])
    page[NameObject('/TrimBox')] = RectangleObject(geometry['trim'])
    stream = DecodedStreamObject()
    stream.set_data(b'/OC /Artwork BDC\n'+artwork+b'\nEMC\n'+guides)
    page[NameObject('/Contents')] = writer._add_object(stream)
    layers = ArrayObject([layer_art, layer_trim, layer_bleed])
    writer._root_object[NameObject('/OCProperties')] = DictionaryObject({NameObject('/OCGs'): layers, NameObject('/D'): DictionaryObject({NameObject('/Order'): layers, NameObject('/ON'): ArrayObject([layer_art]), NameObject('/OFF'): ArrayObject([layer_trim, layer_bleed])})})
    writer.add_metadata({'/Title': piece['label']+' · Illustrator working scale 1:10', '/Subject': 'Template review; not vendor approved. Trim envelope is not a die-cut contour.'})
    writer.write(destination)
    # A separate artwork-only input allows native Illustrator to create its own guide layers.
    clean = PdfWriter()
    cleanpage = clean.add_blank_page(geometry['width'], geometry['height'])
    cleanpage.merge_transformed_page(original, Transformation().scale(factor).translate(-float(original.mediabox.left)*factor, -float(original.mediabox.bottom)*factor))
    clean.write(destination.with_name(destination.stem+'-artwork.pdf'))
    return {'physicalWidthIn': actual[0], 'physicalHeightIn': actual[1], 'geometry': geometry, 'sourceSha256': hashlib.sha256(source.read_bytes()).hexdigest(), 'sourceBytes': source.stat().st_size}

def build(registry_path, source_dir, output_dir, bleed_in):
    registry = json.loads(registry_path.read_text())
    output_dir.mkdir(parents=True, exist_ok=True)
    for group in registry['sets']:
        folder = output_dir/group['id']; folder.mkdir(exist_ok=True)
        master = PdfWriter(); records = []
        for piece in group['pieces']:
            stem = f"sjb-tailgate-{piece['key']}-{group['id']}-none-{piece['wIn']:g}x{piece['hIn']:g}in-template"
            pdf = folder/(stem+'.pdf')
            info = template(source_dir/group['id']/(piece['key']+'.pdf'), pdf, piece, bleed_in)
            master.append(str(pdf))
            records.append({**piece, **info, 'templateFile': pdf.name, 'artworkFile': stem+'-artwork.pdf', 'nativeFile': stem+'.ai'})
        master_name = f"sjb-tailgate-stage-{group['id']}-none-master-template.pdf"
        # Append preserves page layer references, but the master catalogue needs
        # its own visibility list; guides must never become printable by default.
        all_layers, visible_layers, hidden_layers = [], [], []
        for page in master.pages:
            for name, ref in page['/Resources']['/Properties'].items():
                all_layers.append(ref)
                (visible_layers if name == '/Artwork' else hidden_layers).append(ref)
        master._root_object[NameObject('/OCProperties')] = DictionaryObject({NameObject('/OCGs'): ArrayObject(all_layers), NameObject('/D'): DictionaryObject({NameObject('/Order'): ArrayObject(all_layers), NameObject('/ON'): ArrayObject(visible_layers), NameObject('/OFF'): ArrayObject(hidden_layers)})})
        master.write(folder/master_name)
        payload = {**group, 'pieces': records, 'workingScale': SCALE, 'bleedIn': bleed_in, 'bleedAllowanceConfirmed': bleed_in is not None, 'bleedArtworkComplete': False, 'dieCutApproved': False, 'nativeIllustratorVerified': False, 'masterFile': master_name, 'nativeMasterFile': master_name.replace('.pdf','.ai')}
        (folder/'manifest.json').write_text(json.dumps(payload, indent=2))
        shutil.copy(Path(__file__).with_name('sjb-stage-native-save.jsx'), folder/'Save-native-Illustrator-files.jsx')
        (folder/'README.txt').write_text(
            'SAN JUAN BOWL · TAILGATE STAGE · DESIGNER WORKING TEMPLATES\n'
            f"Set: {group['title']} · {group['status']}\n"
            'WORKING SCALE 1:10. Multiply document measurements by 10 for final physical size.\n'
            'Each -template.pdf retains source vector paths, clip groups, CMYK/RGB operators and embedded image objects, not a flattened screenshot.\n'
            'Original text is outlined where the source is outlined; it is not newly typeset live text. Raster texture stays raster.\n'
            'Template PDFs have hidden, non-printing trim-envelope and bleed-guide layers. Rectangular page boxes are NOT approved pennant/badge cut contours.\n'
            f"Bleed allowance: {'UNCONFIRMED; no bleed box assigned' if bleed_in is None else str(bleed_in)+' in per edge confirmed by TransPerfect (working '+str(bleed_in/10)+' in); bleed ARTWORK extension still pending'}\n"
            'Existing artwork is unchanged inside trim. Bleed artwork extension, vendor cut paths, safety/finishing/pole pockets remain pending. Do not send to print as-is.\n'
            'NATIVE ILLUSTRATOR: extract this ZIP, then in Illustrator use File > Scripts > Other Script and select Save-native-Illustrator-files.jsx.\n'
            'The helper creates eight individual native .ai documents and one eight-artboard .ai master, with named artwork/object groups, locked non-printing trim/bleed guide layers and an empty bleed-artwork layer.\n'
            'The helper imports artwork PDFs at 1:10 and refuses dimensions it cannot verify; it does not fit/stretch artwork. Illustrator is unavailable in the build environment, so helper execution, native file opening and imported object/layer fidelity are UNVERIFIED.\n'
            'Public downloads are snapshots, not cloud-synchronized live Illustrator files. Save your updates as new live designer masters.\n'
            'Team logos/extended pennants in the schematic stage examples are not silently copied into issued print pieces.\n'
        )
        zip_path = output_dir/f"sjb-tailgate-stage-{group['id']}-none-illustrator-templates.zip"
        with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as archive:
            for path in sorted(folder.iterdir()): archive.write(path, path.name)
        print(group['id'], len(records), 'pieces', zip_path.stat().st_size, 'bytes')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('registry', type=Path); parser.add_argument('source', type=Path); parser.add_argument('output', type=Path)
    parser.add_argument('--bleed-in', type=float)
    args = parser.parse_args()
    build(args.registry, args.source, args.output, args.bleed_in)