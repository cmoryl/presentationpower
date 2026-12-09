"""Version C lower front: Chris's TAILGATE/PORTÓN artboard (tailgate-start.ai page 1, the
PDF-compatible artboard incl. its outlined/embedded type) at 60 in high, widened to 32 ft by
extending the plain navy either side of the lettering. Placed as a Form XObject, unchanged."""
import pikepdf
from pikepdf import Pdf, Page, Name, Dictionary, Array
IN = 72.0
src = Pdf.open('/home/claude/tg/src/start.ai')
out = Pdf.new()
W, H = 384 * IN, 60 * IN
page = out.add_blank_page(page_size=(W / 10, H / 10))
page.obj.UserUnit = 10
sp = src.pages[0]
fx = out.copy_foreign(Page(sp).as_form_xobject())
page.Resources = Dictionary(XObject=Dictionary(Fx=fx))
mb = [float(v) for v in sp.MediaBox]
FM = float(fx.Matrix[0]) if '/Matrix' in fx else 1.0  # pikepdf folds /UserUnit into the form matrix
sw, sh = mb[2] - mb[0], mb[3] - mb[1]
s = H / sh
c1, c2 = 0.205 * sw, 0.805 * sw         # cut lines in plain navy (left of lettering / right of lettering)
gap = (W - sw * s) / 2
NAVY = '0.8320 0.7695 0.5586 0.7461 k'
ops = ['q 0.1 0 0 0.1 0 0 cm']
def part(a, b, dx):
    return 'q %.3f 0 %.3f %.3f re W n %.6f 0 0 %.6f %.3f %.3f cm /Fx Do Q' % (a * s + dx, (b - a) * s + 0.5, H, s / FM, s / FM, dx - mb[0] * s, -mb[1] * s)
def slice_(cx, x_at):
    sx = (gap + 60) / 2.0   # widen a 2-unit slice of plain navy (uniform) to fill the gap
    return 'q %.3f 0 %.3f %.3f re W n %.6f 0 0 %.6f %.3f %.3f cm /Fx Do Q' % (x_at - 30, gap + 60, H, sx / FM, s / FM, x_at - 30 - (cx - 1) * sx, 0)
ops.append(slice_(c1, c1 * s))
ops.append(slice_(c2, c2 * s + gap))
ops.append(part(0, c1, 0))
ops.append(part(c1, c2, gap))
ops.append(part(c2, sw, 2 * gap))
ops.append('Q')
page.Contents = out.make_stream('\n'.join(ops).encode())
page.TrimBox = Array([0, 0, W / 10, H / 10])
oc = src.Root.OCProperties
out.Root.OCProperties = pikepdf.Dictionary(OCGs=out.copy_foreign(oc.OCGs) if oc.OCGs.is_indirect else pikepdf.Array([out.copy_foreign(g) for g in oc.OCGs]), D=pikepdf.Dictionary(ON=pikepdf.Array([out.copy_foreign(g) for g in oc.OCGs]), Order=pikepdf.Array([out.copy_foreign(g) for g in oc.OCGs])))
out.docinfo['/Title'] = 'Stage lower front 32 x 5 ft - version C (TAILGATE/PORTON artboard)'
out.save('/home/claude/tg/stage-c/tailgate-stage-front-c.pdf')
print('gap in', gap / IN, 'art width in', sw * s / IN)
