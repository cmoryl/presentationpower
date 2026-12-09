"""Test look B: Chris's stage pieces from tailgate-start.ai plus the Dec 3 comp
motifs (palm blades, football + laces, halftone, star + chevrons)."""
import os, json, subprocess
os.chdir('/home/claude/tg')
import stage                      # builds the look-A content (Chris's art at size)
from build import place, write_pdf
from motifs import *

IN = 72.0
A = {p[0]: p for p in stage.pieces}
out = []

def mirror(W, ops):
    return 'q -1 0 0 1 %.2f 0 cm\n%s\nQ' % (W, ops)

# ---- pennants: palm blades + football swoosh in the plain navy band
def pennant_b(slug, flip):
    _, label, W, H, base, note = A[slug]
    x0, x1, y0, y1 = 4.3 * IN, 79.7 * IN, 36.6 * IN, 170 * IN
    m = ['q', clip(x0, y0, x1 - x0, y1 - y0),
         frond(x1 + 150, 7900, 118, 212, 7, 3900, 430, 420, DEEP),
         frond(x1 + 60, 8300, 122, 205, 7, 3500, 360, 380, CYAN),
         frond(x0 - 100, 5200, -10, 62, 5, 2300, 300, -260, DEEP),
         football(4300, 3150, 2700, 1250, 24, laces=7),
         swoosh(x0 - 200, 4200, x1 + 200, 6100, 330, -700, YELLOW),
         swoosh(x0 - 200, 3750, x1 + 200, 5550, 110, -650, CYAN),
         'Q']
    ov = '\n'.join(m)
    if flip: ov = mirror(W, ov)
    out.append((slug + '-b', label + ' · test look B', W, H, base + '\n' + ov, note + '; test look B adds palm blades and football swoosh (Dec 3 comp motifs) in the plain band'))

pennant_b('tailgate-stage-pennant-left', False)
pennant_b('tailgate-stage-pennant-right', True)

# ---- outer strips (navy): foot treatment
def outer_b(slug, flip):
    _, label, W, H, base, note = A[slug]
    m = ['q', clip(0, 0, W, 64 * IN),
         frond(W + 80, 3700, 135, 235, 6, 1650, 200, 170, DEEP),
         frond(W + 40, 3900, 140, 228, 6, 1450, 170, 150, CYAN),
         football(820, 420, 1250, 560, 22, laces=5),
         swoosh(-60, 1350, W + 60, 2350, 210, -180, YELLOW),
         swoosh(-60, 1130, W + 60, 2080, 70, -170, CYAN),
         'Q']
    ov = '\n'.join(m)
    if flip: ov = mirror(W, ov)
    out.append((slug + '-b', label + ' · test look B', W, H, base + '\n' + ov, note + '; test look B foot: palm blades, swoosh, football'))

outer_b('tailgate-stage-strip-outer-left', False)
outer_b('tailgate-stage-strip-outer-right', True)

# ---- inner strips (sky): navy diagonal foot with yellow/white stripes, palm blades
def inner_b(slug, flip):
    _, label, W, H, base, note = A[slug]
    m = ['q', clip(0, 0, W, 99 * IN),
         frond(-120, 5600, -48, 38, 6, 1500, 190, -160, DEEP),
         k(WHITE) + ' 0 2330 m %.0f 3330 l %.0f 3500 l 0 2500 l h f' % (W, W),
         k(YELLOW) + ' 0 1900 m %.0f 2900 l %.0f 3230 l 0 2230 l h f' % (W, W),
         k(NAVY) + ' 0 0 m %.0f 0 l %.0f 2900 l 0 1900 l h f' % (W, W),
         football(760, 520, 1150, 520, 20, laces=5),
         'Q']
    ov = '\n'.join(m)
    if flip: ov = mirror(W, ov)
    out.append((slug + '-b', label + ' · test look B', W, H, base + '\n' + ov, note + '; test look B foot: navy wedge, yellow/white stripes, palm blades, football'))

inner_b('tailgate-stage-strip-inner-left', False)
inner_b('tailgate-stage-strip-inner-right', True)

# ---- lower front 32 x 5 ft: new composition from the comps, centre lockup from Chris's file
W, H = 384 * IN, 60 * IN
half = []
half.append(k(NAVY) + ' 0 0 %.0f %.0f re f' % (W / 2, H))
half.append(star(980, H / 2, 680))
half.append(chevron(1850, 520, H - 1040, 620, 260, CYAN))
half.append(chevron(2250, 520, H - 1040, 620, 260, YELLOW))
fx0, fx1 = 3300, 10350
half.append('q ' + clip(fx0, 520, fx1 - fx0, H - 1040))
half.append(k(YELLOW) + ' %.0f 520 %.0f %.0f re f' % (fx0, fx1 - fx0, H - 1040))
half.append(halftone(7200, 560, fx1 - 7200, H - 1100, 150, NAVY, 'right'))
half.append(football(5900, 250, 3700, 1500, 4, laces=9))
half.append(swoosh(fx0 - 100, 2650, 8600, 3150, 230, -260, CYAN))
half.append('Q')
half.append(k(CYAN) + ' 0 %.0f %.0f 160 re f 0 200 %.0f 160 re f' % (H - 360, W / 2, W / 2))
h = '\n'.join(half)
centre = []
px0, px1 = 10750, W - 10750
centre.append(k(WHITE) + ' %.0f 380 %.0f %.0f re f' % (px0, px1 - px0, H - 760))
R = (327, 7859, 792, 8157)
s = min((px1 - px0) * 0.9 / (R[2] - R[0]), (H - 900) / (R[3] - R[1]))
cw, ch = (R[2] - R[0]) * s, (R[3] - R[1]) * s
centre.append(place(R, s, (W - cw) / 2, H - (H - ch) / 2, clip=(px0, 380, px1 - px0, H - 760)))
front = h + '\n' + mirror(W, h) + '\n' + '\n'.join(centre)
out.append(('tailgate-stage-front-b', 'Stage lower front · 32 x 5 ft · test look B', W, H, front,
            'test look B: navy ground, star and chevrons at the ends, yellow fields with halftone and football laces after the Dec 3 comps; centre sun-and-waves lockup from tailgate-start.ai'))

# badge unchanged
_, label, W, H, base, note = A['tailgate-stage-badge']
out.append(('tailgate-stage-badge-b', label, W, H, base, note))

os.makedirs('stage-b', exist_ok=True)
man = []
for slug, label, W, H, c, note in out:
    write_pdf(f'stage-b/{slug}.pdf', W, H, c, label)
    man.append(dict(id=slug, label=label, wIn=round(W / IN, 2), hIn=round(H / IN, 2), note=note))
json.dump(man, open('stage-b/manifest.json', 'w'), indent=1)
print('\n'.join('%s %s x %s' % (m['id'], m['wIn'], m['hIn']) for m in man))
