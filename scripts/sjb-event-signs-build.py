"""Builds San Juan Bowl event-sign masters (SVG + Illustrator-compatible PDF + PNG preview)
from the supplied Bowl logo SVGs, placed unchanged (inlined as a scaled group).
Sizes marked working=True are not confirmed and must be replaced once supplied."""
import re, sys, json, cairosvg, pathlib
SRC = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
NAVY, SKY, GOLD, WHITE = "#0D0E21", "#00AAE7", "#FFD600", "#FFFFFF"
SITE = "SANJUANBOWL.COM"

def logo(name, x, y, size, pfx):
    s = (SRC / name).read_text()
    style = re.search(r"<style>(.*?)</style>", s, re.S).group(1)
    style = re.sub(r"\.(st\d+)", lambda m: f".{pfx}{m.group(1)}", style)
    body = re.search(r"</defs>(.*)</svg>", s, re.S).group(1)
    body = re.sub(r'class="(st\d+)"', lambda m: f'class="{pfx}{m.group(1)}"', body)
    k = size / 1254
    return f"<style>{style}</style><g transform='translate({x},{y}) scale({k})'>{body}</g>"

def text(x, y, size, s, fill, anchor="middle", weight="bold", ls=0):
    return f"<text x='{x}' y='{y}' font-family='Geist' font-weight='{weight}' font-size='{size}' fill='{fill}' text-anchor='{anchor}' letter-spacing='{ls}'>{s}</text>"

def svg(w, h, inner):  # units = inches * 72 (points)
    return f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}pt' height='{h}pt' viewBox='0 0 {w} {h}'>{inner}</svg>"

pieces = []
def emit(slug, w_in, h_in, inner, working, note):
    W, H = w_in * 72, h_in * 72
    doc = svg(W, H, inner(W, H))
    (OUT / f"{slug}.svg").write_text(doc)
    cairosvg.svg2pdf(bytestring=doc.encode(), write_to=str(OUT / f"{slug}.pdf"))
    cairosvg.svg2png(bytestring=doc.encode(), write_to=str(OUT / f"{slug}.png"), output_width=1600)
    pieces.append(dict(slug=slug, wIn=w_in, hIn=h_in, workingSize=working, note=note))

CREAM = "#F3EFE4"
HEAD = "Barlow Condensed"

from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
_HF = TTFont(str(pathlib.Path.home() / ".fonts/BarlowCondensed-900-normal.ttf"))
def _outline(s, size):
    gs = _HF.getGlyphSet(); cmap = _HF.getBestCmap(); upm = _HF["head"].unitsPerEm
    x = 0; parts = []
    for ch in s:
        g = cmap.get(ord(ch)); pen = SVGPathPen(gs); gs[g].draw(pen)
        parts.append(f"<path transform='translate({x},0)' d='{pen.getCommands()}'/>"); x += gs[g].width
    k = size / upm
    return "".join(parts), x * k, k

def htext(x, y, size, s, anchor="start", fill=WHITE, italic=False):
    """Headline lettering outlined to vector paths so Illustrator and Canva render it identically."""
    body, width, k = _outline(s, size)
    if anchor == "middle": x -= width / 2
    o = size * 0.05
    lay = lambda dx, dy, f, extra="": f"<g transform='translate({x+dx},{y+dy}) scale({k},{-k})' fill='{f}' {extra}>{body}</g>"
    return (lay(o*1.6, o*1.6, NAVY) + lay(o, o, SKY)
            + lay(0, 0, NAVY, f"stroke='{NAVY}' stroke-width='{size*0.06/k}' stroke-linejoin='round'") + lay(0, 0, fill))

def itext(x, y, size, s, fill, anchor="start", ls=0.12):
    return f"<text x='{x}' y='{y}' font-family='Barlow Condensed ExtraBold' font-weight='normal' font-style='italic' font-size='{size}' fill='{fill}' text-anchor='{anchor}' letter-spacing='{size*ls}'>{s}</text>"

def dots(x0, y0, w, h, step, color, fade_down=True, rmax=0.42):
    out = []; rows = int(h / step) + 1; cols = int(w / step) + 1
    for r in range(rows):
        k = 1 - r / rows if fade_down else r / rows
        rad = step * rmax * k
        if rad < step * 0.04: continue
        off = step / 2 if r % 2 else 0
        for c in range(cols):
            out.append(f"<circle cx='{x0 + c*step + off:.1f}' cy='{y0 + r*step:.1f}' r='{rad:.1f}'/>")
    return f"<g fill='{color}'>{''.join(out)}</g>"

