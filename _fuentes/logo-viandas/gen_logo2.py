# Rebranding "Viandas": la vianda es el logo. Tapa verde, cuerpo rojo, nombre en crema, hoja como punto de la i.
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
FD='node_modules/@fontsource/'
def texto(font,txt,size,x,y,track=0):
    f=TTFont(FD+font); gs=f.getGlyphSet(); cmap=f.getBestCmap(); s=size/f['head'].unitsPerEm
    names=[cmap[ord(c)] for c in txt]; adv=[gs[n].width*s+track for n in names]; w=sum(adv)-track
    cx=x-w/2; d=''; pos=[]
    for n,a in zip(names,adv):
        p=SVGPathPen(gs); gs[n].draw(TransformPen(p,(s,0,0,-s,cx,y))); d+=p.getCommands()
        bp=BoundsPen(gs); gs[n].draw(bp); b=bp.bounds; pos.append((cx+(b[0]+b[2])/2*s if b else cx, y-(b[3]*s if b else 0)))
        cx+=a
    return d,w,pos
ROJO='#c62a21'; ROJO2='#a81f18'; VERDE='#2e7d32'; CREMA='#fff8ec'
d,w,pos=texto('fredoka/files/fredoka-latin-600-normal.woff2','v\u0131andas',58,160,214,track=-0.5)
ix,itop=pos[1]
dt,wt,_=texto('fredoka/files/fredoka-latin-600-normal.woff2','COMIDA CASERA',12.5,160,250,track=2.2)
hoja=f'<path d="M{ix-1:.1f},{itop-7:.1f} c-1,-9 5,-15 13,-16 c1,9 -5,15 -13,16z" fill="{CREMA}"/>'
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" class="vl" role="img" aria-label="Viandas">
<style>
.vl .tapa{{transform-box:fill-box;transform-origin:0% 100%;animation:vlTapa 4.2s cubic-bezier(.5,0,.3,1) infinite}}
@keyframes vlTapa{{0%,12%{{transform:none}}24%{{transform:translateY(-26px) rotate(-6deg)}}52%{{transform:translateY(-26px) rotate(-6deg)}}66%,100%{{transform:none}}}}
.vl .vapor path{{stroke-dasharray:40;stroke-dashoffset:40;opacity:0;animation:vlVap 4.2s ease-out infinite}}
.vl .vapor path:nth-child(2){{animation-delay:.18s}}.vl .vapor path:nth-child(3){{animation-delay:.36s}}
@keyframes vlVap{{0%,22%{{stroke-dashoffset:40;opacity:0;transform:translateY(8px)}}32%{{opacity:1}}50%{{stroke-dashoffset:0;opacity:1;transform:translateY(0)}}70%,100%{{stroke-dashoffset:0;opacity:0;transform:translateY(-10px)}}}}
@media (prefers-reduced-motion:reduce){{.vl *{{animation:none!important}}.vl .vapor path{{stroke-dashoffset:0;opacity:1}}}}
</style>
<circle cx="160" cy="160" r="158" fill="{CREMA}"/>
<path d="M58,140 h204 l-9,92 q-2,20 -22,20 h-142 q-20,0 -22,-20 z" fill="{ROJO}"/>
<path d="M58,140 h204 l-1.2,12 h-201.6z" fill="{ROJO2}"/>
<path d="{d}" fill="{CREMA}"/>{hoja}
<path d="{dt}" fill="{CREMA}" opacity=".9"/>
<g class="vapor" fill="none" stroke="{VERDE}" stroke-width="5" stroke-linecap="round">
<path d="M196,132 c-7,-9 7,-14 0,-24 c-3,-5 -1,-9 2,-12"/>
<path d="M222,132 c-7,-9 7,-14 0,-24 c-3,-5 -1,-9 2,-12"/>
<path d="M248,132 c-7,-9 7,-14 0,-24 c-3,-5 -1,-9 2,-12"/>
</g>
<g class="tapa"><rect x="50" y="112" width="220" height="24" rx="12" fill="{VERDE}"/><rect x="140" y="101" width="40" height="15" rx="7.5" fill="{VERDE}"/></g>
</svg>'''
open('despues.svg','w').write(svg)
print(round(w),round(wt))
