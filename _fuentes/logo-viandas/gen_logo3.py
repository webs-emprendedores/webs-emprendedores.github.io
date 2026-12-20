# Rebranding "Viandas" v3 — la vianda es el logo. Con controles automáticos (frena si algo está mal).
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
FD='node_modules/@fontsource/'
ROJO='#c62a21'; ROJO2='#a81f18'; VERDE='#2e7d32'; CREMA='#fff8ec'
# Cuerpo del táper: arriba x 58..262 en y=140, abajo x 67..253 en y=232 (lados rectos), base redondeada hasta y=252
TOP,BOT=140,232; XL0,XR0,XL1,XR1=58,262,67,253
def borde(y):  # x izq y der del cuerpo a la altura y
    t=(y-TOP)/(BOT-TOP); return XL0+(XL1-XL0)*t, XR0+(XR1-XR0)*t
def glifos(font,txt,size,x,y,track=0):
    f=TTFont(FD+font); gs=f.getGlyphSet(); cmap=f.getBestCmap(); s=size/f['head'].unitsPerEm
    names=[cmap[ord(c)] for c in txt]; adv=[gs[n].width*s+track for n in names]; w=sum(adv)-track
    cx=x-w/2; d=''; cajas=[]
    for n,a in zip(names,adv):
        p=SVGPathPen(gs); gs[n].draw(TransformPen(p,(s,0,0,-s,cx,y))); d+=p.getCommands()
        bp=BoundsPen(gs); gs[n].draw(bp); b=bp.bounds
        cajas.append((cx+b[0]*s,y-b[3]*s,cx+b[2]*s,y-b[1]*s) if b else None); cx+=a
    return d,cajas
MARGEN=16
F='fredoka/files/fredoka-latin-600-normal.woff2'
# tamaño máximo de "viandas" que entra con margen dentro del cuerpo
for size in range(60,30,-1):
    d,c=glifos(F,'v\u0131andas',size,160,212)
    x0=min(b[0] for b in c); x1=max(b[2] for b in c); y0=min(b[1] for b in c); y1=max(b[3] for b in c)
    ok=all(borde(y)[0]+MARGEN<=x0 and x1<=borde(y)[1]-MARGEN for y in (y0,y1))
    if ok: break
iz=c[1]; icx=(iz[0]+iz[2])/2; iw=iz[2]-iz[0]
# hoja: vertical y simétrica, centrada sobre el palito de la i, con aire arriba de la x-height
gap=size*0.10; hh=size*0.26; hw=iw*1.15
hy1=iz[1]-gap; hy0=hy1-hh
hoja=(f'<path d="M{icx:.2f},{hy1:.2f} C{icx-hw:.2f},{hy1-hh*0.35:.2f} {icx-hw*0.55:.2f},{hy0+hh*0.15:.2f} {icx:.2f},{hy0:.2f} '
      f'C{icx+hw*0.55:.2f},{hy0+hh*0.15:.2f} {icx+hw:.2f},{hy1-hh*0.35:.2f} {icx:.2f},{hy1:.2f}z" fill="{CREMA}"/>')
dt,ct=glifos(F,'COMIDA CASERA',15,160,243,track=1.2)
# --- CONTROLES ---
err=[]
for b in c+ct:
    if not b: continue
    for y in (b[1],b[3]):
        l,r=borde(min(y,BOT))
        if b[0]<l+10 or b[2]>r-10: err.append(f'texto toca el borde del táper en y={y:.0f}')
if hy0<TOP+14: err.append('la hoja se sale por arriba del cuerpo')
if abs(((icx-hw)+(icx+hw))/2-icx)>0.01: err.append('hoja no centrada en la i')
if any(b and b is not iz and not(b[2]<icx-hw-1 or b[0]>icx+hw+1) and b[1]<hy1 for b in c): err.append('la hoja pisa otra letra')
if max(b[3] for b in ct if b)>248: err.append('COMIDA CASERA se sale por abajo')
capT=(ct[0][3]-ct[0][1])*96/320
if capT<3.2: err.append(f'COMIDA CASERA ilegible a 96 px ({capT:.1f} px)')
ESC=1.06
LIFT,TILT=14,4
import math
for (px,py) in [(50,112),(270,112),(50,136),(270,136),(XL1+21,252),(XR1-21,252),(140,101),(180,101)]:
    X=160+(px-160)*ESC; Y=160+(py-176)*ESC
    if math.hypot(X-160,Y-160)>150: err.append(f'el dibujo se sale del círculo en ({px},{py})')
