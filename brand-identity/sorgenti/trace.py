import sys, numpy as np, potrace
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGBA')
W,H = im.size
s=3
a = im.split()[3].resize((W*s,H*s), Image.LANCZOS)
bm = potrace.Bitmap(np.array(a) < 128)
plist = bm.trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.2)
parts=[]
for curve in plist:
    sp=curve.start_point; d=[f"M{sp.x/s:.2f},{sp.y/s:.2f}"]
    for seg in curve.segments:
        if seg.is_corner:
            d.append(f"L{seg.c.x/s:.2f},{seg.c.y/s:.2f}L{seg.end_point.x/s:.2f},{seg.end_point.y/s:.2f}")
        else:
            d.append(f"C{seg.c1.x/s:.2f},{seg.c1.y/s:.2f} {seg.c2.x/s:.2f},{seg.c2.y/s:.2f} {seg.end_point.x/s:.2f},{seg.end_point.y/s:.2f}")
    d.append("Z"); parts.append("".join(d))
# tight bbox
bb = np.argwhere(np.array(im.split()[3])>20); y0,x0=bb.min(0); y1,x1=bb.max(0)
pad=4
print(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0-pad} {y0-pad} {x1-x0+2*pad} {y1-y0+2*pad}"><path fill-rule="evenodd" fill="currentColor" d="{"".join(parts)}"/></svg>')
