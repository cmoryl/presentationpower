"""Append Tailgate stage banners, flag/pennant pieces and vector layouts (dumped to /tmp/mpdf/tgobj.json)
to the master designer PDF input (/tmp/mpdf/files.json), skipping URLs already listed."""
import json
o = json.load(open('/tmp/mpdf/tgobj.json')); files = json.load(open('/tmp/mpdf/files.json'))
seen = {l['url'] for f in files for l in f['files']}
NFR = 'In progress · Not for release'
def L(label, url): return {'label': label, 'url': url}
def piece_links(ps): return [L(f"{p.get('title') or p.get('label')} · {p.get('widthIn', p.get('wIn'))} × {p.get('heightIn', p.get('hIn'))} in · vector PDF", p['pdf']) for p in ps if p.get('pdf')]
sets = []
for lk in o['looks']:
    sets.append(dict(id=f"tg-look-{lk['id']}", title=f"Tailgate stage · {lk['label']} · banners & pennant flags", image=lk['elevation'], state=lk.get('status', NFR),
        note='Every stage strip banner, pennant flag and front as an individual vector PDF, plus the combined PDF and ZIP package.',
        files=[L('Combined vector PDF (all pieces)', lk['combinedPdf']), L('Package ZIP', lk['zip'])] + piece_links(lk.get('pieces', []))))
for k, fr in o['fronts'].items():
    sets.append(dict(id=f'tg-front-{k}', title=f'Tailgate stage · Look {k.upper()} · continuous 32 × 5 ft front', image=fr['diagram'], state=fr['status'], note=fr['note'],
        files=[L('Continuous front · 384 × 60 in vector PDF', fr['pdf']), L('Combined stage PDF', fr['combined']), L('Package ZIP', fr['zip'])]))
for key, title in [('corr', 'Look B · template v3 pieces'), ('tmpl', 'Look B · template v2 pieces'), ('refp', 'Look B · reference review pieces'), ('des', 'Designed B · palm/football pieces')]:
    ps = o[key]; extra = [L('Combined review PDF', o['ref']['combined']), L('Package ZIP', o['ref']['zip'])] if key == 'refp' else []
    sets.append(dict(id=f'tg-{key}', title=f'Tailgate stage · {title} · banners & flags', image=(o['ref']['reference'] if key == 'refp' else ps[0]['image']), state=NFR,
        note='Individual vector layouts for each strip banner, pennant flag, front and badge.', files=extra + piece_links(ps)))
for s in o['signs']:
    sets.append(dict(id=f"tg-{s['slug']}", title=s['title'], image=s['png'], state='Working size', note=s['note'],
        files=[L('Vector PDF', s['pdf']), L('Live editable SVG', s['svg'])]))
for s in sets:
    s.update(area='Signage', updated='2026-12-09'); s['files'] = [l for l in s['files'] if l['url'] not in seen]; seen |= {l['url'] for l in s['files']}
sets = [s for s in sets if s['files']]
last = max(i for i, f in enumerate(files) if f['area'] == 'Signage')
files[last + 1:last + 1] = sets
json.dump(files, open('/tmp/mpdf/files.json', 'w')); print(len(sets), sum(len(s['files']) for s in sets))
