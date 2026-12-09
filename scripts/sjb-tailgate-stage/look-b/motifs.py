"""Flat vector motifs in the SJB logo palette (CMYK PDF operators), after the
Dec 3 stage comps (ref_A–F): palm blades, football with laces, halftone fade,
star + chevrons. Units: PDF points, y up."""
import math

NAVY = (0.83203125, 0.76953125, 0.55859375, 0.74609375)
CYAN = (0.71484375, 0.16015625, 0, 0)
DEEP = (0.88, 0.52, 0.0, 0.08)      # mid blue for palm depth / football body
YELLOW = (0.01171875, 0.1328125, 1, 0)
WHITE = (0, 0, 0, 0)

def k(c): return '%.4f %.4f %.4f %.4f k' % c
def P(x, y): return '%.2f %.2f' % (x, y)

def blade(B, T, w, bend):
    """Tapered curved blade from base B to tip T; bend = sideways bow (pt)."""
    bx, by = B; tx, ty = T
    dx, dy = tx - bx, ty - by; L = math.hypot(dx, dy) or 1
    nx, ny = -dy / L, dx / L
    def at(t, side, wf):
        return (bx + dx * t + nx * (bend * math.sin(math.pi * t) + side * w * wf),
                by + dy * t + ny * (bend * math.sin(math.pi * t) + side * w * wf))
    a = at(0, 1, .5); c1 = at(.35, 1, .45); c2 = at(.75, 1, .18)
    d1 = at(.75, -1, .12); d2 = at(.35, -1, .35); e = at(0, -1, .5)
    return '%s m %s %s %s c %s %s %s c h f' % (P(*a), P(*c1), P(*c2), P(tx, ty), P(*d1), P(*d2), P(*e))

def frond(ox, oy, ang0, ang1, n, length, width, bend, color, lscale=None):
    """Fan of n blades from origin, angles in degrees."""
    out = [k(color)]
    for i in range(n):
        t = i / max(1, n - 1)
        a = math.radians(ang0 + (ang1 - ang0) * t)
        L = length * (lscale[i] if lscale else (0.82 + 0.18 * math.sin(math.pi * t)))
        out.append(blade((ox, oy), (ox + L * math.cos(a), oy + L * math.sin(a)), width, bend))
    return '\n'.join(out)

def ellipse(cx, cy, rx, ry):
    m = 0.5523
    return ('%s m %s %s %s c %s %s %s c %s %s %s c %s %s %s c h' % (
        P(cx + rx, cy), P(cx + rx, cy + ry * m), P(cx + rx * m, cy + ry), P(cx, cy + ry),
        P(cx - rx * m, cy + ry), P(cx - rx, cy + ry * m), P(cx - rx, cy),
        P(cx - rx, cy - ry * m), P(cx - rx * m, cy - ry), P(cx, cy - ry),
        P(cx + rx * m, cy - ry), P(cx + rx, cy - ry * m), P(cx + rx, cy)))

def football(cx, cy, rx, ry, rot, laces=8, body=DEEP):
    """Football (flat, logo style): body, navy outline, white seam and laces along the top."""
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    o = ['q %.5f %.5f %.5f %.5f %.2f %.2f cm' % (c, s, -s, c, cx, cy)]
    o.append(k(body) + ' ' + ellipse(0, 0, rx, ry) + ' f')
    o.append('%.4f %.4f %.4f %.4f K %.2f w %s S' % (NAVY + (ry * 0.06, ellipse(0, 0, rx, ry))))
    # seam along y = 0.55 ry
    sy = ry * 0.55; sx = rx * 0.55
    o.append('%.4f %.4f %.4f %.4f K 1 J %.2f w %s m %s l S' % (WHITE + (ry * 0.05, P(-sx, sy), P(sx, sy))))
    lw, lh = rx * 0.045, ry * 0.32
    o.append(k(WHITE))
    for i in range(laces):
        x = -sx * 0.8 + (2 * sx * 0.8) * i / max(1, laces - 1)
        o.append('%s %s %s %s re f' % ('%.2f' % (x - lw / 2), '%.2f' % (sy - lh / 2), '%.2f' % lw, '%.2f' % lh))
    o.append('Q')
    return '\n'.join(o)

def swoosh(x0, y0, x1, y1, thick, bow, color):
    """Curved band from (x0,y0) to (x1,y1)."""
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    dx, dy = x1 - x0, y1 - y0; L = math.hypot(dx, dy); nx, ny = -dy / L, dx / L
    c = (mx + nx * bow, my + ny * bow)
    t = thick
    return '%s %s m %s %s %s c %s l %s %s %s c h f' % (
        k(color), P(x0, y0), P(x0 + (c[0] - x0) * .66, y0 + (c[1] - y0) * .66), P(x1 + (c[0] - x1) * .66, y1 + (c[1] - y1) * .66), P(x1, y1),
        P(x1 + nx * t, y1 + ny * t), P(x1 + nx * t + (c[0] - x1) * .66, y1 + ny * t + (c[1] - y1) * .66),
        P(x0 + nx * t + (c[0] - x0) * .66, y0 + ny * t + (c[1] - y0) * .66), P(x0 + nx * t, y0 + ny * t))

def halftone(x0, y0, w, h, pitch, color, fade='right'):
    """Dot grid; dot radius grows toward `fade` side."""
    o = [k(color)]
    cols = int(w / pitch); rows = int(h / pitch)
    for i in range(cols + 1):
        t = i / max(1, cols)
        f = t if fade == 'right' else 1 - t
        r = pitch * 0.5 * (f ** 1.4)
        if r < pitch * 0.04: continue
        for j in range(rows + 1):
            x = x0 + i * pitch + (pitch / 2 if j % 2 else 0); y = y0 + j * pitch
            if x > x0 + w: continue
            o.append(ellipse(x, y, r, r) + ' f')
    return '\n'.join(o)

def star(cx, cy, R, color=WHITE):
    pts = []
    for i in range(10):
        a = math.radians(90 + 36 * i); r = R if i % 2 == 0 else R * 0.40
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return k(color) + ' ' + P(*pts[0]) + ' m ' + ' '.join(P(*p) + ' l' for p in pts[1:]) + ' h f'

def chevron(x, y, h, depth, thick, color, flip=False):
    sgn = -1 if flip else 1
    pts = [(x, y + h), (x + sgn * depth, y + h / 2), (x, y), (x + sgn * thick, y), (x + sgn * (depth + thick), y + h / 2), (x + sgn * thick, y + h)]
    return k(color) + ' ' + P(*pts[0]) + ' m ' + ' '.join(P(*p) + ' l' for p in pts[1:]) + ' h f'

def clip(x, y, w, h):
    return '%.2f %.2f %.2f %.2f re W n' % (x, y, w, h)
