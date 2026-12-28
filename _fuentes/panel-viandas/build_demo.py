import base64,io,json,re,sys
from PIL import Image
h=open('/home/claude/panel/head.part').read()
css=open('/home/claude/panel/extra.css').read()+'\n'+open('/home/claude/panel/demo.css').read()+'\n'+''.join(l for i,l in enumerate(open('/home/claude/panel/vc.css').read().splitlines(True),1) if i in (3,9,10,20,31,32,33,34,35,36,37,40,41))
h=h.replace('</style></head>',css+'\n</style></head>',1)
js=open('/home/claude/panel/app3.js').read()+'\n'+open('/home/claude/panel/demo.js').read()+'\n'+open('/home/claude/panel/demo_tuto.js').read()   # tutorial de primera vez (22/12)
imgs={}
for k in ['p%d'%i for i in range(1,11)]+['x1','x2','x3']:
    im=Image.open('/home/claude/platos/%s.webp'%k); im.thumbnail((260,260) if k[0]=='p' else (120,120)); b=io.BytesIO(); im.save(b,'WEBP',quality=72)
    imgs[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
for k,f in [('a1','antes_1_arroz.jpg'),('a4','antes_4_napolitana.jpg'),('a5','antes_5_tallarines.jpg')]:
    im=Image.open('/home/claude/antes/'+f).convert('RGB'); im.thumbnail((360,360)); b=io.BytesIO(); im.save(b,'JPEG',quality=78)
    imgs[k]='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
for k in ['m_antes','m_app','m_redes']:   # muestra de fotos antes / app / redes (22/12)
    imgs[k]='data:image/webp;base64,'+base64.b64encode(open('/home/claude/webs-emprendedores-apps/maquetas/_gen/viandas/img/'+k+'.webp','rb').read()).decode()
logo=open('/home/claude/logo3/despues.svg').read().replace('width="320" height="320"','width="100%" height="100%"').replace('`','')
im=Image.open('/home/claude/logo3/antes.png').convert('RGB'); im.thumbnail((360,360)); b=io.BytesIO(); im.save(b,'JPEG',quality=80)
antes='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
js=js.replace('__IMGS__',json.dumps(imgs)).replace('__LOGO__',logo).replace("const IG=","const ANTES_LOGO='"+antes+"';\nconst IG=")
API=re.search(r"https://script\.google\.com/macros/s/[\w-]+/exec",open('/home/claude/webs-emprendedores.github.io/bibidulces/index.html',encoding='utf-8').read()).group(0)
js=js.replace('__API__',API)
js=js.replace('Viandas Caseras','Viandas').replace('ALIAS.DE.EJEMPLO','')
h=h.replace('Viandas Caseras','Viandas')
# vista previa del link (23/12): titulo, bajada e imagen (gen_og.py)
h,nt=re.subn(r'<title>.*?</title>',lambda m:'<title>La app para vender viandas</title><meta name="description" content="Tus clientes piden solos y vos sabés qué cocinar. Probala 14 días sin cargo."><meta property="og:type" content="website"><meta property="og:site_name" content="Webs Emprendedores"><meta property="og:title" content="La app para vender viandas"><meta property="og:description" content="Tus clientes piden solos y vos sabés qué cocinar. Probala 14 días sin cargo."><meta property="og:url" content="https://miwebsapp.netlify.app/vianderos/"><meta property="og:image" content="https://miwebsapp.netlify.app/vianderos/og-panel.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">',h,count=1)
# controles
err=[]
if nt!=1 or 'og:image' not in h: err.append('falta la vista previa del link')
for bad in ['¿','¡','regalo','Viandas Caseras','7 días','Prefiero transferir','A.pagoAlias()','✨ Mejorar las fotos de mis platos','foto:1900']:   # informe 22/12
    if bad in js or bad in h: err.append('aparece: '+bad)
if 'Empezar tutorial' not in js or '.vcT-hueco' not in h: err.append('falta el tutorial de primera vez')
if '"m_redes"' not in js: err.append('falta la muestra de fotos')
if 'ppCopiar' in js or '__API__' in js or "rubro:'vianda'" not in js: err.append('el alta de la demo no crea la app en el momento (27/12)')
if 'PLUS_PRECIO=8900' not in js: err.append('precio Plus distinto de 8900')
if err: print('FRENADO',err); sys.exit(1)
open(sys.argv[1],'w').write(h+'\n<script>\n'+js+'\n</script></body></html>')
print('ok',len(h)+len(js))