def varsity_frame(W, H, footer=True):
    u = min(W, H); m = u * 0.06; fh = H * 0.16 if footer else 0
    ix, iy, iw, ih = m, m, W - 2*m, H - 2*m
    g = [f"<rect width='{W}' height='{H}' fill='{NAVY}'/>",
         f"<rect x='{ix}' y='{iy}' width='{iw}' height='{ih}' fill='{CREAM}'/>",
         f"<defs><clipPath id='in'><rect x='{ix}' y='{iy}' width='{iw}' height='{ih}'/></clipPath></defs>",
         f"<g clip-path='url(#in)'>{dots(ix, iy, iw, (ih - fh) * 0.75, u * 0.03, SKY)}</g>"]
    if footer:
        g.append(f"<rect x='{ix}' y='{iy+ih-fh}' width='{iw}' height='{fh}' fill='{NAVY}'/>")
        g.append(itext(W/2, iy + ih - fh*0.32, fh*0.42, "WWW.SANJUANBOWL.COM", WHITE, "middle"))
    g.append(f"<rect x='{ix}' y='{iy}' width='{iw}' height='{ih}' fill='none' stroke='{GOLD}' stroke-width='{u*0.008}'/>")
    # dashed sky bars top/bottom centre
    dw, dh, gap = u*0.022, m*0.22, u*0.012
    for yy in (m*0.39, H - m*0.61):
        for i in range(14):
            x = W/2 - 7*(dw+gap) + i*(dw+gap)
            g.append(f"<path d='M{x+dh*0.6},{yy} h{dw} l{-dh*0.6},{dh} h{-dw} Z' fill='{SKY}'/>")
    # diagonal corner stripes
    for (cx, cy, sx, sy) in ((0, 0, 1, 1), (W, H, -1, -1)):
        for i, col in enumerate((GOLD, SKY, GOLD)):
            a = u*(0.10 + i*0.05); b = a + u*0.028
            g.append(f"<path d='M{cx+sx*a},{cy} L{cx+sx*b},{cy} L{cx},{cy+sy*b} L{cx},{cy+sy*a} Z' fill='{col}'/>")
    g.append(itext(W - m*1.1, m*0.68, m*0.34, "TRANSPERFECT SAN JUAN BOWL", WHITE, "end"))
    return "".join(g), (ix, iy, iw, ih - fh)

# 1. Football wayfinding sign, 36 x 48 in, die-cut football, logo only (sky + gold).
def football(ground):
    def f(W, H):
        cx = W / 2
        shape = f"M{cx},{0.01*H} C{W*1.02},{H*0.18} {W*1.02},{H*0.82} {cx},{H*0.99} C{-W*0.02},{H*0.82} {-W*0.02},{H*0.18} {cx},{0.01*H} Z"
        inner = f"M{cx},{0.045*H} C{W*0.97},{H*0.2} {W*0.97},{H*0.8} {cx},{H*0.955} C{W*0.03},{H*0.8} {W*0.03},{H*0.2} {cx},{0.045*H} Z"
        laces = "".join(f"<rect x='{cx-W*0.09}' y='{H*(0.16+i*0.045)}' width='{W*0.18}' height='{H*0.012}' rx='4' fill='{WHITE}' stroke='{NAVY}' stroke-width='{W*0.004}'/>" for i in range(6))
        stitch = f"<rect x='{cx-W*0.008}' y='{H*0.15}' width='{W*0.016}' height='{H*0.25}' fill='{WHITE}' stroke='{NAVY}' stroke-width='{W*0.004}'/>"
        L = W * 0.78
        return (f"<defs><clipPath id='fb'><path d='{inner}'/></clipPath></defs>"
                f"<path d='{shape}' fill='{NAVY}'/>"
                f"<path d='{inner}' fill='{ground}' stroke='{GOLD if ground == SKY else SKY}' stroke-width='{W*0.012}'/>"
                f"<g clip-path='url(#fb)'>{dots(0, H*0.05, W, H*0.4, W*0.035, WHITE, rmax=0.3)}</g>"
                + stitch + laces + logo("sjb-logo-color.svg", cx - L/2, H*0.43, L, "c"))
    return f
emit("football-wayfinding-sky", 36, 48, football(SKY), False, "Die-cut football, Caribbean Sky, Varsity keyline and halftone; logo only. Base not included.")
emit("football-wayfinding-gold", 36, 48, football(GOLD), False, "Die-cut football, Bowl Gold, Varsity keyline and halftone; logo only. Base not included.")

# 2. VIP arch banners, Varsity frame (Header layout: headline left, badge right).
def arch(big, sub):
    def f(W, H):
        frame, (x, y, w, h) = varsity_frame(W, H)
        L = h * 0.92
        return (frame + logo("sjb-logo-dark.svg", x + w - L - w*0.02, y + h*0.04, L, "d")
                + htext(x + w*0.04, y + h*0.62, min(h*0.66, (w - L - w*0.1) / (len(big) * 0.47)), big)
                + itext(x + w*0.045, y + h*0.86, h*0.13, sub, NAVY, ls=0.2))
    return f
emit("vip-entrance-arch", 120, 36, arch("ENTRADA VIP", "VIP ENTRANCE"), True, "Estimated 10 × 3 ft (common truss-arch banner); confirm with the rental vendor.")
emit("vip-exit-arch", 120, 36, arch("SALIDA", "EXIT"), True, "Estimated 10 × 3 ft (common truss-arch banner); confirm with the rental vendor.")

# 3. Table wraps, Varsity frame.
def table_front(W, H):
    frame, (x, y, w, h) = varsity_frame(W, H)
    L = h * 0.94
    return frame + logo("sjb-logo-dark.svg", W/2 - L/2, y + h*0.03, L, "t")
def table_side(W, H):
    frame, (x, y, w, h) = varsity_frame(W, H)
    L = min(w, h) * 0.92
    return frame + logo("sjb-logo-dark.svg", W/2 - L/2, y + (h-L)/2, L, "s")
emit("table-wrap-main-front", 72, 30, table_front, True, "Working size 6 ft × 30 in front — exact table dimensions pending.")
emit("table-wrap-side-cube", 30, 30, table_side, True, "Working size 30 × 30 in face — exact side-table dimensions pending.")
(OUT / "manifest.json").write_text(json.dumps(pieces, indent=2))
