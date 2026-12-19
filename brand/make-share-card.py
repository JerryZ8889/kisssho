# 生成三种语言的分享卡片（1200×630，链接预览图）。用法：python3 make-share-card.py <输出目录> <字体目录>，需要 pip install fonttools
# 字体：NotoSerifSC-Bold.otf / -SemiBold.otf，从 https://github.com/notofonts/noto-cjk/tree/main/Serif/SubsetOTF/SC 下载
# 主要内容放在正中间 630×630 范围内，微信裁正方形缩略图时也能看到标志。
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
OUT=sys.argv[1]; FD=sys.argv[2] if len(sys.argv)>2 else './fonts/'
fonts={'bold':TTFont(FD+'/NotoSerifSC-Bold.otf'),'semi':TTFont(FD+'/NotoSerifSC-SemiBold.otf')}
def text_path(text,font,size,spacing_em=0.0):
    f=fonts[font]; gs=f.getGlyphSet(); cmap=f.getBestCmap(); s=size/f['head'].unitsPerEm
    x=0; pen=SVGPathPen(gs)
    for i,ch in enumerate(text):
        g=cmap[ord(ch)]; gs[g].draw(TransformPen(pen,(s,0,0,-s,x,0))); x+=gs[g].width*s
        if i<len(text)-1: x+=spacing_em*size
    return pen.getCommands(), x
RED='#c4362a'; GOLD='#d4a853'; BROWN='#785834'; INK='#3d332c'; BG='#faf8f5'
def mark(cx,cy,sc):
    return f'''<g transform="translate({cx:.2f} {cy:.2f}) scale({sc})">
    <path d="M -55 12 L -55 -18 Q -55 -36 -36 -42 L 0 -54 L 36 -42 Q 55 -36 55 -18 L 55 12" fill="none" stroke="{RED}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="-62" y1="-6" x2="62" y2="-6" stroke="{RED}" stroke-width="3.2"/>
    <line x1="-42" y1="-6" x2="-42" y2="30" stroke="{RED}" stroke-width="3.8"/>
    <line x1="42" y1="-6" x2="42" y2="30" stroke="{RED}" stroke-width="3.8"/>
    <circle cx="0" cy="-54" r="6" fill="{GOLD}"/>
    <path d="M -15 10 Q 0 3 15 10 M -15 10 L -15 22 Q 0 15 15 22 L 15 10" fill="none" stroke="{GOLD}" stroke-width="2" stroke-linecap="round"/>
  </g>'''
TAG={'zh':('东京国际学校升学咨询与辅导',34,0.12),
     'en':('Tokyo International School Admissions & Tutoring',30,0.02),
     'ja':('東京インターナショナルスクール相談・学習サポート',30,0.04)}
W,H=1200,630; CX=W/2
zh_d,zh_w=text_path('吉祥書院','bold',88,0.18)
en_d,en_w=text_path('KISSHO SCHOOL','semi',26,0.62)
for lang,(tag,size,sp) in TAG.items():
    tg_d,tg_w=text_path(tag,'semi',size,sp)
    ms=1.15; mark_top=138; mcy=mark_top+60*ms
    zh_base=mcy+30*ms+28+88*0.88
    en_base=zh_base+26+26*0.95
    div_y=en_base+34
    tg_base=div_y+30+size*0.9
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="吉祥書院 KISSHO SCHOOL — {tag.replace('&','&amp;')}">
  <rect width="{W}" height="{H}" fill="{BG}"/>
  <rect x="26" y="26" width="{W-52}" height="{H-52}" fill="none" stroke="{GOLD}" stroke-width="1.5" opacity=".7"/>
  {mark(CX,mcy,ms)}
  <path transform="translate({CX-zh_w/2:.2f} {zh_base:.2f})" fill="{RED}" d="{zh_d}"/>
  <path transform="translate({CX-en_w/2:.2f} {en_base:.2f})" fill="{BROWN}" d="{en_d}"/>
  <line x1="{CX-110}" y1="{div_y:.1f}" x2="{CX-40}" y2="{div_y:.1f}" stroke="{GOLD}" stroke-width="1.4"/>
  <circle cx="{CX}" cy="{div_y:.1f}" r="3.5" fill="{GOLD}"/>
  <line x1="{CX+40}" y1="{div_y:.1f}" x2="{CX+110}" y2="{div_y:.1f}" stroke="{GOLD}" stroke-width="1.4"/>
  <path transform="translate({CX-tg_w/2:.2f} {tg_base:.2f})" fill="{INK}" d="{tg_d}"/>
</svg>
'''
    open(f'{OUT}/share-card-{lang}.svg','w').write(svg)
    print(lang,'tagline width',round(tg_w),'bottom',round(tg_base))
