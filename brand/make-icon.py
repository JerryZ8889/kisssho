# 生成网站图标：门楼图形（不带字），线条比标志加粗，16 像素也看得清。
# 用法：python3 brand/make-icon.py  → 写出 brand/icon.svg（透明底）和 brand/icon-apple.svg（米色底，给苹果主屏幕用）
# 再按 README 的步骤导出 PNG、打包 favicon.ico。
import struct, sys, os
RED='#c4362a'; GOLD='#d4a853'; BG='#faf8f5'
def mark():
    return f'''<g>
    <path d="M -55 12 L -55 -18 Q -55 -36 -36 -42 L 0 -54 L 36 -42 Q 55 -36 55 -18 L 55 12" fill="none" stroke="{RED}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="-64" y1="-6" x2="64" y2="-6" stroke="{RED}" stroke-width="8" stroke-linecap="round"/>
    <line x1="-38" y1="-6" x2="-38" y2="32" stroke="{RED}" stroke-width="9"/>
    <line x1="38" y1="-6" x2="38" y2="32" stroke="{RED}" stroke-width="9"/>
    <circle cx="0" cy="-56" r="10" fill="{GOLD}"/>
    <path d="M -14 9 Q 0 2 14 9 M -14 9 L -14 21 Q 0 14 14 21 L 14 9" fill="none" stroke="{GOLD}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>'''
D=os.path.dirname(os.path.abspath(__file__))
# 图形墨迹大约 x -69..69，y -66..36，中心 y≈-15
open(D+'/icon.svg','w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-74 -89 148 148">
  {mark()}
</svg>
''')
open(D+'/icon-apple.svg','w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -115 200 200">
  <rect x="-100" y="-115" width="200" height="200" fill="{BG}"/>
  {mark()}
</svg>
''')
# 16 像素专用简化版：去掉书本，柱子往里收，线条更粗（不然柱子和拱顶糊成一团）
open(D+'/icon-16.svg','w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-74 -89 148 148">
  <path d="M -56 14 L -56 -16 Q -56 -36 -36 -42 L 0 -54 L 36 -42 Q 56 -36 56 -16 L 56 14" fill="none" stroke="{RED}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="-66" y1="-4" x2="66" y2="-4" stroke="{RED}" stroke-width="12" stroke-linecap="round"/>
  <line x1="-22" y1="-4" x2="-22" y2="38" stroke="{RED}" stroke-width="13"/>
  <line x1="22" y1="-4" x2="22" y2="38" stroke="{RED}" stroke-width="13"/>
  <circle cx="0" cy="-58" r="14" fill="{GOLD}"/>
</svg>
''')
if len(sys.argv)>2 and sys.argv[1]=='ico':
    # python3 make-icon.py ico <输出.ico> <16.png> <32.png> <48.png> ...：ICO 里直接装 PNG（所有现代浏览器都认）
    out=sys.argv[2]; pngs=[open(p,'rb').read() for p in sys.argv[3:]]
    sizes=[struct.unpack('>II',b[16:24]) for b in pngs]
    head=struct.pack('<HHH',0,1,len(pngs)); off=6+16*len(pngs); dirs=b''
    for (w,h),b in zip(sizes,pngs):
        dirs+=struct.pack('<BBBBHHII',w%256,h%256,0,0,1,32,len(b),off); off+=len(b)
    open(out,'wb').write(head+dirs+b''.join(pngs))
