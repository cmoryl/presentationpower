"""Translate Illustrator native art operators into PDF content-stream operators.
Geometry and CMYK values are copied as written; nothing is redrawn.
Illustrator keeps paint state across groups and clip groups, so the current
state is tracked and re-issued before every paint."""
import re

NUM = re.compile(rb'^-?[\d.]+(e-?\d+)?$')
PAINT = {'f': 'f', 'F': 'f', 's': 's', 'S': 'S', 'b': 'b', 'B': 'B', 'n': 'n', 'N': 'n'}
CLOSE = set('fsbn')
KEYS = ('fill', 'stroke', 'w', 'j', 'J', 'M', 'd')


def new_state():
    return {'fill': '0 0 0 1 k', 'stroke': '0 0 0 1 K', 'w': '1 w', 'j': '0 j', 'J': '0 J', 'M': '10 M', 'd': '[]0 d', 'eo': False}


def state_ops(st):
    return '\n'.join(st[k] for k in KEYS)


def conv(lines, st=None, emit=True):
    st = dict(st or new_state())
    out = []
    path = []
    clip = False
    comp = 0
    cpaint = None
    cbuf = []
    for raw in lines:
        s = raw.strip()
        if not s or s.startswith(b'%'):
            continue
        t = s.split()
        op = t[-1].decode('latin1')
        a = t[:-1]
        isnum = all(NUM.match(x) for x in a)
        A = ' '.join(x.decode() for x in a) if isnum else ''
        if op in ('m', 'l', 'L', 'c', 'C', 'v', 'V', 'y', 'Y') and isnum:
            if emit: path.append(A + ' ' + op.lower())
        elif op == 'h':
            if path: path.append('h')
        elif op == 'W':
            clip = True
        elif op in PAINT:
            if not path:
                clip = False if not comp else clip
                continue
            body = ' '.join(path)
            path = []
            if op in CLOSE:
                body += ' h'
            if comp:
                cbuf.append(body)
                if op not in 'nN':
                    cpaint = cpaint or op
                continue
            if not clip:
                out.append(state_ops(st))
            out.append(body + ' ' + finish(op, clip, st['eo']))
            clip = False
        elif op == '*u':
            comp += 1; cpaint = None; cbuf = []
        elif op == '*U':
            comp -= 1
            if cbuf:
                if not clip:
                    out.append(state_ops(st))
                out.append('\n'.join(cbuf) + ' ' + finish(cpaint or 'n', clip, st['eo']))
            cbuf = []
            clip = False
        elif op in ('k', 'g') and isnum and a:
            st['fill'] = A + ' ' + op
        elif op in ('K', 'G') and isnum and a:
            st['stroke'] = A + ' ' + op
        elif op in ('w', 'j', 'J', 'M') and isnum and a:
            st[op] = A + ' ' + op
        elif op == 'd':
            st['d'] = s.decode('latin1')
        elif op in ('x', 'X', 'Xx', 'XX'):
            v = [x.decode('latin1') for x in a[:4]]
            if op in ('Xx', 'XX') and a[-1] == b'1':
                val = ' '.join(v[:3]) + (' rg' if op == 'Xx' else ' RG')
            else:
                val = ' '.join(v) + (' k' if op in ('x', 'Xx') else ' K')
            st['fill' if op in ('x', 'Xx') else 'stroke'] = val
        elif op in ('Xa', 'XA') and isnum:
            st['fill' if op == 'Xa' else 'stroke'] = ' '.join(x.decode() for x in a[:3]) + (' rg' if op == 'Xa' else ' RG')
        elif op == 'XR' and isnum:
            st['eo'] = a[0] == b'1'
        elif op == 'q':
            out.append('q')
        elif op == 'Q':
            out.append('Q')
    return ('\n'.join(out) if emit else None), st


def finish(op, clip, evenodd):
    star = '*' if evenodd else ''
    if clip:
        return 'W%s n' % star
    p = PAINT[op]
    if p in ('f', 'b', 'B'):
        p += star
    return p
