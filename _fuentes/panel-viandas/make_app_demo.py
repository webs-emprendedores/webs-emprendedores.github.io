# App de clientes para la demo /vianderos/app/ a partir de la app publicada
import re,sys
s=open('/home/claude/site/prueba-viandas/index.html').read()
logo=open('/home/claude/logo3/despues.svg').read()
def rep(m):
    w=re.search(r'width="(\d+)"',m.group(0)).group(1); return logo.replace('width="320" height="320"',f'width="{w}" height="{w}"')
s,n=re.subn(r'<svg[^>]*class="vc-logo"[^>]*>.*?</svg>',rep,s,flags=re.S)
s=s.replace('Viandas Caseras','Viandas').replace('href="panel/"','href="../"')
s=s.replace("['dardo'].includes(w)","['demo'].includes(w)").replace("nombre: 'Dardo', dir: 'Demo'","nombre: 'Cliente demo', dir: 'Demo'")
hint='<div style="font-size:14px;font-weight:700;color:#2f6a2b;text-align:center;background:#e6f0df;border-radius:12px;padding:10px">Demo: entrá con el nombre Demo y la clave 0000</div>\n        '
s=s.replace('<button onClick="{{entrar}}"',hint+'<button onClick="{{entrar}}"',1)
s=s.replace("errorLogin: 'Para pedir, entrá o creá tu cuenta. Tu pedido queda guardado.'","errorLogin: 'Para pedir, entrá con el nombre Demo y la clave 0000. Tu pedido queda guardado.'")
s,k=re.subn(r"compartir: \(\) => \{.*?catch \(e\) \{\} \} \};","compartir: () => { location.href = '../?prueba=1'; } };",s,count=1)
chip='<div id="demoTira" style="background:#2a2118;color:#fff;font:700 13px Manrope,Arial,sans-serif;text-align:center;padding:7px 12px">Demo · los pedidos de esta app no son reales</div>'
s=re.sub(r'(<body[^>]*>)',lambda mm:mm.group(1)+chip,s,count=1)
err=[]
if n!=3: err.append(f'logos reemplazados {n}')
if k!=1: err.append('compartir no reemplazado')
for bad in ['Dardo','dardo','¿','¡','regalo','Caseras','7 días']:
    if bad in s: err.append('aparece '+bad)
if 'Demo: entrá' not in s: err.append('sin pista de demo')
if err: print('FRENADO',err); sys.exit(1)
open(sys.argv[1],'w').write(s); print('ok app')
