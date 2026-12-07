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

# 1. Football wayfinding sign, 36 x 48 in, die-cut football, logo only (sky + gold).
def football(ground):
    def f(W, H):
        cx = W / 2
        shape = f"M{cx},{0.01*H} C{W*1.02},{H*0.18} {W*1.02},{H*0.82} {cx},{H*0.99} C{-W*0.02},{H*0.82} {-W*0.02},{H*0.18} {cx},{0.01*H} Z"
        laces = "".join(f"<rect x='{cx-W*0.09}' y='{H*(0.16+i*0.045)}' width='{W*0.18}' height='{H*0.012}' rx='4' fill='{WHITE}'/>" for i in range(6))
        stitch = f"<rect x='{cx-W*0.008}' y='{H*0.15}' width='{W*0.016}' height='{H*0.25}' fill='{WHITE}'/>"
        L = W * 0.78
        return (f"<path d='{shape}' fill='{ground}' stroke='{NAVY}' stroke-width='{W*0.02}'/>" + stitch + laces
                + logo("sjb-logo-color.svg", cx - L/2, H*0.43, L, "c"))
    return f
emit("football-wayfinding-sky", 36, 48, football(SKY), False, "Die-cut football, Caribbean Sky; logo only. Base not included.")
emit("football-wayfinding-gold", 36, 48, football(GOLD), False, "Die-cut football, Bowl Gold; logo only. Base not included.")

# 2. VIP arch banners (working size until supplied).
def arch(big, sub):
    def f(W, H):
        left = W*0.04 + H*0.78; cx = (left + W*0.98) / 2
        fs = min(H*0.44, (W*0.98 - left) * 0.9 / (len(big) * 0.68))
        return (f"<rect width='{W}' height='{H}' fill='{NAVY}'/>"
                f"<rect y='{H*0.86}' width='{W}' height='{H*0.14}' fill='{GOLD}'/>"
                f"<rect y='0' width='{W}' height='{H*0.03}' fill='{SKY}'/>"
                + logo("sjb-logo-dark.svg", W*0.02, H*0.06, H*0.78, "d")
                + text(cx, H*0.56, fs, big, GOLD, ls=H*0.01)
                + text(cx, H*0.77, H*0.1, sub, WHITE, ls=H*0.01)
                + text(W/2, H*0.955, H*0.075, SITE, NAVY, ls=H*0.01))
    return f
emit("vip-entrance-arch", 120, 36, arch("ENTRADA VIP", "VIP ENTRANCE"), True, "Estimated 10 × 3 ft (common truss-arch banner); confirm with the rental vendor.")
emit("vip-exit-arch", 120, 36, arch("SALIDA", "EXIT"), True, "Estimated 10 × 3 ft (common truss-arch banner); confirm with the rental vendor.")

# 3. Table wraps (exact dimensions pending; wrap fronts at working sizes).
def table_front(W, H):
    return (f"<rect width='{W}' height='{H}' fill='{NAVY}'/>"
            f"<path d='M0,{H} L{W*0.22},{H*0.55} L{W*0.3},{H} Z' fill='{SKY}'/>"
            f"<path d='M{W},{H} L{W*0.78},{H*0.55} L{W*0.7},{H} Z' fill='{GOLD}'/>"
            + logo("sjb-logo-dark.svg", W/2 - H*0.38, H*0.06, H*0.76, "t")
            + text(W/2, H*0.94, H*0.07, SITE, WHITE, ls=H*0.01))
def table_side(W, H):
    return (f"<rect width='{W}' height='{H}' fill='{NAVY}'/><rect y='{H*0.88}' width='{W}' height='{H*0.12}' fill='{GOLD}'/>"
            + logo("sjb-logo-dark.svg", W*0.14, H*0.06, W*0.72, "s")
            + text(W/2, H*0.965, H*0.06, SITE, NAVY, ls=H*0.008))
emit("table-wrap-main-front", 72, 30, table_front, True, "Working size 6 ft × 30 in front — exact table dimensions pending.")
emit("table-wrap-side-cube", 30, 30, table_side, True, "Working size 30 × 30 in face — exact side-table dimensions pending.")
(OUT / "manifest.json").write_text(json.dumps(pieces, indent=2))
