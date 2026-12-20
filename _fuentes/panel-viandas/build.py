import base64,io,json
from PIL import Image
s=open('/home/claude/panel/src.html').read()
imgs={}
for k in ['p%d'%i for i in range(1,11)]+['x1','x2','x3']:
    im=Image.open('/home/claude/platos/%s.webp'%k); im.thumbnail((260,260) if k[0]=='p' else (120,120)); b=io.BytesIO(); im.save(b,'WEBP',quality=72)
    imgs[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
logo=open('/home/claude/logo/logo.svg').read().replace('width="240" height="240"','width="100%" height="100%"').replace('`','')
s=s.replace('__IMGS__',json.dumps(imgs)).replace('__LOGO__',logo)
open('/home/claude/panel/index.html','w').write(s)
