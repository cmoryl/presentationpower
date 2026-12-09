"""Lay Chris's tailgate-start.ai stage concepts out at the supplied stage sizes.
Art is copied from the file's own vector operators; placement is uniform scale +
translation only. Where a supplied size is taller than the art's proportion, the
piece's own flat ground colour is extended (never stretched)."""
import json, zlib, subprocess, os
from ai2pdf import conv, new_state

L = open('lines.txt', 'rb').read().split(b'\n')
ITEMS = json.load(open('items.json'))
U = 12.0  # pt per file unit (1 unit = 1/6 in)
CACHE = {}
STATES = []
_st = new_state()
_prev = ITEMS[0]['a']
for _r in ITEMS:
    _, _st = conv(L[_prev:_r['a']], _st, emit=False)
    STATES.append(dict(_st))
    _, _st = conv(L[_r['a']:_r['b']], _st, emit=False)
    _prev = _r['b']
MINFRAC = 0.5

def content_in(region, exclude=()):
    """Items (top-level objects) whose centre lies in region (svg coords x0,y0,x1,y1)."""
    x0, y0, x1, y1 = region
    parts = []
    for k, r in enumerate(ITEMS):
        if k in exclude: continue
        ix = max(0, min(x1, r['x'] + r['w']) - max(x0, r['x']))
        iy = max(0, min(y1, r['y'] + r['h']) - max(y0, r['y']))
        area = max(r['w'], 0.01) * max(r['h'], 0.01)
        if ix * iy / area >= MINFRAC or (ix > 0 and iy > 0 and r['w'] * r['h'] < 0.0001):
            if k not in CACHE:
                CACHE[k] = conv(L[r['a']:r['b']], STATES[k])[0]
            parts.append(CACHE[k])
    return '\n'.join(parts)

def place(region, s, tx, ty, clip=None, exclude=(), sel=None):
    """Draw region's art scaled by s (pt per unit) with its top-left (svg) at page (tx, ty_top)."""
    x0, y0, x1, y1 = region
    # AI coords: x same, y_ai = -y_svg. Page: X = tx + (x - x0)*s ; Y = ty - (y0_svg - ... )
    # svg top y0 -> ai y = -y0 ; page Y = ty + (y_ai + y0)*s
    ops = ['q']
    if clip:
        ops.append('%.3f %.3f %.3f %.3f re W n' % clip)
    ops.append('%.6f 0 0 %.6f %.4f %.4f cm' % (s, s, tx - x0 * s, ty + y0 * s))
    ops.append(content_in(sel or region, exclude))
    ops.append('Q')
    return '\n'.join(ops)

def rect(c, x, y, w, h):
    return 'q %s k %.3f %.3f %.3f %.3f re f Q' % (' '.join(str(v) for v in c), x, y, w, h)

def write_pdf(path, W, H, content, title):
    # Pages over 200 in use /UserUnit 10 (as Illustrator does for large canvases):
    # the page box is written at 1/10 and the art scaled to match, so size stays 1:1.
    uu = ''
    if max(W, H) > 14400:
        content = 'q 0.1 0 0 0.1 0 0 cm\n' + content + '\nQ'
        W, H = W / 10, H / 10
        uu = ' /UserUnit 10'
    data = zlib.compress(content.encode('latin1'), 9)
    objs = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %.3f %.3f] /TrimBox [0 0 %.3f %.3f] /Contents 4 0 R /Resources << >>%s >>' % (W, H, W, H, uu),
    ]
    out = bytearray(b'%PDF-1.6\n%\xe2\xe3\xcf\xd3\n')
    offs = []
    for i, o in enumerate(objs):
        offs.append(len(out)); out += ('%d 0 obj\n%s\nendobj\n' % (i + 1, o)).encode()
    offs.append(len(out))
    out += ('4 0 obj\n<< /Length %d /Filter /FlateDecode >>\nstream\n' % len(data)).encode() + data + b'\nendstream\nendobj\n'
    offs.append(len(out))
    out += ('5 0 obj\n<< /Title (%s) /Creator (SJB tailgate stage layouts from tailgate-start.ai) >>\nendobj\n' % title).encode()
    x = len(out)
    out += b'xref\n0 6\n0000000000 65535 f \n' + b''.join(b'%010d 00000 n \n' % o for o in offs)
    out += b'trailer\n<< /Size 6 /Root 1 0 R /Info 5 0 R >>\nstartxref\n%d\n%%%%EOF\n' % x
    open(path, 'wb').write(out)

def place2(region, sx, sy, tx, ty, clip=None, sel=None, exclude=()):
    """Like place, with separate x/y scale (used only to widen uniform 1-2 unit slices)."""
    x0, y0, x1, y1 = region
    ops = ['q']
    if clip:
        ops.append('%.3f %.3f %.3f %.3f re W n' % clip)
    ops.append('%.6f 0 0 %.6f %.4f %.4f cm' % (sx, sy, tx - x0 * sx, ty + y0 * sy))
    ops.append(content_in(sel or region, exclude))
    ops.append('Q')
    return '\n'.join(ops)
