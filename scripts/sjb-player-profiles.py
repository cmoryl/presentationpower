"""Versioned Chrome-style review cards; native text/logos over separate effect plates."""
import base64, io, json, os, requests
from pathlib import Path
from xml.sax.saxutils import escape
import cairosvg
from PIL import Image
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

root = Path(os.environ.get('SJB_PLAYER_PROFILE_DIR', '/tmp/bowl-player-profiles'))
c = json.loads((root / 'config.json').read_text())
colours = {v['id']: v['hex'] for v in c['colours']}
navy, gold, sky, white = [colours[k] for k in ['navy', 'gold', 'sky', 'white']]
outdir = root / 'chrome-v2'; outdir.mkdir(exist_ok=True)
origin = 'https://transperfectelement.lovable.app'
stadium_path = Path('/dev-server/src/assets/sjb-stadium/stadium-night-portrait-4x5.jpg')
stadium = base64.b64encode(stadium_path.read_bytes()).decode()
manifest = []

def wrap_svg(body, height):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="{height}" viewBox="0 0 1080 {height}">{body}</svg>'

def plate(body, height, file):
    cairosvg.svg2png(bytestring=wrap_svg(body, height).encode(), write_to=str(file))

for team in c['teams']:
    data = requests.get(origin + team['logo']['url'], timeout=60).content
    Image.open(io.BytesIO(data)).verify()
    logo_path = outdir / (team['id'] + '-logo.png'); logo_path.write_bytes(data)
    for fmt, H in [('feed', 1350), ('story', 1920)]:
        W = 1080; name_y = H - 475; photo_bottom = name_y - 32
        stem = f"sjb-player-profile-{team['id']}-{fmt}-en-1080x{H}"
        defs = f'''<defs>
          <linearGradient id="chrome" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="{white}"/><stop offset=".16" stop-color="{navy}"/><stop offset=".28" stop-color="{white}"/><stop offset=".43" stop-color="{sky}"/><stop offset=".52" stop-color="{white}"/><stop offset=".69" stop-color="{navy}"/><stop offset=".86" stop-color="{white}"/><stop offset="1" stop-color="{sky}"/></linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{navy}" stop-opacity=".4"/><stop offset=".5" stop-color="{navy}" stop-opacity=".1"/><stop offset="1" stop-color="{navy}"/></linearGradient>
          <linearGradient id="name-foil"><stop stop-color="{white}"/><stop offset=".4" stop-color="{sky}"/><stop offset=".51" stop-color="{white}"/><stop offset="1" stop-color="{gold}"/></linearGradient>
          <pattern id="etch" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12L12 0" stroke="{white}" stroke-opacity=".1" stroke-width="1"/></pattern>
          <clipPath id="photo-clip"><rect x="68" y="230" width="944" height="{photo_bottom-230}" rx="8"/></clipPath>
        </defs>'''
        scene = f'''<g id="stadium-photo-layer" clip-path="url(#photo-clip)"><image href="data:image/jpeg;base64,{stadium}" x="68" y="230" width="944" height="{photo_bottom-230}" preserveAspectRatio="xMidYMid slice"/><rect x="68" y="230" width="944" height="{photo_bottom-230}" fill="url(#glass)"/></g>'''
        frame = f'''<g id="chrome-frame-layer"><rect x="22" y="22" width="1036" height="{H-44}" rx="26" fill="url(#chrome)"/><rect x="40" y="40" width="1000" height="{H-80}" rx="16" fill="{navy}"/><rect x="47" y="47" width="986" height="{H-94}" rx="12" fill="none" stroke="{white}" stroke-opacity=".55"/><path d="M58 230H1022M58 {photo_bottom}H1022" stroke="url(#chrome)" stroke-width="10"/><path d="M68 248V{photo_bottom-18}M1012 248V{photo_bottom-18}" stroke="url(#chrome)" stroke-width="4"/>
        <path d="M70 74H650L620 82H70ZM70 {name_y-13}H1010L980 {name_y+3}H70Z" fill="url(#name-foil)"/><rect x="60" y="{name_y+111}" width="960" height="222" fill="url(#etch)"/><rect x="70" y="{H-120}" width="940" height="52" fill="url(#chrome)"/>
        <rect x="84" y="{H-113}" width="400" height="38" fill="{white}"/>
        <path d="M80 272H160M80 272V352M1000 272H920M1000 272V352" fill="none" stroke="{white}" stroke-opacity=".65" stroke-width="2"/>
        </g>'''
        bg = f'<rect width="1080" height="{H}" fill="{navy}"/>'
        # Separate native picture layers preserve replaceability; complete SVG keeps vector chrome.
        scene_path = outdir / (stem + '-stadium-layer.png'); plate(defs + scene, H, scene_path)
        frame_path = outdir / (stem + '-chrome-layer.png'); plate(defs + frame, H, frame_path)
        prs = Presentation(); prs.slide_width = Inches(W/144); prs.slide_height = Inches(H/144)
        for sample in [False, True]:
            slide = prs.slides.add_slide(prs.slide_layouts[6]); slide.background.fill.solid(); slide.background.fill.fore_color.rgb = RGBColor.from_string(navy[1:])
            for path, label in [(frame_path, 'chrome-foil-frame'), (scene_path, 'replaceable-stadium-photo')]:
                shape = slide.shapes.add_picture(str(path), 0, 0, width=prs.slide_width, height=prs.slide_height); shape.name = label
            bits = [defs, bg, frame, scene]
            def text(value, x, y, size, color, label, width=900, bold=False):
                bits.append(f'<g id="{label}"><text x="{x}" y="{y+size}" font-family="Geist" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}">{escape(value)}</text></g>')
                sh = slide.shapes.add_textbox(Inches(x/144), Inches(y/144), Inches(width/144), Inches(size*1.5/144)); sh.name = label
                tf = sh.text_frame; tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
                p = tf.paragraphs[0]; p.text = value; p.font.name = 'Geist'; p.font.size = Pt(size/2); p.font.bold = bold; p.font.color.rgb = RGBColor.from_string(color[1:])
            text('SAN JUAN BOWL', 78, 94, 25, white, 'event-title', 680, True)
            text('CHROME / PLAYER SERIES', 78, 131, 18, sky, 'series-label', 680)
            text(team['name'].upper(), 78, 172, 39, white, 'team-name', 750, True)
            text('PORTRAIT PENDING', 100, photo_bottom-105, 24, white, 'replaceable-player-photo-frame', 840, True)
            text('Insert a team-cleared player cutout', 100, photo_bottom-68, 19, white, 'photo-rights-note', 840)
            # Logos remain unaltered with a calm white clear-space plate.
            bits.append(f'<g id="logo-plate"><rect x="844" y="80" width="156" height="132" rx="6" fill="{white}"/></g><g id="official-team-logo"><image href="data:image/png;base64,{base64.b64encode(data).decode()}" x="856" y="92" width="132" height="108" preserveAspectRatio="xMidYMid meet"/></g>')
            from pptx.enum.shapes import MSO_SHAPE
            sh = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(844/144), Inches(80/144), Inches(156/144), Inches(132/144)); sh.name='logo-clear-space'; sh.fill.solid(); sh.fill.fore_color.rgb=RGBColor.from_string(white[1:]); sh.line.fill.background()
            logo = Image.open(logo_path); scale = min(132/logo.width, 108/logo.height); lw, lh=logo.width*scale, logo.height*scale
            sh=slide.shapes.add_picture(str(logo_path), Inches((922-lw/2)/144), Inches((146-lh/2)/144), width=Inches(lw/144), height=Inches(lh/144)); sh.name='official-team-logo'
            text('SAMPLE PLAYER' if sample else 'PLAYER NAME', 78, name_y+12, 62, white, 'player-name', 930, True)
            text('#00 / POSITION TBD', 78, name_y+92, 28, gold, 'number-position', 900, True)
            text(team['mascot'].upper() + ' / YEAR — / HOMETOWN —', 78, name_y+145, 22, white, 'year-hometown', 920)
            for i in range(3):
                x=78+i*318
                text(f'STAT 0{i+1}',x,name_y+214,18,sky,f'stat-{i}-label',280,True)
                text('—',x,name_y+245,42,white,f'stat-{i}-value',280,True)
            text('SOURCE / SEASON: TO BE CONFIRMED', 78, H-173, 18, white, 'stats-source', 900)
            text('SANJUANBOWL.COM', 94, H-108, 23, navy, 'website', 850, True)
            text('SAMPLE / NOT FOR RELEASE' if sample else 'TEMPLATE / NOT FOR RELEASE',78,H-53,15,white,'review-status',900,True)
            suffix='-example' if sample else '-blank'
            svg=wrap_svg(''.join(bits), H); (outdir/(stem+suffix+'.svg')).write_text(svg)
            cairosvg.svg2png(bytestring=svg.encode(),write_to=str(outdir/(stem+suffix+'.png')))
        prs.save(outdir/(stem+'.pptx'))
        for suffix in ['-example.png','-blank.svg','-example.svg','.pptx']:
            fn=stem+suffix; manifest.append({'file':str(outdir/fn),'pointer':'src/assets/sjb-player-profiles/chrome-v2-final/'+fn+'.asset.json'})
(root/'uploads-chrome-v2.json').write_text(json.dumps(manifest))
print('Built four Chrome cards, blank/sample SVGs, previews and layered two-page decks.')
