import base64,io,json
from PIL import Image
h=open('/home/claude/panel/head.part').read()
css=open('/home/claude/panel/extra.css').read()
h=h.replace('</style></head>',css+'\n</style></head>',1)
js=open('/home/claude/panel/app2.js').read()
imgs={}
for k in ['p%d'%i for i in range(1,11)]+['x1','x2','x3']:
    im=Image.open('/home/claude/platos/%s.webp'%k); im.thumbnail((260,260) if k[0]=='p' else (120,120)); b=io.BytesIO(); im.save(b,'WEBP',quality=72)
    imgs[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
logo=open('/home/claude/logo/logo.svg').read().replace('width="240" height="240"','width="100%" height="100%"').replace('`','')
js=js.replace('__IMGS__',json.dumps(imgs)).replace('__LOGO__',logo)
open('/home/claude/panel/index.html','w').write(h+'\n<script>\n'+js+'\n</script></body></html>')
