"""Separate designed-B proof: existing native B PDFs plus continuous front.
Run with reference PNG, source JSON and output folder. No artwork regeneration.
"""
import json
import sys
import zipfile
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from map_supplied_diagram import build

reference, config, out = map(Path, sys.argv[1:4])
sources = json.loads(config.read_text())
out.mkdir(parents=True, exist_ok=True)
placements = build(reference, {'b-designed': sources['pieces']}, out, sources['teams'], band_fraction=0.38)
writer = PdfWriter()
for key, file in sources['pieces'].items():
    writer.add_page(PdfReader(file).pages[0])
writer.write(out / 'sjb-tailgate-stage-b-designed-none-combined.pdf')
notes = 'Designed B alternative, not approved for release. Existing native B artwork plus the continuous 32 x 5 ft front. Team logos appear only in the example, not in the unchanged piece PDFs. Original Illustrator source is a baseline, not a saved eight-artboard master of this alternative. Rear panels and top header in the photographic reference have no confirmed sizes or matching native files. No bleed artwork or die lines certified.\n'
(out / 'README.txt').write_text(notes)
with zipfile.ZipFile(out / 'sjb-tailgate-stage-b-designed-none-package.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for key, file in sources['pieces'].items():
        archive.write(file, f'pieces/{key}.pdf')
    archive.write(sources['original'], 'original/tailgate-start.ai')
    for file in out.iterdir():
        if file.suffix != '.zip':
            archive.write(file, file.name)