from playwright.sync_api import sync_playwright
import os
F=os.path.abspath('fonts')
import base64
B=lambda n: base64.b64encode(open(f'{F}/{n}.woff2','rb').read()).decode()
CSS=f"""@font-face{{font-family:Fr;src:url(data:font/woff2;base64,{B('fraunces-latin-600-normal')})}}
@font-face{{font-family:Mr;src:url(data:font/woff2;base64,{B('manrope-latin-800-normal')});font-weight:800}}
@font-face{{font-family:Mr;src:url(data:font/woff2;base64,{B('manrope-latin-700-normal')});font-weight:700}}
html,body{{margin:0;background:transparent}}.scr{{position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(rgba(20,12,6,.62),rgba(20,12,6,0))}}body{{width:1080px;height:1920px;position:relative;overflow:hidden}}
.t{{position:absolute;left:80px;right:80px;font-family:Fr;color:#fff;font-size:92px;line-height:1.02;letter-spacing:-1px;text-shadow:0 6px 30px rgba(0,0,0,.45)}}
.k{{display:inline-block;font-family:Mr;font-weight:800;font-size:30px;letter-spacing:3px;text-transform:uppercase;background:#c62828;color:#fff;padding:10px 18px;border-radius:12px;margin-bottom:22px;text-shadow:none}}
.cap{{position:absolute;left:70px;right:70px;top:170px;font-family:Fr;color:#2a2118;font-size:72px;line-height:1.04;letter-spacing:-.5px}}
.cap small{{display:block;font-family:Mr;font-weight:700;font-size:30px;color:#7a5a2b;letter-spacing:2px;text-transform:uppercase;margin-bottom:14px}}
.plus{{display:inline-block;background:#f5c518;color:#2a2118;font-family:Mr;font-weight:800;font-size:30px;padding:8px 16px;border-radius:12px;margin-left:12px;vertical-align:12px}}
"""
cards={
 't1':'<div class="scr"></div><div class="t" style="top:170px"><span class="k">Para vianderos</span><br>Vendés viandas?</div>',
 't2':'<div class="scr"></div><div class="t" style="top:150px">Tus platos,<br>mejor presentados</div>',
 't2b':'<div style="position:absolute;left:0;right:0;bottom:0;height:520px;background:linear-gradient(rgba(20,12,6,0),rgba(20,12,6,.6))"></div><div class="t" style="top:1480px;text-align:center;font-size:54px;font-family:Mr;font-weight:800;letter-spacing:0">ANTES &nbsp;→&nbsp; DESPUÉS</div>',
 't3':'<div class="cap"><small>Tu propia app</small>Tus clientes hacen sus pedidos</div>',
 't4':'<div class="scr"></div><div class="t" style="top:170px">Sabés qué cocinar<br>y cuánto</div>',
 't4b':'<div class="cap"><small>Panel del viandero</small>Cada pedido, directo a tu cocina</div>',
 't5':'<div class="cap"><small>Compras y cobros</small>Organizá tus compras y tus cuentas</div>',
 't6':'<div class="scr"></div><div class="t" style="top:170px">Reparto ordenado<span class="plus">PLUS</span></div>',
 't6b':'<div class="cap"><small>Plan Plus</small>El recorrido más corto, solo</div>',
 't7':'<div class="scr"></div><div class="t" style="top:200px;font-size:96px">Vos cocinás.<br>Nosotros resolvemos lo digital.</div>',
 't7b':'<div style="position:absolute;left:0;right:0;bottom:360px;text-align:center"><div style="display:inline-block;background:#fff;border-radius:26px;padding:20px 36px;font-family:Mr;font-weight:800;font-size:42px;line-height:1.2;color:#2a2118;box-shadow:0 10px 40px rgba(0,0,0,.3)">Escribinos <span style=\"color:#c62828\">VIANDAS</span><br>por Instagram</div><div style="margin-top:20px;font-family:Mr;font-weight:800;font-size:38px;color:#fff;text-shadow:0 4px 20px rgba(0,0,0,.6)">y te mandamos la demo</div><div style="margin-top:8px;font-family:Mr;font-weight:700;font-size:32px;color:#fff;text-shadow:0 4px 20px rgba(0,0,0,.6)">@webs.emprendedores</div></div>',
}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
    for k,h in cards.items():
        pg.set_content(f'<html><head><style>{CSS}</style></head><body>{h}</body></html>'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
        pg.screenshot(path=f'ov/{k}.png',omit_background=True)
print('ok')
