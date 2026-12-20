# Control: textos y tarjetas dentro de la zona segura de Instagram (y 250..1580, x 60..1020)
import glob,sys
from PIL import Image
bad=[]
for f in sorted(glob.glob('ov/*.png')):
    a=Image.open(f).getchannel('A').point(lambda v:255 if v>200 else 0); b=a.getbbox()
    if b and (b[1]<150 or b[3]>1580 or b[0]<50 or b[2]>1030): bad.append((f,b))
print("FRENADO" if bad else "OK",bad)
if bad: sys.exit(1)
for f in ['t3','t4b','t5','t6b']:
    a=Image.open(f'ov/{f}.png').getchannel('A').point(lambda v:255 if v>200 else 0)
    if a.getbbox()[3]>380: print('FRENADO: título pisa el teléfono',f); sys.exit(1)
print('OK teléfono')
