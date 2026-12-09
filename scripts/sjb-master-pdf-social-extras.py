"""Master designer PDF input edits: drop Tailgate stage sets and add the main social templates
(team announcement posts + white frame set, dumped to /tmp/mpdf/social.json)."""
import json, re
files = json.load(open('/tmp/mpdf/files.json')); o = json.load(open('/tmp/mpdf/social.json'))
stage = lambda f: re.search(r'stadium large screen|stadium side strip|hotel elevator|sonesta|tailgate|vip entrance|entrances|table wrap|registration|football wayfinding|stage|illustrator working templates|designed b|look b ', f['title'], re.I)
files = [f for f in files if not stage(f)]
for f in files: f['files'] = [l for l in f['files'] if not re.search(r'stage', l['label'], re.I)]
files = [f for f in files if f['files']]
P, D = '/__l5e/assets-v1/041d42ee-a1c7-4cc1-a4c0-350c95876699/team-announcement-DAHc9.pptx', '/__l5e/assets-v1/a5d83d7a-0f77-409d-90a8-7d9875f44d1b/team-announcement-DAHc9.pdf'
FP, FD = '/__l5e/assets-v1/69bd30db-529f-4d61-a2f8-136eeb2f0c8b/social-frame-overlays-light-racing-stripes-clean-k-6wvyg.pptx', '/__l5e/assets-v1/5da2fd1c-d746-49e7-b2a4-7921a2e64706/social-frame-overlays-light-racing-stripes-clean-k-6wvyg.pdf'
L = lambda label, url: {'label': label, 'url': url}
posts = o['posts']
sets = [dict(id='social-team-announce', title='Team announcement · main social templates · 1080 × 1080', area='Social & digital', state='Current', updated='2026-12-09',
             image=posts[0]['url'], note='Live Canva template with three posts. Editable PowerPoint and PDF copies need no Canva account.',
             files=[L('Import into Canva · editable PowerPoint (.pptx)', P), L('PDF · all three posts', D), L('Original Canva design · sign-in may be required', 'https://www.canva.com/design/DAHc9MPBo_4/edit')]
                   + [L(f"Post {p['page']} · {p['nameEn']} · PNG", p['url']) for p in posts])]
fr = o['frames']
sets.append(dict(id='social-white-frame', title='White frame · main social template · six sizes', area='Social & digital', state='Current', updated='2026-12-09',
                 image=fr[0]['url'], note='Supplied square frame and transparent adaptations for every main post size. Drop artwork underneath.',
                 files=[L('Import into Canva · editable PowerPoint (.pptx)', FP), L('PDF · light frame source', FD), L('Original Canva design · sign-in may be required', fr[0]['canvaUrl'])] + [L(f"{f['name']} · {f['width']} × {f['height']} PNG", f['url']) for f in fr] + [L(f"{f['name']} · @2x PNG", f['url2x']) for f in fr]))
first = next(i for i, f in enumerate(files) if f['area'].lower().startswith('social'))
files[first:first] = sets
json.dump(files, open('/tmp/mpdf/files.json', 'w')); print(len(files))
