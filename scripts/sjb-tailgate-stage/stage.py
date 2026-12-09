"""Tailgate stage pieces from Chris's tailgate-start.ai, at the supplied stage sizes.
Uniform scale + translation only; grounds are extended with the piece's own
ground colour, and the pennant's plain middle band is shortened (never stretched)."""
import os, subprocess, json
os.chdir('/home/claude/tg')
from build import place, rect, write_pdf

IN = 72.0
NAVY_STRIP = (0.900694310665131, 0.792629897594452, 0.519127190113068, 0.638941049575806)
CYAN = (0.71484375, 0.16015625, 0, 0)
WHITE = (0, 0, 0, 0)

pieces = []

def strip(slug, label, region, ground, src_note):
    x0, y0, x1, y1 = region
    W, H = 20 * IN, 240 * IN
    s = W / (x1 - x0)
    h = (y1 - y0) * s
    c = rect(ground, 0, 0, W, H) + '\n' + place(region, s, 0, H, clip=(0, H - h, W, h)) + '\n' + rect(ground, 0, 0, W, H - h + 6)
    pieces.append((slug, label, W, H, c, src_note + '; art %.0f in tall at 20 in wide, ground extended %.0f in at the foot' % (h / IN, (H - h) / IN)))

# outer strips (navy, TRANSPERFECT + badges) and inner strips (cyan, SAN JUAN BOWL)
strip('tailgate-stage-strip-outer-left', 'Stage strip · outer left (navy TRANSPERFECT)', (-1525, 6692, -1362, 8118), NAVY_STRIP, 'stage mock-up, far-left strip')
strip('tailgate-stage-strip-outer-right', 'Stage strip · outer right (navy TRANSPERFECT)', (2267, 6745, 2430, 8091), NAVY_STRIP, 'stage mock-up, far-right strip')
strip('tailgate-stage-strip-inner-left', 'Stage strip · inner left (sky SAN JUAN BOWL)', (-730, 6722, -592, 7691), CYAN, 'stage mock-up, inner-left strip')
strip('tailgate-stage-strip-inner-right', 'Stage strip · inner right (sky SAN JUAN BOWL)', (1615, 6746, 1753, 7715), CYAN, 'stage mock-up, inner-right strip')

# pennants: navy/gold pennant concept, plain middle band shortened so the piece is 84 x 240 in incl. point
def pennant(slug, label, region, cut_at):
    x0, y0, x1, y1 = region
    W, H = 84 * IN, 240 * IN
    s = W / (x1 - x0)
    full = (y1 - y0) * s
    remove = (full - H) / s           # file units to take out of the plain band
    top = (x0, y0, x1, cut_at)
    bot = (x0, cut_at + remove, x1, y1)
    ht = (cut_at - y0) * s
    c = place((x0, cut_at + remove - 40 / s, x1, y1 + 1), s, 0, H - ht + 40, clip=(0, 0, W, H - ht + 40), sel=region)
    c += '\n' + place(region, s, 0, H, clip=(0, H - ht, W, ht))
    NV = (0.83984375, 0.77734375, 0.5546875, 0.73828125)
    for a, b in ((0.25, 3.45), (4.35, 79.75), (80.65, 83.85)):   # cover screen-preview seam at the splice
        c += '\n' + rect(NV, a * IN, H - ht - 20, (b - a) * IN, 80)
    for a, b in ((3.48, 4.32), (79.78, 80.62)):
        c += '\n' + rect((0.01171875, 0.1328125, 1, 0), a * IN, H - ht - 20, (b - a) * IN, 80)
    pieces.append((slug, label, W, H, c, 'pennant concept (navy, gold keyline); plain navy band shortened %.1f in so the point lands at 20 ft' % (remove * s / IN)))

pennant('tailgate-stage-pennant-left', 'Stage pennant · left (7 x 20 ft incl. point)', (1229, -5820, 2055, -3172), -4400)
pennant('tailgate-stage-pennant-right', 'Stage pennant · right (7 x 20 ft incl. point)', (1229, -5820, 2055, -3172), -4400)

# lower front 32 x 5 ft: the bottom row of the stage mock-up, centred on white
R = (-520, 7840, 1572, 8150)
W, H = 384 * IN, 60 * IN
s = min(W * 0.995 / (R[2] - R[0]), H * 0.92 / (R[3] - R[1]))
w, h = (R[2] - R[0]) * s, (R[3] - R[1]) * s
c = rect(WHITE, 0, 0, W, H) + '\n' + place(R, s, (W - w) / 2, H - (H - h) / 2, clip=(0, 0, W, H))
pieces.append(('tailgate-stage-front', 'Stage lower front · 32 x 5 ft', W, H, c, 'stage mock-up bottom row (badge, SJB panels, sun-and-waves lockup) at one uniform scale on white'))

# badge 7 ft high, proportional width
R = (218, 6233, 885, 6882)
H = 84 * IN
s = H / (R[3] - R[1]); W = (R[2] - R[0]) * s
pieces.append(('tailgate-stage-badge', 'Stage badge · 7 ft high', W, H, place(R, s, 0, H), 'badge from the stage mock-up header, die-cut, no ground'))

man = []
os.makedirs('stage-out', exist_ok=True)
for slug, label, W, H, c, note in pieces:
    pdf = f'stage-out/{slug}.pdf'
    write_pdf(pdf, W, H, c, label)
    man.append(dict(id=slug, label=label, wIn=round(W / IN, 2), hIn=round(H / IN, 2), note=note, source='tailgate-start.ai (Chris, Dropbox)'))
json.dump(man, open('stage-out/manifest.json', 'w'), indent=1)
print(json.dumps(man, indent=1))
