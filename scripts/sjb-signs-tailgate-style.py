"""Bowl event signs in the Tailgate/Portón live-file look (Chris, 2026-12-07):
flat Bowl navy ground, supplied dark-ground shield placed unchanged, white Squada One
caps (the face embedded in tailgate_start2.ai), English/Spanish. Lettering is outlined.
Usage: python3 sjb-signs-tailgate-style.py <logo-dark.svg> <SquadaOne.ttf> <outdir>"""
import re, sys, json, pathlib, subprocess
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
LOGO, FONT, OUT = map(pathlib.Path, sys.argv[1:4]); OUT.mkdir(parents=True, exist_ok=True)
NAVY, WHITE = "#111322", "#FFFFFF"   # ground sampled from the live file
F = TTFont(str(FONT)); GS = F.getGlyphSet(); CM = F.getBestCmap(); UPM = F["head"].unitsPerEm
CAP = F["OS/2"].sCapHeight or 700

def logo(x, y, size, pfx):
    s = LOGO.read_text()
    style = re.sub(r"\.(st\d+)", lambda m: f".{pfx}{m.group(1)}", re.search(r"<style>(.*?)</style>", s, re.S).group(1))
    body = re.sub(r'class="(st\d+)"', lambda m: f'class="{pfx}{m.group(1)}"', re.search(r"</defs>(.*)</svg>", s, re.S).group(1))
    return f"<style>{style}</style><g transform='translate({x},{y}) scale({size/1254})'>{body}</g>"

def words(s, track=0.08):
    x, parts = 0, []
    for ch in s:
        g = CM.get(ord(ch)); pen = SVGPathPen(GS); GS[g].draw(pen)
        parts.append(f"<path transform='translate({x},0)' d='{pen.getCommands()}'/>"); x += GS[g].width + UPM*track
    return "".join(parts), x - UPM*track

def line(cx, cy, s, cap_h, max_w):
    body, w = words(s); k = cap_h / CAP
    if w * k > max_w: k = max_w / w
    return f"<g fill='{WHITE}' transform='translate({cx - w*k/2},{cy + CAP*k/2}) scale({k},{-k})'>{body}</g>"

def arrow(cx, cy, w, left):
    h = w*0.6; d = "M0,20 H60 V0 L100,30 L60,60 V40 H0 Z" if not left else "M100,20 H40 V0 L0,30 L40,60 V40 H100 Z"
    return f"<path fill='{WHITE}' transform='translate({cx-w/2},{cy-h/2}) scale({w/100})' d='{d}'/>"

pieces = []
def emit(slug, w_in, h_in, inner, working, note):
    W, H = w_in*72, h_in*72
    doc = f"<svg xmlns='http://www.w3.org/2000/svg' width='{W}pt' height='{H}pt' viewBox='0 0 {W} {H}'><rect width='{W}' height='{H}' fill='{NAVY}'/>{inner(W,H)}</svg>"
    (OUT/f"{slug}.svg").write_text(doc)
    subprocess.run(["rsvg-convert", "-f", "pdf", "-o", str(OUT/f"{slug}.pdf"), str(OUT/f"{slug}.svg")], check=True)
    subprocess.run(["rsvg-convert", "-w", "1600", "-o", str(OUT/f"{slug}.png"), str(OUT/f"{slug}.svg")], check=True)
    pieces.append(dict(slug=slug, wIn=w_in, hIn=h_in, workingSize=working, note=note))

def banner(text):  # live-file layout: shield both ends, centred EN/ES; two lines when one would be too small
    def f(W, H):
        L = min(H*0.85, W*0.2); gap = W*0.02; area = W - 2*(L + gap)
        body, w = words(text); k_one = area / w * CAP
        if k_one >= H*0.26:
            t = line(W/2, H/2, text, min(H*0.34, k_one), area)
        else:
            en, es = text.split("/"); c = H*0.22
            t = line(W/2, H/2 - c*0.85, en, c, area) + line(W/2, H/2 + c*0.85, es, c, area)
        return logo(gap, (H-L)/2, L, "a") + logo(W - L - gap, (H-L)/2, L, "b") + t
    return f

def portrait(top, bottom, arrow_left=None):
    def f(W, H):
        L = W*0.62; out = logo((W-L)/2, H*0.04, L, "p"); y = H*0.04 + L*0.98
        if top: out += line(W/2, y + W*0.09, top, W*0.13, W*0.88); y += W*0.20
        if bottom: out += line(W/2, y + W*0.07, bottom, W*0.10, W*0.88); y += W*0.16
        if arrow_left is not None: out += arrow(W/2, (y + H*0.96)/2, W*0.55, arrow_left)
        return out
    return f

emit("vip-entrance-arch", 120, 36, banner("VIP ENTRANCE/ENTRADA VIP"), True, "Tailgate look. Estimated 10 × 3 ft (common truss-arch banner); confirm with the rental vendor.")
emit("vip-exit-arch", 120, 36, banner("EXIT/SALIDA"), True, "Tailgate look. Estimated 10 × 3 ft; confirm with the rental vendor.")
emit("table-wrap-main-front", 72, 30, banner("WELCOME/BIENVENIDOS"), True, "Tailgate look. Working size until table measurements arrive.")
emit("table-wrap-side-cube", 30, 30, portrait("WELCOME", "BIENVENIDOS"), True, "Tailgate look. Working size until table measurements arrive.")
emit("football-wayfinding-sky", 36, 48, lambda W,H: logo(W*0.1, (H-W*0.8)/2, W*0.8, "w"), False, "Tailgate look, logo only. Base not included.")
emit("wayfinding-arrow-vip-entrance", 36, 48, portrait("VIP ENTRANCE", "ENTRADA VIP", False), False, "Tailgate look; mirror the arrow per placement. Base not included.")
emit("wayfinding-arrow-exit", 36, 48, portrait("EXIT", "SALIDA", True), False, "Tailgate look; mirror the arrow per placement. Base not included.")
(OUT/"manifest.json").write_text(json.dumps(pieces, indent=2))
