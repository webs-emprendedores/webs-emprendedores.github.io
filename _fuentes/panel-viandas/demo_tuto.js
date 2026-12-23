// ---------- Tutorial de primera vez en la DEMO (Dardo 22/12: el tutorial va en la demo y en la app de prueba) ----------
// Mismo aspecto que el de la app real (bienvenida + pantalla oscura con el paso resaltado). En la demo avanza cuando toca lo resaltado.
(function(){
const K = 'vc-demo-tuto';
const lee = () => { try{ return JSON.parse(localStorage.getItem(K)) || {}; }catch(e){ return {}; } }, pone = t => { try{ localStorage.setItem(K, JSON.stringify(t)); }catch(e){} };
const seg = re => [...document.querySelectorAll('.seg button')].find(b => re.test(b.textContent));
const PASOS = [
  {el: () => document.querySelectorAll('nav.tabs .tab')[2], t: 'Empezá por acá: tocá Menú.'},
  {el: () => seg(/platos/i), t: 'Acá cargás tus platos con su precio, o pegás el menú que mandás por WhatsApp.'},
  {el: () => seg(/Mi menú/i), t: 'Acá armás qué ofrecés cada día.'},
  {el: () => document.querySelector('.modos'), t: 'Elegí cómo te piden: por semana, todo junto, o por día, del menú de hoy.'},
  {el: () => document.querySelector('button[onclick="A.copiar()"]') || document.querySelector('.masP'), t: 'Poné los platos que quieras cada día. Podés copiar otro menú y cambiar solo lo que haga falta.'},
  {el: () => document.querySelector('.fijo button'), t: 'Publicá tu menú para que tus clientes puedan pedir.'},
  {el: () => document.querySelectorAll('nav.tabs .tab')[1], t: 'En Pedidos ves lo que te pidieron y lo vas despachando.'},
  {el: () => document.querySelectorAll('nav.tabs .tab')[0], t: 'Listo. Desde Mi cocina ves todo lo que tenés que cocinar.'}];
let o = null;
function pinta(){ const T = lee(); const fuera = () => { if(o) o.hidden = true; };
  if(T.fin || (typeof S !== 'undefined' && S.hoja) || document.body.classList.contains('dmOn')) return fuera();
  if(!document.querySelector('nav.tabs .tab')) return fuera();   // recién adentro del panel (no en la portada de la demo)
  if(!T.empezo){ fuera(); return bienvenida(); }
  const i = T.paso || 0; if(i >= PASOS.length){ T.fin = true; pone(T); return fuera(); }
  const el = PASOS[i].el(); if(!el) return fuera(); el.scrollIntoView({block: 'center'});
  if(!o){ o = document.createElement('div'); o.id = 'vcTuto'; o.innerHTML = '<div class="vcT-hueco"></div><div class="vcT-globo"><div class="vcT-flecha"></div><b></b><div class="vcT-pie"><span></span><button type="button" class="vcT-omitir">Omitir tutorial</button></div></div>'; document.body.appendChild(o);
    o.querySelector('.vcT-omitir').onclick = () => { const t = lee(); t.fin = true; pone(t); o.hidden = true; }; }
  o.hidden = false; const r = el.getBoundingClientRect(), h = o.querySelector('.vcT-hueco'), g = o.querySelector('.vcT-globo'), pad = 6;
  Object.assign(h.style, {left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px'});
  g.querySelector('b').textContent = PASOS[i].t; g.querySelector('.vcT-pie span').textContent = 'Paso ' + (i + 1) + ' de ' + PASOS.length;
  const abajo = r.top > innerHeight / 2; g.classList.toggle('arriba', abajo);
  g.style.top = abajo ? '' : (r.bottom + 16) + 'px'; g.style.bottom = abajo ? (innerHeight - r.top + 16) + 'px' : '';
  g.querySelector('.vcT-flecha').style.left = Math.max(16, Math.min(r.left + r.width / 2 - 12, innerWidth - 40)) - 12 + 'px'; }
function bienvenida(){ if(document.getElementById('vcBienv')) return; const w = document.createElement('div'); w.id = 'vcBienv'; w.setAttribute('role', 'dialog');
  w.innerHTML = `<div class="vcMisC"><h2>Bienvenido a tu cocina</h2><ul class="vcBl"><li>Cargá tus platos y armá tu menú, por semana o por día.</li><li>Tus clientes podrán hacer sus pedidos desde tu app.</li><li>Desde acá organizás tu cocina, tus compras y tus cobros.</li></ul>
    <p class="nota">Te mostramos cómo funciona en un minuto.</p><button class="vcCerrar" id="vcBOk">Empezar tutorial</button><button class="vcSec" id="vcBNo">Lo veo después</button></div>`;
  document.body.appendChild(w);
  w.querySelector('#vcBOk').onclick = () => { pone({empezo: true, paso: 0}); w.remove(); pinta(); };
  w.querySelector('#vcBNo').onclick = () => { pone({fin: true}); w.remove(); }; }
// avanza cuando toca lo resaltado
document.addEventListener('click', ev => { const T = lee(); if(T.empezo && !T.fin && o && !o.hidden){ const p = PASOS[T.paso || 0], el = p && p.el(); if(el && el.contains(ev.target)){ T.paso = (T.paso || 0) + 1; pone(T); } } setTimeout(pinta, 150); setTimeout(pinta, 700); }, true);
addEventListener('resize', pinta); addEventListener('scroll', () => { if(o && !o.hidden) pinta(); }, {passive: true});
window.tutoDemoDeNuevo = () => { pone({empezo: true, paso: 0}); if(typeof S !== 'undefined'){ S.hoja = null; S.tab = 'cocina'; render(); } pinta(); };
setTimeout(pinta, 1200);
})();
