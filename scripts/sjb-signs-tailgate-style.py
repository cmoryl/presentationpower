"""Bowl event signs in the Tailgate/Portón live-file look (Chris, 2026-12-07):
supplied Bowl shield placed unchanged, Barlow Condensed Bold Italic caps (the Bowl heading face; earlier Squada One from
tailgate_start2.ai), English/Spanish, lettering outlined. Four looks per sign:
dark / light ground, each with or without the footer frame (gold keyline + rule,
official CBS mark, SANJUANBOWL.COM). Ticketera is not in the build, so it is omitted.
Usage: python3 sjb-signs-tailgate-style.py <asset-dir> <SquadaOne.ttf> <outdir>"""
import re, sys, json, pathlib, subprocess, base64
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
SRC, FONT, OUT = map(pathlib.Path, sys.argv[1:4]); OUT.mkdir(parents=True, exist_ok=True)
NAVY, NIGHT, WHITE, SKY, GOLD, LIGHT, FLAGSKY = "#111322", "#0A0B16", "#FFFFFF", "#00AAE7", "#FFD600", "#F5F3EE", "#4EACE5"
LOOKS = {  # ground, ink, shadow, shield file (dark ground uses the white-outline master), cbs mark
  "dark":  dict(ground=NAVY,  ink=WHITE, shadow=SKY, shield="sjb-logo-dark.svg",  cbs="cbs-white.svg"),
  "light": dict(ground=LIGHT, ink=NAVY,  shadow=SKY, shield="sjb-logo-color.svg", cbs="cbs-white.svg"),
  # Feather-flag look (Chris's Dec 4 flags): flag sky ground, white lettering, navy corner under white + gold diagonal stripes.
  "flag":  dict(ground=FLAGSKY, ink=WHITE, shadow=NAVY, shield="sjb-logo-color.svg", cbs="cbs-white.svg", stripes=True),
}
F = TTFont(str(FONT)); GS = F.getGlyphSet(); CM = F.getBestCmap(); UPM = F["head"].unitsPerEm
CAP = F["OS/2"].sCapHeight or 700
_n = [0]
def logo(file, x, y, size):
    _n[0] += 1; pfx = f"l{_n[0]}"; s = (SRC/file).read_text()
    style = re.sub(r"\.(st\d+)", lambda m: f".{pfx}{m.group(1)}", re.search(r"<style>(.*?)</style>", s, re.S).group(1))
    body = re.sub(r'class="(st\d+)"', lambda m: f'class="{pfx}{m.group(1)}"', re.search(r"</defs>(.*)</svg>", s, re.S).group(1))
    return f"<style>{style}</style><g transform='translate({x},{y}) scale({size/1254})'>{body}</g>"

def words(s, track=0.08):
    x, parts = 0, []
    for ch in s:
        g = CM.get(ord(ch)); pen = SVGPathPen(GS); GS[g].draw(pen)
        parts.append(f"<path transform='translate({x},0)' d='{pen.getCommands()}'/>"); x += GS[g].width + UPM*track
    return "".join(parts), x - UPM*track

def line(L, cx, cy, s, cap_h, max_w):
    """Stylised: slight forward slant, sky drop shadow, ink face."""
    body, w = words(s); k = cap_h / CAP
    if w*k > max_w: k = max_w / w
    x, y, o = cx - w*k/2, cy + CAP*k/2, CAP*k*0.07
    g = lambda dx, f: f"<g fill='{f}' transform='translate({x+dx},{y+dx}) scale({k},{-k})'>{body}</g>"
    return g(o, L["shadow"]) + g(0, L["ink"])

def arrow(L, cx, cy, w, left):
    h = w*0.6; d = "M100,20 H40 V0 L0,30 L40,60 V40 H100 Z" if left else "M0,20 H60 V0 L100,30 L60,60 V40 H0 Z"
    o = w*0.03; p = lambda dx, f: f"<path fill='{f}' transform='translate({cx-w/2+dx},{cy-h/2+dx}) scale({w/100})' d='{d}'/>"
    return p(o, L["shadow"]) + p(0, L["ink"])

def flag_t(W, H):
    """Stripe unit tied to the short side so arches, wraps and posts carry the same band weight."""
    return min(W, H)*(0.075 if W <= H else 0.09)

def flag_clear(W, H):
    """Usable height above the white stripe at its highest (right) point, with breathing room."""
    return H - flag_t(W, H)*4.0

def stripes(W, H):
    """Flag base: diagonal white + gold bands over a navy corner, rising left to right, symmetric weight."""
    t = flag_t(W, H); a, b = H - t*0.2, H - t*2.2   # baseline left / right
    band = lambda o, h, f: f"<path fill='{f}' d='M0,{a-o} L{W},{b-o} L{W},{b-o+h} L0,{a-o+h} Z'/>"
    return (band(0, H, NAVY) + band(t*0.75, t*0.38, GOLD) + band(t*1.35, t*0.38, WHITE)
            + f"<rect y='{H}' width='{W}' height='{t}' fill='{NAVY}'/>")

