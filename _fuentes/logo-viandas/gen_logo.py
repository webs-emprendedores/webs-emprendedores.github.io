# Logo "Viandas" (rebranding de demo): SVG con texto en trazos + animación CSS
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F='/tmp/ld-publicar/servicios/fonts/'
def texto(font,txt,size,x,y,track=0,center=True):
    f=TTFont(F+font); gs=f.getGlyphSet(); cmap=f.getBestCmap(); upm=f['head'].unitsPerEm; s=size/upm
    adv=[gs[cmap[ord(c)]].width*s+track for c in txt]; w=sum(adv)-track
    cx=x-w/2 if center else x; d=''
    for c,a in zip(txt,adv):
        p=SVGPathPen(gs); gs[cmap[ord(c)]].draw(TransformPen(p,(s,0,0,-s,cx,y))); d+=p.getCommands(); cx+=a
    return d,w
ROJO='#c8261f'; VERDE='#2f7d32'; CREMA='#fffaf2'
dV,wV=texto('fraunces-latin-600-normal.woff2','Viandas',54,160,236)
dT,wT=texto('manrope-latin-800-normal.woff2','COMIDA CASERA',15,160,262,track=0)
# ajustar track del tagline para que mida igual que la palabra
n=len('COMIDA CASERA')-1; tr=(wV-wT)/n
dT,wT=texto('manrope-latin-800-normal.woff2','COMIDA CASERA',15,160,262,track=tr)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" class="vl">
<style>
.vl .vapor path{{stroke-dasharray:46;stroke-dashoffset:46;animation:vlv 3.6s ease-in-out infinite}}
.vl .vapor path:nth-child(2){{animation-delay:.35s}} .vl .vapor path:nth-child(3){{animation-delay:.7s}}
@keyframes vlv{{0%{{stroke-dashoffset:46;opacity:0;transform:translateY(6px)}}25%{{opacity:1}}55%{{stroke-dashoffset:0;opacity:1;transform:translateY(0)}}85%{{opacity:0;transform:translateY(-8px)}}100%{{stroke-dashoffset:0;opacity:0}}}}
.vl .bandeja{{animation:vlb 3.6s ease-in-out infinite;transform-origin:160px 150px}}
@keyframes vlb{{0%,100%{{transform:translateY(0)}}50%{{transform:translateY(-2px)}}}}
.vl .tenedor{{transform-origin:85px 170px;animation:vlt 3.6s ease-in-out infinite}} .vl .cuchillo{{transform-origin:234px 170px;animation:vlc 3.6s ease-in-out infinite}}
@keyframes vlt{{0%,100%{{transform:rotate(0)}}50%{{transform:rotate(-4deg)}}}} @keyframes vlc{{0%,100%{{transform:rotate(0)}}50%{{transform:rotate(4deg)}}}}
@media (prefers-reduced-motion:reduce){{.vl *{{animation:none!important}} .vl .vapor path{{stroke-dashoffset:0;opacity:1}}}}
</style>
<circle cx="160" cy="160" r="156" fill="{CREMA}"/>
<circle cx="160" cy="160" r="148" fill="none" stroke="{VERDE}" stroke-width="3"/>
<g transform="translate(0 8)"><g class="vapor" fill="none" stroke="{VERDE}" stroke-width="4.5" stroke-linecap="round">
<path d="M140,118 c-8,-10 8,-16 0,-28 c-4,-6 -2,-10 2,-14"/>
<path d="M160,114 c-8,-10 8,-16 0,-28 c-4,-6 -2,-10 2,-14"/>
<path d="M180,118 c-8,-10 8,-16 0,-28 c-4,-6 -2,-10 2,-14"/>
</g></g>
<g class="bandeja" transform="translate(0 8)">
<rect x="104" y="128" width="112" height="9" rx="4.5" fill="{ROJO}"/>
<path d="M110,140 h100 l-6,26 a9,9 0 0 1 -8.8,7 h-70.4 a9,9 0 0 1 -8.8,-7z" fill="{ROJO}"/>
<path d="M124,152 h72" stroke="{CREMA}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
<path d="M196,129 c2,-14 14,-20 26,-18 c-2,13 -12,20 -26,18z" fill="{VERDE}"/><path d="M198,128 c6,-6 12,-10 20,-14" stroke="{CREMA}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
</g>
<g transform="translate(0 8)"><g class="tenedor" fill="none" stroke="{VERDE}" stroke-width="4.5" stroke-linecap="round">
<path d="M78,124 v16 M85,124 v16 M92,124 v16 M78,140 q7,10 14,0 M85,145 v28"/>
</g>
<g class="cuchillo" fill="{VERDE}">
<path d="M231,124 c9,5 11,20 5,29 h-5z"/><rect x="231" y="151" width="5.5" height="23" rx="2.75"/>
</g></g>
<path d="{dV}" fill="{ROJO}"/>
<path d="{dT}" fill="{VERDE}"/>
</svg>'''
open('despues.svg','w').write(svg)
print(round(wV),round(wT))
