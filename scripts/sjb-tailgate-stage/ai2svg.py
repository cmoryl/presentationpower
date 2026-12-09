"""Convert Illustrator native (AI legacy text) art section to SVG, keeping
coordinates and CMYK values (as data attributes) unchanged.
Usage: python3 ai2svg.py lines.txt start end out.svg [--cmyk-attr]
"""
import sys, re

def cmyk2rgb(c, m, y, k):
    # simple preview conversion with a mild coated-press correction
    r = 255 * (1 - c) * (1 - k)
    g = 255 * (1 - m) * (1 - k)
    b = 255 * (1 - y) * (1 - k)
    return '#%02x%02x%02x' % tuple(max(0, min(255, round(v))) for v in (r, g, b))

def fmt(v):
    return ('%.3f' % v).rstrip('0').rstrip('.')

class Conv:
    def __init__(self):
        self.out = []
        self.defs = []
        self.fill = '#000'; self.fillc = (0, 0, 0, 1)
        self.stroke = '#000'; self.strokec = (0, 0, 0, 1)
        self.w = 1; self.join = 0; self.cap = 0; self.miter = 10
        self.evenodd = False
        self.path = []
        self.cur = (0, 0)
        self.compound = 0
        self.cpath = []
        self.cpaint = None
        self.clipid = 0
        self.stack = []   # entries: 'u' or ['q', clipset, opened]
        self.clipflag = False
        self.bbox = [1e9, 1e9, -1e9, -1e9]

    def pt(self, x, y):
        X, Y = x, -y
        b = self.bbox
        b[0] = min(b[0], X); b[1] = min(b[1], Y); b[2] = max(b[2], X); b[3] = max(b[3], Y)
        return fmt(X) + ' ' + fmt(Y)

    def style(self, op):
        f = op in 'fFbB'
        s = op in 'sSbB'
        a = []
        a.append('fill="%s"' % (self.fill if f else 'none'))
        if f:
            a.append('data-cmyk="%s"' % ','.join(fmt(v) for v in self.fillc))
            if self.evenodd: a.append('fill-rule="evenodd"')
        if s:
            a.append('stroke="%s" stroke-width="%s"' % (self.stroke, fmt(self.w)))
            a.append('stroke-linejoin="%s" stroke-linecap="%s" stroke-miterlimit="%s"' % (
                ['miter', 'round', 'bevel'][self.join], ['butt', 'round', 'square'][self.cap], fmt(self.miter)))
        return ' '.join(a)

    def emit(self, s):
        self.out.append(s)

    def paint(self, op):
        d = ' '.join(self.path)
        if op in 'fsbn':
            d += ' Z'
        self.path = []
        if self.compound:
            self.cpath.append(d)
            if op not in 'nN' or self.clipflag:
                self.cpaint = self.cpaint or op
            return
        self.finish(d, op)

    def finish(self, d, op):
        if self.clipflag:
            self.clipflag = False
            self.clipid += 1
            cid = 'c%d' % self.clipid
            rule = ' clip-rule="evenodd"' if self.evenodd else ''
            self.defs.append('<clipPath id="%s"><path d="%s"%s/></clipPath>' % (cid, d, rule))
            # attach to innermost q group
            for e in reversed(self.stack):
                if isinstance(e, list):
                    self.emit('<g clip-path="url(#%s)">' % cid)
                    e[1] += 1
                    break
            return
        if op in 'nN':
            return
        self.emit('<path d="%s" %s/>' % (d, self.style(op)))

    def run(self, lines):
        num = re.compile(rb'^-?[\d.]+(e-?\d+)?$')
        for raw in lines:
            s = raw.strip()
            if not s or s.startswith(b'%'):
                continue
            t = s.split()
            op = t[-1].decode('latin1')
            args = t[:-1]
            try:
                v = [float(a) for a in args] if all(num.match(a) for a in args) else None
            except ValueError:
                v = None
            if op == 'm' and v:
                self.path.append('M ' + self.pt(*v)); self.cur = (v[0], v[1])
            elif op in ('l', 'L') and v:
                self.path.append('L ' + self.pt(*v)); self.cur = (v[0], v[1])
            elif op in ('c', 'C') and v and len(v) == 6:
                self.path.append('C %s %s %s' % (self.pt(v[0], v[1]), self.pt(v[2], v[3]), self.pt(v[4], v[5]))); self.cur = (v[4], v[5])
            elif op in ('v', 'V') and v and len(v) == 4:
                self.path.append('C %s %s %s' % (self.pt(*self.cur), self.pt(v[0], v[1]), self.pt(v[2], v[3]))); self.cur = (v[2], v[3])
            elif op in ('y', 'Y') and v and len(v) == 4:
                self.path.append('C %s %s %s' % (self.pt(v[0], v[1]), self.pt(v[2], v[3]), self.pt(v[2], v[3]))); self.cur = (v[2], v[3])
            elif op == 'h':
                if self.path: self.path.append('Z')
            elif op == 'W':
                self.clipflag = True
            elif op in ('f', 'F', 's', 'S', 'b', 'B', 'n', 'N'):
                if self.path:
                    self.paint(op)
            elif op == 'k' and v and len(v) == 4:
                self.fillc = tuple(v); self.fill = cmyk2rgb(*v)
            elif op == 'K' and v and len(v) == 4:
                self.strokec = tuple(v); self.stroke = cmyk2rgb(*v)
            elif op == 'g' and v:
                self.fillc = (0, 0, 0, 1 - v[0]); self.fill = cmyk2rgb(0, 0, 0, 1 - v[0])
            elif op == 'G' and v:
                self.strokec = (0, 0, 0, 1 - v[0]); self.stroke = cmyk2rgb(0, 0, 0, 1 - v[0])
            elif op in ('x', 'X', 'Xx', 'XX'):
                try:
                    c = [float(a) for a in args[:4]]
                    if op in ('Xx', 'XX') and args[-1] == b'1':
                        col = '#%02x%02x%02x' % tuple(round(255 * q) for q in c[:3])
                    else:
                        col = cmyk2rgb(*c)
                    if op in ('x', 'Xx'): self.fill = col; self.fillc = tuple(c)
                    else: self.stroke = col; self.strokec = tuple(c)
                except Exception:
                    pass
            elif op in ('Xa', 'XA') and v:
                col = '#%02x%02x%02x' % tuple(round(255 * q) for q in v[:3])
                if op == 'Xa': self.fill = col
                else: self.stroke = col
            elif op == 'w' and v:
                self.w = v[0]
            elif op == 'j' and v:
                self.join = int(v[0])
            elif op == 'J' and v:
                self.cap = int(v[0])
            elif op == 'M' and v:
                self.miter = v[0]
            elif op == 'XR' and v:
                self.evenodd = v[0] == 1
            elif op == 'u':
                self.stack.append('u'); self.emit('<g>')
            elif op == 'U':
                if self.stack: self.stack.pop()
                self.emit('</g>')
            elif op == '*u':
                self.compound += 1; self.cpath = []; self.cpaint = None
            elif op == '*U':
                self.compound -= 1
                if self.cpath:
                    paint = self.cpaint or 'n'
                    self.finish(' '.join(self.cpath), paint)
                self.cpath = []
            elif op == 'q':
                self.stack.append(['q', 0]); self.emit('<g>')
            elif op == 'Q':
                while self.stack and not isinstance(self.stack[-1], list):
                    self.stack.pop(); self.emit('</g>')
                if self.stack:
                    e = self.stack.pop()
                    self.emit('</g>' * e[1])
                self.emit('</g>')
        return self

if __name__ == '__main__':
    L = open(sys.argv[1], 'rb').read().split(b'\n')
    a, b = int(sys.argv[2]), int(sys.argv[3])
    c = Conv().run(L[a:b])
    x0, y0, x1, y1 = c.bbox
    svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s %s %s %s" width="%s" height="%s"><defs>%s</defs>%s</svg>' % (
        fmt(x0), fmt(y0), fmt(x1 - x0), fmt(y1 - y0), fmt(x1 - x0), fmt(y1 - y0), ''.join(c.defs), '\n'.join(c.out))
    open(sys.argv[4], 'w').write(svg)
    print('bbox', [round(q) for q in c.bbox], 'paths', sum(1 for o in c.out if o.startswith('<path')), 'clips', c.clipid)
