from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':393,'height':760},device_scale_factor=2); pg=ctx.new_page()
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/prueba-viandas/'); pg.wait_for_timeout(800)
    pg.fill('#inNombre','Dardo'); pg.fill('#inClave','0000'); pg.click('button:has-text("Entrar")'); pg.wait_for_timeout(700)
    pg.click('[role=button] >> nth=0'); pg.wait_for_timeout(1300)
    pg.click('[aria-label="Sumar Postre"]'); pg.wait_for_timeout(900)
    pg.click('text=Pasar al martes'); pg.wait_for_timeout(2900)
    pg.click('[role=button] >> nth=1'); pg.wait_for_timeout(1300)
    pg.click('text=Ver mi pedido'); pg.wait_for_timeout(800)
    pg.click('text=Confirmar pedido'); pg.wait_for_timeout(900); pg.screenshot(path='i1.png')
    pg2=ctx.new_page(); pg2.on('pageerror',lambda e:errs.append(str(e)))
    pg2.goto('http://localhost:8765/prueba-viandas/panel/'); pg2.wait_for_timeout(600); pg2.click('text=Ver la demo con pedidos'); pg2.wait_for_timeout(1500); pg2.screenshot(path='i2.png')
    pg2.click('.toast'); pg2.wait_for_timeout(900); pg2.screenshot(path='i3.png')
    print(pg2.evaluate("D.NP.map(x=>x.nombre+' '+x.total+' '+JSON.stringify(x.dias))"))
print('ERR',errs)
