import base64,io,json,re,sys
from PIL import Image
h=open('/home/claude/panel/head.part').read()
css=open('/home/claude/panel/extra.css').read()+'\n'+open('/home/claude/panel/demo.css').read()
h=h.replace('</style></head>',css+'\n</style></head>',1)
js=open('/home/claude/panel/app3.js').read()+'\n'+open('/home/claude/panel/demo.js').read()
imgs={}
for k in ['p%d'%i for i in range(1,11)]+['x1','x2','x3']:
    im=Image.open('/home/claude/platos/%s.webp'%k); im.thumbnail((260,260) if k[0]=='p' else (120,120)); b=io.BytesIO(); im.save(b,'WEBP',quality=72)
    imgs[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
for k,f in [('a1','antes_1_arroz.jpg'),('a4','antes_4_napolitana.jpg'),('a5','antes_5_tallarines.jpg')]:
    im=Image.open('/home/claude/antes/'+f).convert('RGB'); im.thumbnail((360,360)); b=io.BytesIO(); im.save(b,'JPEG',quality=78)
    imgs[k]='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
logo=open('/home/claude/logo3/despues.svg').read().replace('width="320" height="320"','width="100%" height="100%"').replace('`','')
im=Image.open('/home/claude/logo3/antes.png').convert('RGB'); im.thumbnail((360,360)); b=io.BytesIO(); im.save(b,'JPEG',quality=80)
antes='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
js=js.replace('__IMGS__',json.dumps(imgs)).replace('__LOGO__',logo).replace("const IG=","const ANTES_LOGO='"+antes+"';\nconst IG=")
js=js.replace('Viandas Caseras','Viandas').replace('ALIAS.DE.EJEMPLO','')
h=h.replace('Viandas Caseras','Viandas')
# controles
err=[]
for bad in ['¿','¡','regalo','Viandas Caseras','7 días','Prefiero transferir','A.pagoAlias()','✨ Mejorar las fotos de mis platos','foto:1900']:   # informe 22/12
    if bad in js or bad in h: err.append('aparece: '+bad)
if 'PLUS_PRECIO=8900' not in js: err.append('precio Plus distinto de 8900')
if err: print('FRENADO',err); sys.exit(1)
open(sys.argv[1],'w').write(h+'\n<script>\n'+js+'\n</script></body></html>')
print('ok',len(h)+len(js))
