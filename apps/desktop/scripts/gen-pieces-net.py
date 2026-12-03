# Generates apps/desktop/src/pieces-net.css (GambitLab "Net" pieces) and a preview page.
#   python3 apps/desktop/scripts/gen-pieces-net.py apps/desktop/src/pieces-net.css /tmp/pieces.html
import urllib.parse,sys
BASE='<path d="M11 32h23a3 3 0 0 1 3 3v2.4a1.6 1.6 0 0 1-1.6 1.6H9.6A1.6 1.6 0 0 1 8 37.4V35a3 3 0 0 1 3-3z"/>'
P={
'pawn':'<path d="M22.5 8.5a6.3 6.3 0 0 1 3.7 11.4h1.6a1.4 1.4 0 0 1 0 2.8h-1.6c.5 4 2 7 4.3 9.3H14.5c2.3-2.3 3.8-5.3 4.3-9.3h-1.6a1.4 1.4 0 0 1 0-2.8h1.6A6.3 6.3 0 0 1 22.5 8.5z"/>',
'rook':'<path d="M11 7.5h4.6v3.6h4V7.5h5.8v3.6h4V7.5H34v8.2l-3.6 3.3 1.4 13H13.2l1.4-13L11 15.700z"/>',
'bishop':'<path d="M22.500 5.200a2.600 2.600 0 0 1 1.700 4.600c4.300 2.700 7.100 6.700 7.100 10.600 0 2.800-1.300 5-3.300 6.300l1.800 5.300H15.200l1.800-5.300c-2-1.300-3.300-3.500-3.300-6.300 0-3.900 2.800-7.900 7.100-10.600a2.600 2.600 0 0 1 1.700-4.600z"/>',
'queen':'<path d="M9.200 12.200a2.500 2.500 0 1 1 2.300.2l4.200 8.100 2-10.200a2.500 2.500 0 1 1 2.200-.1l2.600 9.600 2.600-9.600a2.500 2.500 0 1 1 2.200.1l2 10.200 4.200-8.100a2.500 2.500 0 1 1 2.300.2L31.800 32H13.200z"/>',
'king':'<path d="M21 3.500h3v2.700h2.700v3H24v2.500c5.500-3.200 12-.8 12 5.300 0 5.200-4.200 8-4.900 15H13.900C13.200 25 9 22.200 9 17c0-6.100 6.500-8.500 12-5.300V9.200h-2.700v-3H21z"/>',
'knight':'<path d="M16.300 5l4.300 3.200c8.800.8 13.400 8.200 13.400 18.300V32H13c.3-4.800 3.700-7 5.600-9.300.8-1 .9-2 .7-3.100-1.700 1.500-3.700 1.800-5.500 2.600-1 .5-1.500 1.700-2.600 1.900-1.900.3-3.600-1.700-3.300-3.700.5-3.300 3.900-5.600 5.200-9.600.4-1.300.4-2.600 1.200-3.700z"/>',
}
DET={'bishop':'<path d="M22.5 14.500v8M18.800 18.300h7.400" fill="none" stroke="{d}" stroke-width="2" stroke-linecap="round"/>','rook':'<path d="M15.200 20h14.600" fill="none" stroke="{d}" stroke-width="1.800"/>','queen':'<path d="M13.900 28h17.200" fill="none" stroke="{d}" stroke-width="1.800"/>','king':'<path d="M14.500 27.500h16M22.500 15v7" fill="none" stroke="{d}" stroke-width="1.800" stroke-linecap="round"/>','knight':'<circle cx="17.600" cy="13.300" r="1.500" fill="{d}"/>','pawn':''}
C={'white':('#fffaf0','#1f1b16','#1f1b16'),'black':('#3b3834','#0d0c0b','#d8d2c6')}
def svg(role,color):
    f,s,d=C[color]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1.5 -2.5 48 48"><g fill="{f}" stroke="{s}" stroke-width="1.5" stroke-linejoin="round">{BASE}{P[role]}</g>{DET[role].format(d=d)}</svg>'
if __name__=='__main__':
    css='/* GambitLab "Net" pieces: clear shapes with room for the coordinates (GPL-3.0-or-later) */\n'
    for c in C:
        for r in P: css+=f'.pieces-net .cg-wrap piece.{r}.{c},\n.pieces-net.cg-wrap piece.{r}.{c} {{\n  background-image: url("data:image/svg+xml,{urllib.parse.quote(svg(r,c),safe="/=: ")}");\n}}\n'.replace('%22',"%27")
    open(sys.argv[1],'w').write(css)
    html='<body style="margin:0;background:#222;display:grid;grid-template-columns:repeat(6,120px)">'
    for k,c in enumerate(C):
        for r_i,r in enumerate(P): html+=f'<div style="width:120px;height:120px;background:{["#ebefd8","#4c8465"][(r_i+k)%2]};padding:6px;box-sizing:border-box">{svg(r,c)}</div>'
    for k,c in enumerate(C):
        for r_i,r in enumerate(P): html+=f'<div style="width:46px;height:46px;background:{["#ebefd8","#4c8465"][(r_i+k+1)%2]};padding:2px;box-sizing:border-box">{svg(r,c)}</div>'
    open(sys.argv[2],'w').write(html)
