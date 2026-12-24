"""Imagen de vista previa del link (1200x630) para la demo de vianderos. Uso: python3 gen_og.py <index.html de la demo> <app/index.html> <carpeta fuentes npm> <salida carpeta>
Frena si un texto se sale de su lugar. Deja og-app.jpg (app del cliente) y og-panel.jpg (panel)."""
import asyncio, sys, base64, pathlib
from playwright.async_api import async_playwright
PAN, APP, NM, OUT = map(lambda p: str(pathlib.Path(p).resolve()), sys.argv[1:5])
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
F = lambda f, w: b64(f'{NM}/@fontsource/{f}/files/{f}-latin-{w}-normal.woff2')
P = {'og-app': ('Pedí tus viandas de la semana', 'Elegí tus platos y pedí desde el celular', 'Ver la app', '/tmp/og_app.png', '/tmp/og_pan.png'),
     'og-panel': ('La app para vender viandas', 'Tus clientes piden solos y vos sabés qué cocinar', 'Probala 14 días sin cargo', '/tmp/og_pan.png', '/tmp/og_app.png')}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); c = await b.new_context(viewport={'width': 390, 'height': 800}, device_scale_factor=2, timezone_id='America/Argentina/Buenos_Aires'); g = await c.new_page()
        # fuentes locales con el mismo nombre que usa la app
        css = ''.join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url(data:font/woff2;base64,{F(f, w)})}}" for n, f, w in [('Fraunces', 'fraunces', 600), ('Fraunces', 'fraunces', 700), ('Manrope', 'manrope', 600), ('Manrope', 'manrope', 700), ('Manrope', 'manrope', 800)])
        await g.goto('file://' + APP); await g.add_style_tag(content=css); await g.wait_for_timeout(5000)
        await g.evaluate("(()=>{const o=C.renderVals().opciones[0];(o.conG?o.guar[0]:o).elegir()})()"); await g.wait_for_timeout(2500)
        await g.evaluate("()=>[...document.querySelectorAll('body *')].filter(e=>/^Demo · los pedidos/.test(e.textContent.trim())&&e.textContent.length<60).forEach(e=>e.style.display='none')"); await g.wait_for_timeout(300); await g.screenshot(path='/tmp/og_app.png')
        await g.goto('file://' + PAN); await g.add_style_tag(content=css); await g.wait_for_timeout(1500)
        await g.evaluate("localStorage.setItem('vc-demo-tuto',JSON.stringify({fin:true}));A.empezar('demo');D.demoHecha=true;D.plus=true;A.ir('cocina')"); await g.wait_for_timeout(1800); await g.add_style_tag(content='#dmBar{display:none!important}'); logo = await g.evaluate('()=>LOGO'); await g.wait_for_timeout(300); await g.screenshot(path='/tmp/og_pan.png')
        q = await (await b.new_context(viewport={'width': 1200, 'height': 630})).new_page(); mal = []
        for n, (t, s, k, a, z) in P.items():
            await q.set_content(f"""<style>{css}*{{box-sizing:border-box;margin:0}}body{{width:1200px;height:630px;overflow:hidden;background:radial-gradient(circle at 78% 45%,#f3e6cc,#fbf6ec 62%);position:relative;color:#2a2019}}
.t{{position:absolute;left:64px;top:56px;width:560px;height:518px;display:flex;flex-direction:column;align-items:flex-start}}.l{{width:112px;height:112px}}.l>*{{width:112px!important;height:112px!important}}h1{{font:700 66px/1.06 Fraunces;letter-spacing:-1px;margin-top:26px}}p{{font:600 29px/1.35 Manrope;color:#6d5d49;margin-top:18px}}.b{{margin-top:auto;background:#2f6a2b;color:#fff;font:800 27px/1 Manrope;padding:20px 30px;border-radius:18px;white-space:nowrap}}
.f{{position:absolute;border:9px solid #2a2019;border-radius:42px;overflow:hidden;background:#fbf6ec;box-shadow:0 26px 60px #5a401a55}}.f img{{display:block;width:100%}}.f1{{width:308px;height:632px;left:672px;top:52px;z-index:2}}.f2{{width:258px;height:530px;left:928px;top:132px;transform:rotate(5deg)}}</style>
<div class=t><div class=l>{logo}</div><h1>{t}</h1><p>{s}</p><div class=b>{k}</div></div><div class="f f2"><img src="data:image/png;base64,{b64(z)}"></div><div class="f f1"><img src="data:image/png;base64,{b64(a)}"></div>""")
            await q.evaluate('document.fonts.ready'); await q.wait_for_timeout(300)
            e = await q.evaluate("""()=>{const r=x=>document.querySelector(x).getBoundingClientRect(),o=[],tope=r('.f1').left-24;['h1','p','.b'].forEach(x=>{const g=document.createRange();g.selectNodeContents(document.querySelector(x));[...g.getClientRects()].forEach(c=>{if(c.right>tope||c.left<40||c.bottom>590)o.push(x+' se sale')})});if(r('p').bottom+16>r('.b').top)o.push('bajada pisa el botón');if(r('.l').bottom>r('h1').top)o.push('logo pisa el título');if(!document.fonts.check('700 66px Fraunces'))o.push('falta la letra');return o}""")
            mal += [n + ': ' + x for x in e]; await q.screenshot(path=f'{OUT}/{n}.jpg', type='jpeg', quality=88)
        await b.close(); print('FRENADO ' + '; '.join(mal) if mal else 'Todo bien.'); sys.exit(1 if mal else 0)
asyncio.run(main())
