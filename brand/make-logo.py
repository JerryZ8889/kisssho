# 生成吉祥書院 KISSHO SCHOOL 品牌标志。用法：python3 make-logo.py <输出目录> <字体目录>，需要 pip install fonttools
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
FD=sys.argv[2] if len(sys.argv)>2 else './fonts/'  # NotoSerifSC-Bold.otf / -SemiBold.otf，从 https://github.com/notofonts/noto-cjk/tree/main/Serif/SubsetOTF/SC 下载
OUT=sys.argv[1]
fonts={'bold':TTFont(FD+'NotoSerifSC-Bold.otf'),'semi':TTFont(FD+'NotoSerifSC-SemiBold.otf')}
def text_path(text,font,size,spacing_em=0.0):
    """Return (path_d, width, ink_top, ink_bottom) with baseline at y=0, x from 0."""
    f=fonts[font]; gs=f.getGlyphSet(); cmap=f.getBestCmap(); upm=f['head'].unitsPerEm
    s=size/upm; x=0; pen=SVGPathPen(gs); bp=BoundsPen(gs)
    n=len(text)
    for i,ch in enumerate(text):
        g=cmap[ord(ch)]
        tp=TransformPen(pen,(s,0,0,-s,x,0)); gs[g].draw(tp)
        tb=TransformPen(bp,(s,0,0,-s,x,0)); gs[g].draw(tb)
        x+=gs[g].width*s
        if i<n-1: x+=spacing_em*size
    b=bp.bounds  # xmin,ymin,xmax,ymax in svg coords
    return pen.getCommands(), x, b
RED='#c4362a'; GOLD='#d4a853'; BROWN='#785834'
def mark(tx,ty,sc):
    return f'''<g transform="translate({tx:.2f} {ty:.2f}) scale({sc})">
    <path d="M -55 12 L -55 -18 Q -55 -36 -36 -42 L 0 -54 L 36 -42 Q 55 -36 55 -18 L 55 12" fill="none" stroke="{RED}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="-62" y1="-6" x2="62" y2="-6" stroke="{RED}" stroke-width="3.2"/>
    <line x1="-42" y1="-6" x2="-42" y2="30" stroke="{RED}" stroke-width="3.8"/>
    <line x1="42" y1="-6" x2="42" y2="30" stroke="{RED}" stroke-width="3.8"/>
    <circle cx="0" cy="-54" r="6" fill="{GOLD}"/>
    <path d="M -15 10 Q 0 3 15 10 M -15 10 L -15 22 Q 0 15 15 22 L 15 10" fill="none" stroke="{GOLD}" stroke-width="2" stroke-linecap="round"/>
  </g>'''
# mark ink box (unscaled): x -62..62, y -60..30  (width 124, height 90)
zh_d,zh_w,zh_b=text_path('吉祥書院','bold',64,0.18)
en_size=20
en_d,en_w,en_b=text_path('KISSHO SCHOOL','semi',en_size,0.5)

# ---------- horizontal ----------
ms=1.0; mark_w=124*ms; gap=34
text_w=max(zh_w,en_w); tx0=mark_w+gap
zh_x=tx0+(text_w-zh_w)/2; en_x=tx0+(text_w-en_w)/2
zh_base=64*0.88; en_base=zh_base+18+en_size*0.95
H=en_base+8; W=tx0+text_w
mark_cy=H/2
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -10 {W+16:.0f} {H+20:.0f}" role="img" aria-label="吉祥書院 KISSHO SCHOOL">
  <title>吉祥書院 KISSHO SCHOOL</title>
  {mark(62*ms, mark_cy+15*ms, ms)}
  <path transform="translate({zh_x:.2f} {zh_base:.2f})" fill="{RED}" d="{zh_d}"/>
  <path transform="translate({en_x:.2f} {en_base:.2f})" fill="{BROWN}" d="{en_d}"/>
</svg>
'''
open(OUT+'/kissho-school-logo-horizontal.svg','w').write(svg)
open(OUT+'/kissho-school-logo-horizontal-dark.svg','w').write(svg.replace(f'fill="{RED}" d=','fill="#ffffff" d=').replace(f'fill="{BROWN}"','fill="#e5c796"'))

# ---------- square ----------
S=400
ms=1.25
mark_top_y=70; mcy=mark_top_y+60*ms   # mark center y so top ink at mark_top_y
zh_size=64
zh_x=(S-zh_w)/2; zh_base=mcy+30*ms+30+zh_size*0.88
div_y=zh_base+26
en_x=(S-en_w)/2; en_base=div_y+20+en_size*0.95
sq=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}" width="800" height="800" role="img" aria-label="吉祥書院 KISSHO SCHOOL">
  <title>吉祥書院 KISSHO SCHOOL</title>
  <rect width="{S}" height="{S}" fill="#faf8f5"/>
  {mark(S/2, mcy, ms)}
  <path transform="translate({zh_x:.2f} {zh_base:.2f})" fill="{RED}" d="{zh_d}"/>
  <line x1="{S/2-95}" y1="{div_y:.1f}" x2="{S/2-35}" y2="{div_y:.1f}" stroke="{GOLD}" stroke-width="1.2"/>
  <circle cx="{S/2}" cy="{div_y:.1f}" r="3" fill="{GOLD}"/>
  <line x1="{S/2+35}" y1="{div_y:.1f}" x2="{S/2+95}" y2="{div_y:.1f}" stroke="{GOLD}" stroke-width="1.2"/>
  <path transform="translate({en_x:.2f} {en_base:.2f})" fill="{BROWN}" d="{en_d}"/>
</svg>
'''
open(OUT+'/kissho-school-logo-square.svg','w').write(sq)
print('zh_w',round(zh_w),'en_w',round(en_w),'H',round(H),'square bottom',round(en_base))
