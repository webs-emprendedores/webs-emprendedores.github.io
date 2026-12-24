# App de clientes para la demo /vianderos/app/ : la MISMA fuente que la app real (viandas/app_v11.html), con el logo genérico y el cartel de demo
import re,sys
s=open('/home/claude/webs-emprendedores-apps/maquetas/_gen/viandas/app_v11.html').read()
logo=open('/home/claude/logo3/despues.svg').read()
def rep(m):
    w=re.search(r'width="(\d+)"',m.group(0)).group(1); return logo.replace('width="320" height="320"',f'width="{w}" height="{w}"')
s,n=re.subn(r'<svg[^>]*class="vc-logo"[^>]*>.*?</svg>',rep,s,flags=re.S)
s=s.replace('Viandas Caseras','Viandas').replace('href="panel/"','href="../"')
chip='<div id="demoTira" style="background:#2a2118;color:#fff;font:700 13px Manrope,Arial,sans-serif;text-align:center;padding:7px 12px">Demo · los pedidos de esta app no son reales</div>'
s=re.sub(r'(<body[^>]*>)',lambda mm:mm.group(1)+chip,s,count=1)
s,nt=re.subn(r'<title>.*?</title>',lambda m:'<title>Pedí tus viandas de la semana</title><meta name="description" content="Elegí tus platos y pedí desde el celular."><meta property="og:type" content="website"><meta property="og:site_name" content="Webs Emprendedores"><meta property="og:title" content="Pedí tus viandas de la semana"><meta property="og:description" content="Elegí tus platos y pedí desde el celular."><meta property="og:url" content="https://miwebsapp.netlify.app/vianderos/app/"><meta property="og:image" content="https://miwebsapp.netlify.app/vianderos/og-app.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">',s,count=1)
err=[]
if nt!=1 or 'og:image' not in s: err.append('falta la vista previa del link')
if n!=3: err.append(f'logos reemplazados {n}')
for bad in ['Dardo','dardo','¿','¡','regalo','Caseras','7 días','28/12','Como la semana pasada','no se manda el mail']:
    if bad in s: err.append('aparece '+bad)
for bien in ['vc-demo-menu','MN.lee']:
    if bien not in s: err.append('falta '+bien)
if err: print('FRENADO',err); sys.exit(1)
open(sys.argv[1],'w').write(s); print('ok app')
