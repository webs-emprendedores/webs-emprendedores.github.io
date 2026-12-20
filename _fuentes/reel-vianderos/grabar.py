import base64, json, os, sys, time, subprocess
from playwright.sync_api import sync_playwright
BASE='http://localhost:8765/prueba-viandas/'
def grabar(nombre, preparar, accion):
    d=f'rec/{nombre}'; os.makedirs(d,exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d,f))
    with sync_playwright() as p:
        b=p.chromium.launch(); ctx=b.new_context(viewport={'width':432,'height':768},device_scale_factor=2.5,has_touch=False)
        pg=ctx.new_page(); preparar(pg)
        cdp=ctx.new_cdp_session(pg); frames=[]
        def on(ev):
            frames.append((ev['metadata']['timestamp'],ev['data'])); cdp.send('Page.screencastFrameAck',{'sessionId':ev['sessionId']})
        cdp.on('Page.screencastFrame',on)
        cdp.send('Page.startScreencast',{'format':'jpeg','quality':88,'maxWidth':1080,'maxHeight':1920,'everyNthFrame':1})
        accion(pg); pg.wait_for_timeout(300)
        cdp.send('Page.stopScreencast'); b.close()
    lst=[]
    for i,(t,data) in enumerate(frames):
        fn=f'{d}/f{i:05d}.jpg'; open(fn,'wb').write(base64.b64decode(data)); lst.append((fn,t))
    with open(f'{d}/lista.txt','w') as f:
        for i,(fn,t) in enumerate(lst):
            dur=(lst[i+1][1]-t) if i+1<len(lst) else 0.1
            f.write(f"file '{os.path.basename(fn)}'\nduration {max(dur,0.01):.4f}\n")
        f.write(f"file '{os.path.basename(lst[-1][0])}'\n")
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{d}/lista.txt','-vf','scale=1080:1920,fps=30,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','18',f'rec/{nombre}.mp4'],check=True)
    print(nombre,len(lst),'frames',round(lst[-1][1]-lst[0][1],2),'s')

def prep_app(pg):
    pg.goto(BASE); pg.wait_for_timeout(700)
    pg.fill('#inNombre','Dardo'); pg.fill('#inClave','0000'); pg.click('button:has-text("Entrar")'); pg.wait_for_timeout(900)
def acc_app(pg):
    pg.wait_for_timeout(500)
    pg.click('[role=button] >> nth=0'); pg.wait_for_timeout(1400)
    pg.click('[aria-label="Sumar Postre"]'); pg.wait_for_timeout(1100)
    pg.click('text=Pasar al martes'); pg.wait_for_timeout(2700)
    pg.click('[role=button] >> nth=1'); pg.wait_for_timeout(1300)
    pg.click('[aria-label="Sumar Jugo natural"]'); pg.wait_for_timeout(1000)
    pg.click('text=Ver mi pedido'); pg.wait_for_timeout(900)
    pg.click('text=Confirmar pedido'); pg.wait_for_timeout(1500)

def prep_panel(pg):
    pg.goto(BASE+'panel/'); pg.wait_for_timeout(600)
    pg.evaluate("localStorage.removeItem('vc-app-pedidos')")
def acc_cocina(pg):
    pg.click('text=Ver la demo con pedidos'); pg.wait_for_timeout(3300)
    pg.wait_for_timeout(800)
    for k in [0,0,1,1,1]:
        el=pg.locator('.step .p').nth(k)
        if el.is_enabled(): el.click(); pg.wait_for_timeout(450)
    pg.wait_for_timeout(500)
def prep_plus(pg):
    prep_panel(pg); pg.click('text=Ver la demo con pedidos'); pg.wait_for_timeout(500); pg.evaluate("D.plus=true;D.demoHecha=true;guardar();render()"); pg.wait_for_timeout(300)
def acc_compras(pg):
    pg.click('.tab >> nth=3'); pg.wait_for_timeout(1600)
    pg.mouse.wheel(0,500); pg.wait_for_timeout(1200)
    pg.click('.tab >> nth=4'); pg.wait_for_timeout(1800)
def acc_reparto(pg):
    pg.click('.tab >> nth=1'); pg.wait_for_timeout(500); pg.click('.seg button >> nth=1'); pg.wait_for_timeout(700)
    pg.click('.armar'); pg.wait_for_timeout(900)
    pg.mouse.wheel(0,330); pg.wait_for_timeout(500)
    pg.click('text=Ordenar por cercanía'); pg.wait_for_timeout(1800)
if __name__=='__main__':
    q=sys.argv[1:] or ['app','cocina','compras','reparto']
    if 'app' in q: grabar('app',prep_app,acc_app)
    if 'cocina' in q: grabar('cocina',prep_panel,acc_cocina)
    if 'compras' in q: grabar('compras',prep_plus,acc_compras)
    if 'reparto' in q: grabar('reparto',prep_plus,acc_reparto)