def footer(L, W, H, fh):
    cbs = base64.b64encode((SRC/L["cbs"]).read_bytes()).decode()
    k = W*0.006; y = H - fh; cw = min(W*(0.38 if W <= H else 0.2), fh*0.5*695/45)
    site_body, sw = words("SANJUANBOWL.COM", 0.12); sk = min(fh*0.3/CAP, W*(0.4 if W <= H else 0.25)/sw)
    return (f"<rect x='{k/2}' y='{k/2}' width='{W-k}' height='{H-k}' fill='none' stroke='{GOLD}' stroke-width='{k}'/>"
            f"<rect y='{y}' width='{W}' height='{fh}' fill='{NIGHT}'/><rect y='{y}' width='{W}' height='{k*1.4}' fill='{GOLD}'/>"
            f"<image href='data:image/svg+xml;base64,{cbs}' x='{W*0.05}' y='{y+(fh-cw*45/695)/2}' width='{cw}' height='{cw*45/695}'/>"
            f"<g fill='{WHITE}' transform='translate({W*0.95-sw*sk},{y+fh/2+CAP*sk/2}) scale({sk},{-sk})'>{site_body}</g>")

def banner(text):
    def f(L, W, H):
        S = min(H*(0.95 if L.get("stripes") else 0.85), W*0.2); gap = W*0.02; area = W - 2*(S + gap)
        _, w = words(text); k_one = area / w * CAP
        if k_one >= H*0.26 and not L.get("stripes"): t = line(L, W/2, H/2, text, min(H*0.34, k_one), area)
        else:
            en, es = text.split("/"); c = H*(0.3 if L.get("stripes") else 0.22)
            t = line(L, W/2, H/2 - c*0.85, en, c, area) + line(L, W/2, H/2 + c*0.85, es, c, area)
        return logo(L["shield"], gap, (H-S)/2, S) + logo(L["shield"], W - S - gap, (H-S)/2, S) + t
    return f

def portrait(top, bottom, arrow_left=None):
    def f(L, W, H):
        S = min(W*0.62, H*(0.36 if arrow_left is not None else 0.45)); out = logo(L["shield"], (W-S)/2, H*0.04, S); y = H*0.04 + S*0.98
        if top: out += line(L, W/2, y + W*0.09, top, W*0.13, W*0.86); y += W*0.20
        if bottom: out += line(L, W/2, y + W*0.07, bottom, W*0.10, W*0.86); y += W*0.16
        if arrow_left is not None: aw = max(W*0.34, min(W*0.5, (H - y - W*0.06)/0.6*0.85)); out += arrow(L, W/2, y + W*0.03 + (H - y)/2, aw, arrow_left)
        return out
    return f

pieces = []
def emit(slug, w_in, h_in, inner, working, note):
    W, H = w_in*72, h_in*72
    for look, L in LOOKS.items():
        for framed in (False, True):
            fh = max(H*0.12, 0.09*W if W < H else 0) if framed else 0
            fh = min(fh, H*0.16) if framed else 0
            doc = (f"<svg xmlns='http://www.w3.org/2000/svg' width='{W}pt' height='{H}pt' viewBox='0 0 {W} {H}'>"
                   f"<rect width='{W}' height='{H}' fill='{L['ground']}'/>"
                   + (stripes(W, H - fh) + inner(L, W, flag_clear(W, H - fh)) if L.get("stripes") else inner(L, W, H - fh))
                   + (footer(L, W, H, fh) if framed else "") + "</svg>")
            s = f"{slug}--{look}{'-footer' if framed else ''}"
            (OUT/f"{s}.svg").write_text(doc)
            subprocess.run(["rsvg-convert", "-f", "pdf", "-o", str(OUT/f"{s}.pdf"), str(OUT/f"{s}.svg")], check=True)
            subprocess.run(["rsvg-convert", "-w", "1600", "-o", str(OUT/f"{s}.png"), str(OUT/f"{s}.svg")], check=True)
    pieces.append(dict(slug=slug, wIn=w_in, hIn=h_in, workingSize=working, note=note))

emit("vip-entrance-arch", 120, 36, banner("VIP ENTRANCE/ENTRADA VIP"), True, "Estimated 10 × 3 ft (common truss-arch banner); confirm with the rental vendor.")
emit("vip-exit-arch", 120, 36, banner("EXIT/SALIDA"), True, "Estimated 10 × 3 ft; confirm with the rental vendor.")
emit("table-wrap-main-front", 72, 30, banner("WELCOME/BIENVENIDOS"), True, "Working size until table measurements arrive.")
emit("table-wrap-side-cube", 30, 30, portrait("WELCOME", "BIENVENIDOS"), True, "Working size until table measurements arrive.")
emit("football-wayfinding-sky", 36, 48, lambda L,W,H: logo(L["shield"], W*0.1, (H-W*0.8)/2, W*0.8), False, "Logo only. Base not included.")
emit("wayfinding-arrow-vip-entrance", 36, 48, portrait("VIP ENTRANCE", "ENTRADA VIP", False), False, "Mirror the arrow per placement. Base not included.")
emit("wayfinding-arrow-exit", 36, 48, portrait("EXIT", "SALIDA", True), False, "Mirror the arrow per placement. Base not included.")
(OUT/"manifest.json").write_text(json.dumps(pieces, indent=2))