# tapa abierta: las 4 esquinas tienen que quedar dentro del círculo
for (px,py) in [(50,112),(270,112),(50,136),(270,136),(140,101),(180,101)]:
    a=math.radians(-TILT); rx,ry=px-160,py-124
    qx=160+rx*math.cos(a)-ry*math.sin(a); qy=124+rx*math.sin(a)+ry*math.cos(a)-LIFT
    X=160+(qx-160)*ESC; Y=160+(qy-176)*ESC
    if math.hypot(X-160,Y-160)>152: err.append(f'la tapa abierta se sale del círculo ({px},{py})')
if err: print('FRENADO:', *err, sep='\n- '); sys.exit(1)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" class="vl" role="img" aria-label="Viandas">
<style>
.vl .tapa{{transform-box:fill-box;transform-origin:50% 50%;animation:vlTapa 4.2s cubic-bezier(.5,0,.3,1) infinite}}
@keyframes vlTapa{{0%,12%{{transform:none}}24%{{transform:translateY(-{LIFT}px) rotate(-{TILT}deg)}}52%{{transform:translateY(-{LIFT}px) rotate(-{TILT}deg)}}66%,100%{{transform:none}}}}
.vl .vapor path{{stroke-dasharray:40;stroke-dashoffset:40;opacity:0;animation:vlVap 4.2s ease-out infinite}}
.vl .vapor path:nth-child(2){{animation-delay:.18s}}.vl .vapor path:nth-child(3){{animation-delay:.36s}}
@keyframes vlVap{{0%,22%{{stroke-dashoffset:40;opacity:0;transform:translateY(8px)}}32%{{opacity:1}}50%{{stroke-dashoffset:0;opacity:1;transform:translateY(0)}}70%,100%{{stroke-dashoffset:0;opacity:0;transform:translateY(-10px)}}}}
@media (prefers-reduced-motion:reduce){{.vl *{{animation:none!important}}}}
</style>
<circle cx="160" cy="160" r="158" fill="{CREMA}"/>
<g transform="translate(160 160) scale({ESC}) translate(-160 -176)">
<path d="M{XL0},{TOP} H{XR0} L{XR1},{BOT} Q{XR1-1},252 {XR1-21},252 H{XL1+21} Q{XL1+1},252 {XL1},{BOT} Z" fill="{ROJO}"/>
<path d="M{XL0},{TOP} H{XR0} L{XR0-1.2:.1f},152 H{XL0+1.2:.1f} Z" fill="{ROJO2}"/>
<path d="{d}" fill="{CREMA}"/>{hoja}
<path d="{dt}" fill="{CREMA}" opacity=".92"/>
<g class="vapor" fill="none" stroke="{VERDE}" stroke-width="5" stroke-linecap="round">
<path d="M196,132 c-7,-9 7,-14 0,-24 c-3,-5 -1,-9 2,-12"/><path d="M222,132 c-7,-9 7,-14 0,-24 c-3,-5 -1,-9 2,-12"/><path d="M248,132 c-7,-9 7,-14 0,-24 c-3,-5 -1,-9 2,-12"/>
</g>
<g class="tapa"><rect x="50" y="112" width="220" height="24" rx="12" fill="{VERDE}"/><rect x="140" y="101" width="40" height="15" rx="7.5" fill="{VERDE}"/></g>
</g>
</svg>'''
open('despues.svg','w').write(svg)
print('OK tamaño',size,'ancho',round(x1-x0),'margen izq',round(x0-borde(y1)[0]),'der',round(borde(y1)[1]-x1))
