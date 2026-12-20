from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':393,'height':760},device_scale_factor=2,has_touch=True)
    pg=ctx.new_page()
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    pg.goto('file:///home/claude/panel/index.html'); pg.wait_for_timeout(1200)
    pg.screenshot(path='t1.png')
    pg.wait_for_timeout(2200); pg.screenshot(path='t2.png')
    # todo listo -> por preparar 0
    for k in range(5):
        el=pg.locator('.todas').first
        if el.count(): el.click(); pg.wait_for_timeout(150)
    pg.wait_for_timeout(500); pg.screenshot(path='t3.png',full_page=True)
    pg.click('.tab >> nth=1'); pg.wait_for_timeout(600); pg.screenshot(path='t4.png')
    pg.click('.seg button >> nth=1'); pg.wait_for_timeout(600); pg.screenshot(path='t5.png')
    pg.click('.armar'); pg.wait_for_timeout(600); pg.click('text=Ordenar por cercanía'); pg.wait_for_timeout(1400); pg.screenshot(path='t6.png',full_page=True)
    pg.click('text=Salir a repartir'); pg.wait_for_timeout(800); pg.screenshot(path='t7.png')
    # reload keeps data
    pg.reload(); pg.wait_for_timeout(1200); pg.click('.tab >> nth=1'); pg.wait_for_timeout(500); pg.click('.seg button >> nth=2'); pg.wait_for_timeout(500); pg.screenshot(path='t8.png')
    # cocina minus check
    pg.click('.tab >> nth=0'); pg.wait_for_timeout(500); pg.click('.step .m >> nth=0'); pg.wait_for_timeout(300); pg.screenshot(path='t9.png')
    pg.click('.tab >> nth=2'); pg.wait_for_timeout(500); pg.click('.grande >> nth=0'); pg.wait_for_timeout(600); pg.mouse.wheel(0,2400); pg.wait_for_timeout(500); pg.screenshot(path='t10.png')
    pg.click('.tab >> nth=3'); pg.wait_for_timeout(700); pg.screenshot(path='t11.png')
    pg.click('.seg button >> nth=1'); pg.wait_for_timeout(500); pg.click('.rec >> nth=0'); pg.wait_for_timeout(600); pg.screenshot(path='t12.png')
    pg.click('.velo',position={'x':50,'y':40}); pg.wait_for_timeout(300)
    pg.click('.campana'); pg.wait_for_timeout(600); pg.click('#chipsAv .chip >> nth=1'); pg.wait_for_timeout(200); pg.screenshot(path='t13.png')
print('ERR',errs)
