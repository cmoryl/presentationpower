"""Versioned jersey/Chrome review cards; native text/logos over separate effect plates."""
import base64, io, json, os, random, requests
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
outdir = root / 'jersey-v3'; outdir.mkdir(exist_ok=True)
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
          <pattern id="jersey-mesh" width="12" height="10" patternUnits="userSpaceOnUse"><path d="M0 5L6 0L12 5L6 10Z" fill="none" stroke="{sky}" stroke-opacity=".08" stroke-width=".8"/><ellipse cx="6" cy="5" rx="1.7" ry="2.6" fill="{navy}"/><path d="M4 3Q6 1 8 3" fill="none" stroke="{white}" stroke-opacity=".12" stroke-width=".7"/></pattern>
          <clipPath id="photo-clip"><rect x="68" y="230" width="944" height="{photo_bottom-230}" rx="8"/></clipPath>
        </defs>'''
        scene = f'''<g id="stadium-photo-layer" clip-path="url(#photo-clip)"><image href="data:image/jpeg;base64,{stadium}" x="68" y="230" width="944" height="{photo_bottom-230}" preserveAspectRatio="xMidYMid slice"/><rect x="68" y="230" width="944" height="{photo_bottom-230}" fill="url(#glass)"/></g>'''
        frame = f'''<g id="chrome-frame-layer"><rect x="22" y="22" width="1036" height="{H-44}" rx="26" fill="url(#chrome)"/><rect x="40" y="40" width="1000" height="{H-80}" rx="16" fill="{navy}"/><rect x="47" y="47" width="986" height="{H-94}" rx="12" fill="none" stroke="{white}" stroke-opacity=".55"/><path d="M58 230H1022M58 {photo_bottom}H1022" stroke="url(#chrome)" stroke-width="10"/><path d="M68 248V{photo_bottom-18}M1012 248V{photo_bottom-18}" stroke="url(#chrome)" stroke-width="4"/>
        <path d="M70 74H650L620 82H70ZM70 {name_y-13}H1010L980 {name_y+3}H70Z" fill="url(#name-foil)"/><rect x="60" y="{name_y+111}" width="960" height="222" fill="url(#etch)"/><rect x="70" y="{H-120}" width="940" height="52" fill="url(#chrome)"/>
        <rect x="84" y="{H-113}" width="400" height="38" fill="{white}"/>
        <path d="M80 272H160M80 272V352M1000 272H920M1000 272V352" fill="none" stroke="{white}" stroke-opacity=".65" stroke-width="2"/>
        </g>'''
        fabric = f'''<g id="jersey-fabric-layer"><rect x="60" y="86" width="960" height="{H-250}" rx="8" fill="url(#jersey-mesh)"/><rect x="57" y="57" width="966" height="{H-114}" rx="8" fill="none" stroke="{white}" stroke-opacity=".38" stroke-width="1.5" stroke-dasharray="5 5"/>
        <path d="M73 {name_y+126}H1007M73 {name_y+327}H1007" stroke="{sky}" stroke-opacity=".28" stroke-dasharray="5 5"/>
        </g>'''
        stripes = f'''<g id="jersey-stripe-layer"><path d="M68 217H1012V230H68Z" fill="{gold}"/><path d="M68 230H1012V239H68Z" fill="{sky}"/><path d="M68 239H1012V245H68Z" fill="{white}"/>
        <path d="M68 {name_y-23}H1012V{name_y-10}H68Z" fill="{gold}"/><path d="M68 {name_y-10}H1012V{name_y-1}H68Z" fill="{sky}"/><path d="M68 {name_y-1}H1012V{name_y+5}H68Z" fill="{white}"/>
        <path d="M68 258L96 258L165 332L145 348Z M1012 258L984 258L915 332L935 348Z" fill="{gold}"/><path d="M68 290L88 290L145 351L131 364Z M1012 290L992 290L935 351L949 364Z" fill="{sky}"/><path d="M68 318L80 318L126 367L117 377Z M1012 318L1000 318L954 367L963 377Z" fill="{white}"/>
        </g>'''
        # Deterministic worn ink only on decorative bands; never distress supplied logos or roster text.
        rng = random.Random(20261212 + H)
        chips = []
        for band_y in [217, name_y-23]:
            for _ in range(95):
                x, y = rng.randrange(74, 1002), band_y+rng.randrange(2, 26)
                chips.append(f'<path d="M{x} {y}l{rng.randrange(2,9)} -1l-2 2h-4Z" fill="{navy}" fill-opacity=".66"/>')
        distress = '<g id="distressed-ink-layer">' + ''.join(chips) + '</g>'
        bg = f'<rect width="1080" height="{H}" fill="{navy}"/>'
        # Separate native picture layers preserve replaceability; complete SVG keeps vector chrome.
        scene_path = outdir / (stem + '-stadium-layer.png'); plate(defs + scene, H, scene_path)
        frame_path = outdir / (stem + '-chrome-layer.png'); plate(defs + frame, H, frame_path)
        fabric_path = outdir / (stem + '-jersey-fabric-layer.png'); plate(defs + fabric, H, fabric_path)
        trim_path = outdir / (stem + '-jersey-trim-layer.png'); plate(defs + stripes + distress, H, trim_path)
        prs = Presentation(); prs.slide_width = Inches(W/144); prs.slide_height = Inches(H/144)
        for sample in [False, True]:
            slide = prs.slides.add_slide(prs.slide_layouts[6]); slide.background.fill.solid(); slide.background.fill.fore_color.rgb = RGBColor.from_string(navy[1:])
            for path, label in [(frame_path, 'chrome-foil-frame'), (fabric_path, 'jersey-mesh-and-stitching'), (scene_path, 'replaceable-stadium-photo'), (trim_path, 'distressed-jersey-stripes')]:
                shape = slide.shapes.add_picture(str(path), 0, 0, width=prs.slide_width, height=prs.slide_height); shape.name = label
            bits = [defs, bg, frame, fabric, scene, stripes, distress]
            def text(value, x, y, size, color, label, width=900, bold=False):
                bits.append(f'<g id="{label}"><text x="{x}" y="{y+size}" font-family="Geist" font-size="{size}" font-weight="{700 if bold else 400}" fill="{color}">{escape(value)}</text></g>')
                sh = slide.shapes.add_textbox(Inches(x/144), Inches(y/144), Inches(width/144), Inches(size*1.5/144)); sh.name = label
                tf = sh.text_frame; tf.margin_left = tf.margin_top = tf.margin_right = tf.margin_bottom = 0
                p = tf.paragraphs[0]; p.text = value; p.font.name = 'Geist'; p.font.size = Pt(size/2); p.font.bold = bold; p.font.color.rgb = RGBColor.from_string(color[1:])
            text('SAN JUAN BOWL', 78, 94, 25, white, 'event-title', 680, True)
            text('JERSEY / PLAYER SERIES', 78, 131, 18, sky, 'series-label', 680)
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
            # A large outlined number echoes the jersey, but remains an explicit editable placeholder.
            number = slide.shapes.add_textbox(Inches(798/144), Inches((name_y+12)/144), Inches(200/144), Inches(110/144)); number.name='varsity-number-placeholder'
            tf=number.text_frame; tf.margin_left=tf.margin_top=tf.margin_right=tf.margin_bottom=0
            p=tf.paragraphs[0];p.text='00';p.font.name='Geist';p.font.bold=True;p.font.size=Pt(46);p.font.color.rgb=RGBColor.from_string(white[1:])
            from lxml import etree
            ns='http://schemas.openxmlformats.org/drawingml/2006/main'
            ln=etree.SubElement(p.runs[0]._r.get_or_add_rPr(),f'{{{ns}}}ln',w='15000');fill=etree.SubElement(ln,f'{{{ns}}}solidFill');etree.SubElement(fill,f'{{{ns}}}srgbClr',val=sky[1:])
            bits.append(f'<g id="varsity-number-placeholder"><text x="798" y="{name_y+101}" font-family="Geist" font-weight="700" font-size="92" fill="{white}" stroke="{sky}" stroke-width="3" paint-order="stroke fill">00</text></g>')
            text(team['mascot'].upper() + ' / YEAR — / HOMETOWN —', 78, name_y+145, 22, white, 'year-hometown', 710)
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
            fn=stem+suffix; manifest.append({'file':str(outdir/fn),'pointer':'src/assets/sjb-player-profiles/jersey-v3/'+fn+'.asset.json'})
(root/'uploads-jersey-v3.json').write_text(json.dumps(manifest))
print('Built four jersey cards, blank/sample SVGs, previews and layered two-page decks.')
