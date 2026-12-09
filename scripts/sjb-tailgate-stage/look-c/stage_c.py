"""Version C: stage pieces kit-built from other concepts in Chris's tailgate-start.ai
(yellow TRANSPERFECT banner, navy/yellow SAN JUAN BOWL banner, sky/white pennant,
yellow fort header bar). Each element uniformly scaled; plain grounds extended."""
import os, json
os.chdir('/home/claude/tg')
from build import place, place2, write_pdf, rect, ITEMS
import stage
IN = 72.0
YELLOW = (0.01171875, 0.1328125, 1, 0)
A = {p[0]: p for p in stage.pieces}
out = []

def vstrip(slug, label, B, top_px, foot_px, upx, lett_item, ground, note):
    """B = banner region; top/foot section cut in preview px; lettering item re-scaled to 14 in wide."""
    x0, y0, x1, y1 = B
    W, H = 20 * IN, 240 * IN
    s = W / (x1 - x0)
    ytop = y0 + top_px * upx
    yfoot = y0 + foot_px * upx
    ht = (ytop - y0) * s; hf = (y1 - yfoot) * s
    L = ITEMS[lett_item]
    sl = 14 * IN / L['w']
    lw, lh = L['w'] * sl, L['h'] * sl
    c = [rect(ground, 0, 0, W, H)]
    c.append(place((x0, y0, x1, ytop + 2), s, 0, H, clip=(0, H - ht, W, ht), sel=B, exclude=(lett_item,)))
    c.append(place((x0, yfoot, x1, y1), s, 0, hf, clip=(0, 0, W, hf), sel=B, exclude=(lett_item,)))
    mid_top, mid_bot = H - ht, hf
    ly = mid_bot + (mid_top - mid_bot + lh) / 2
    LR = (L['x'], L['y'], L['x'] + L['w'], L['y'] + L['h'])
    c.append(place(LR, sl, (W - lw) / 2, ly))
    out.append((slug, label, W, H, '\n'.join(c), note + '; top %.0f in and foot %.0f in sections at one scale, lettering re-set at 14 in wide (%.0f in tall), ground extended between' % (ht / IN, hf / IN, lh / IN)))

YB = (5318, 4365, 6252, 9638)
for side in ('left', 'right'):
    vstrip(f'tailgate-stage-strip-outer-{side}-c', f'Stage strip · outer {side} · version C (yellow TRANSPERFECT)', YB, 250, 715, 5273 / 900, 19, YELLOW,
           'from the yellow/sky TRANSPERFECT vertical banner concept')
NB = (-4211, -747, -3261, 4487)
for side in ('left', 'right'):
    vstrip(f'tailgate-stage-strip-inner-{side}-c', f'Stage strip · inner {side} · version C (navy/yellow SAN JUAN BOWL)', NB, 330, 690, 5234 / 900, 54, YELLOW,
           'from the navy/yellow SAN JUAN BOWL vertical banner concept')

# pennant: sky/white concept, plain sky band shortened
def pen_c(slug, label):
    R = (3220, -5785, 4060, -3120)
    x0, y0, x1, y1 = R
    W, H = 84 * IN, 240 * IN
    s = W / (x1 - x0)
    remove = ((y1 - y0) * s - H) / s
    cut = -4157
    ht = (cut - y0) * s
    CY = (0.71484375, 0.16015625, 0, 0)
    c = place((x0, cut + remove - 40 / s, x1, y1 + 1), s, 0, H - ht + 40, clip=(0, 0, W, H - ht + 40), sel=R)
    c += '\n' + place(R, s, 0, H, clip=(0, H - ht, W, ht))
    for a, b in ((0.85, 4.0), (5.0, 79.05), (80.0, 83.1)):   # cover screen-preview seam at the splice
        c += '\n' + rect(CY, a * IN, H - ht - 20, (b - a) * IN, 80)
    for a, b in ((4.08, 4.92), (79.13, 79.92)):
        c += '\n' + rect((0.01171875, 0.1328125, 1, 0), a * IN, H - ht - 20, (b - a) * IN, 80)
    out.append((slug, label, W, H, c, 'sky/white pennant concept; plain sky band shortened %.1f in so the point lands at 20 ft; wave tips beyond the pennant edge are trimmed' % (remove * s / IN)))
pen_c('tailgate-stage-pennant-left-c', 'Stage pennant · left · version C (sky/white)')
pen_c('tailgate-stage-pennant-right-c', 'Stage pennant · right · version C (sky/white)')

_, label, W, H, base, note = A['tailgate-stage-badge']
out.append(('tailgate-stage-badge-c', label, W, H, base, note))

os.makedirs('stage-c', exist_ok=True)
man = []
for slug, label, W, H, c, note in out:
    write_pdf(f'stage-c/{slug}.pdf', W, H, c, label)
    man.append(dict(id=slug, label=label, wIn=round(W / IN, 2), hIn=round(H / IN, 2), note=note))
json.dump(man, open('stage-c/manifest.json', 'w'), indent=1)
print('\n'.join('%s %sx%s | %s' % (m['id'], m['wIn'], m['hIn'], m['note']) for m in man))
