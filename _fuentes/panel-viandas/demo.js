// ===== DEMO GENÉRICA /vianderos — capa que se carga después de app3.js =====
// Todo lo que sea cargar datos propios o pagar lleva a pedir la app de prueba de 14 días.
const IG='https://ig.me/m/webs.emprendedores';
const PRE={foto:2900,p5:8900,p10:14900,rebr:29900};   /* 22/12: 2 imágenes por plato */
const DM=document.createElement('div');DM.id='dm';document.body.appendChild(DM);
function dmCerrar(){DM.innerHTML='';document.body.classList.remove('dmOn')}
function dmAbrir(h){DM.innerHTML=`<div class="dmVelo" onclick="dmCerrar()"></div><div class="dmCaja" role="dialog" aria-modal="true"><button class="dmX" onclick="dmCerrar()" aria-label="Cerrar">✕</button><div class="dmIn">${h}</div></div>`;document.body.classList.add('dmOn')}
function ctaHTML(txt){return `<button class="grande dmCta" onclick="pedirPrueba()">Quiero mi app gratis por 14 días</button>${txt?`<p class="dmNota">${txt}</p>`:''}`}
// --- Crear la app en el momento (Dardo 27/12): nombre del negocio y celular, sin mensajes ni palabra clave (servidor v98, altaRubro con rubro) ---
const ALTA_API='__API__',MIA='vc-mi-cocina';
const miCocina=()=>{try{return JSON.parse(localStorage.getItem(MIA)||'null')}catch(e){return null}};
function pedirPrueba(motivo){const M=miCocina();if(M&&M.panel){dmAbrir(`<div class="dmLogo">${LOGO}</div><h2 class="serif">Tu app ya está creada</h2><p class="dmSub"><b>${esc(M.nombre)}</b> te espera en este celular.</p><a class="grande dmCta" href="${esc(M.panel)}">Abrir mi cocina</a>`);return}
dmAbrir(`<div class="dmLogo">${LOGO}</div><h2 class="serif">Creá tu app ahora</h2>
<p class="dmSub">14 días gratis para usarla con tus platos y recibir pedidos reales. No pedimos tarjeta.</p>
${motivo?`<p class="dmMot">${motivo}</p>`:''}
<form id="ppF" novalidate onsubmit="event.preventDefault();ppCrear()">
<label class="dmL" for="ppE">Nombre de tu negocio</label><input id="ppE" class="dmI" maxlength="60" autocomplete="organization" enterkeyhint="next">
<label class="dmL" for="ppT">Tu celular, con código de área</label><input id="ppT" class="dmI" type="tel" inputmode="tel" autocomplete="tel-national" enterkeyhint="go" placeholder="Por ejemplo 11 5555-1234"><p class="dmNota dmIzq">Es para tu app: no te vamos a llamar.</p>
<input id="ppX" name="web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
<details class="dmMas"><summary>Cómo recibo los pedidos: <b id="ppWt">en mi panel</b></summary>
<label class="dmOpc"><input type="radio" name="ppW" value="sin" checked onchange="ppModo()"><span><b>En mi panel (recomendado)</b>Los recibís y confirmás desde tu panel. Tus clientes ven el estado y, si instalan la app, reciben avisos.</span></label>
<label class="dmOpc"><input type="radio" name="ppW" value="con" onchange="ppModo()"><span><b>En mi panel y también por WhatsApp</b>Cada cliente te manda además su pedido por WhatsApp y vos le confirmás por mensaje.</span></label></details>
<p class="dmErr" id="ppEr" role="alert"></p>
<button class="grande dmCta" id="ppB">Crear mi app gratis</button></form>
<p class="dmNota">Después son ${plata(9900)} por mes. Si no seguís, se corta sola y te llevás una planilla con tus clientes y pedidos.</p>`)}
function ppModo(){const c=(document.querySelector('input[name=ppW]:checked')||{}).value==='con';document.getElementById('ppWt').textContent=c?'panel y WhatsApp':'en mi panel'}
async function ppPide(q){const ac=new AbortController(),to=setTimeout(()=>ac.abort(),90000);try{const r=await fetch(ALTA_API,{method:'POST',body:JSON.stringify(q),signal:ac.signal});if(r.status>=500)return{offline:true};const j=await r.json();return j&&typeof j==='object'?(j.ocupado&&!j.lleno?{offline:true}:j):{offline:true}}catch(e){return{offline:true}}finally{clearTimeout(to)}}
async function ppCrear(){const v=id=>document.getElementById(id).value.trim(),er=document.getElementById('ppEr'),b=document.getElementById('ppB'),n=v('ppE'),t=v('ppT');if(b.disabled)return;er.textContent='';
 const mal=(m,id)=>{er.textContent=m;const x=document.getElementById(id);if(x)x.focus()};
 if(n.length<2)return mal('Poné el nombre de tu negocio.','ppE');if(t.replace(/\D/g,'').length<10)return mal('Poné tu celular con el código de área, por ejemplo 370 o 11.','ppT');
 // un idop por intento: si la respuesta se pierde, el reintento devuelve la misma cuenta y no crea otra
 let io='';try{io=sessionStorage.getItem('vc_alta_idop')||''}catch(e){}if(!io){io='vianda-'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('vc_alta_idop',io)}catch(e){}}
 const wa=(document.querySelector('input[name=ppW]:checked')||{}).value==='con',q={a:'altaRubro',rubro:'vianda',nombre:n,tel:t,wa:wa,web:v('ppX'),idop:io};
 b.disabled=true;const pasos=['Creando tu app…','Preparando tu cocina…','Ya casi está…'];let k=0;b.textContent=pasos[0];const tm=setInterval(()=>{k=Math.min(k+1,2);b.textContent=pasos[k]},5000);
 let r=await ppPide(q);if(r.offline){await new Promise(z=>setTimeout(z,4000));r=await ppPide(q)}clearInterval(tm);b.disabled=false;b.textContent='Crear mi app gratis';
 if(!r.ok){if(r.offline)return mal('No pudimos confirmar si se creó. Tocá de nuevo: si ya estaba creada, te la abrimos.');try{sessionStorage.removeItem('vc_alta_idop')}catch(e){}return mal(r.msg||'No se pudo crear. Probá de nuevo.',r.campo==='tel'?'ppT':r.campo==='nombre'?'ppE':'')}
 try{sessionStorage.removeItem('vc_alta_idop')}catch(e){}
 const base=new URL('../vianda'+(wa?'-wa':'')+'/',location.href).href,c=encodeURIComponent(r.cliente),panel=base+'panel/?n='+c;
 try{localStorage.setItem(MIA,JSON.stringify({nombre:n,panel:panel,app:base+'?n='+c}))}catch(e){}
 location.href=panel+'&alta='+encodeURIComponent(r.codigo)}
// --- Ventana de fotos al tocar "Subir foto" (el formulario queda atrás, sin perder nada) ---
function ofertaFoto(){dmAbrir(`<h2 class="serif">Tus clientes eligen con los ojos</h2><p class="dmSub">Mandanos la foto como la sacás vos y te la devolvemos lista para tu app y tus redes.</p>
<div class="dmAD dm3"><figure><img src="${IMG.m_antes||IMG.a1}" alt="Foto sacada con el celular"><figcaption>Antes</figcaption></figure><figure><img src="${IMG.m_app||IMG.p1}" alt="Foto para la app"><figcaption>Para tu app</figcaption></figure><figure><img src="${IMG.m_redes||IMG.p1}" alt="Foto para redes"><figcaption>Para tus redes</figcaption></figure></div>
<div class="dmOps">
<button class="dmOp" onclick="fotoPrecios()"><b>Mejorar mis fotos</b><span>Desde ${plata(PRE.foto)} por plato</span></button>
<button class="dmOp" onclick="fotoElige('propia')"><b>Prefiero usar las mías</b><span>Sin cargo</span></button>
</div>`)}
function fotoPrecios(){dmAbrir(`<h2 class="serif">Mejorar mis fotos</h2><p class="dmSub">Por cada plato, 2 imágenes: una para tu app y otra para tus redes.</p>
<div class="dmOps">
<button class="dmOp" onclick="fotoElige('una')"><b>1 plato · 2 imágenes</b><span>${plata(PRE.foto)}</span></button>
<button class="dmOp" onclick="fotoElige('p5')"><b>5 platos · 10 imágenes</b><span>${plata(PRE.p5)}</span><small>Para tu menú de lunes a viernes</small></button>
<button class="dmOp" onclick="fotoElige('p10')"><b>10 platos · 20 imágenes + 1 video</b><span>${plata(PRE.p10)}</span><small>Para dos opciones por día</small></button>
</div>`)}
function fotoElige(o){pedirPrueba(o==='propia'?'En la demo no se suben fotos. Con tu app de prueba cargás las tuyas.':'En la demo no se cobra nada. Con tu app de prueba podés pedir fotos mejoradas y pagarlas por Mercado Pago.')}
// --- Ventana del logo ---
function ventanaLogo(){dmAbrir(`<h2 class="serif">Con tu app usás tu propio logo</h2>
<div class="dmAD dmLogos"><figure><img src="${ANTES_LOGO}" alt="Logo antes"><figcaption>Antes</figcaption></figure><figure><div class="dmLogoD">${LOGO}</div><figcaption>Después</figcaption></figure></div>
<p class="dmSub">Si tu logo necesita una mano, te lo rediseñamos: 2 propuestas para elegir, 2 rondas de correcciones y el logo animado para tu app. ${plata(PRE.rebr)} por única vez.</p>
${ctaHTML('El rediseño se pide desde tu app de prueba.')}`)}
// --- Reemplazos de acciones ---
const _g=A.guardarPlato.bind(A);
Object.assign(A,{
 empezar0:A.empezar,
 pagar(t){if(t==='plus'){dmAbrir(`<h2 class="serif">Plus</h2><p class="dmSub">Se paga junto con la app, en un solo pago y con la misma fecha de vencimiento.</p><div class="dmOps"><div class="dmOp"><b>App + Plus · 1 mes</b><span>${plata(9900+8900)}</span></div><div class="dmOp"><b>App + Plus · 6 meses</b><span>${plata(49500+44500)}</span></div></div><p class="dmNota">Si lo sumás durante la prueba, empieza cuando termina la prueba. En la demo no se cobra nada.</p>${ctaHTML()}`);return}dmAbrir(`<h2 class="serif">En la demo no se cobra nada</h2><p class="dmSub">Con tu app de prueba activás lo que quieras y lo pagás por Mercado Pago. Lo que pagás lo usás desde ese mismo día, y empieza a contar cuando termina tu prueba.</p>${ctaHTML()}`)},
 guardarPlato(){const H=S.hoja;if(H&&!H.ext&&!H.id){pedirPrueba('Para guardar tus propios platos, creá tu app. Ahí cargás tu menú real.');return}_g()},
 compartir(){pedirPrueba('El link para que tus clientes te pidan llega con tu app de prueba.')}
});
// "Empezar como viandero nuevo" = cargar lo propio → prueba
const _emp=A.empezar.bind(A);A.empezar=function(m){if(m==='vacio'){pedirPrueba('Para empezar con tus platos y tu marca, creá tu app.');return}_emp(m)};
// Publicar en la demo: se simula, sin link operativo
// Agotar y extender el horario se ven en el momento en la app de clientes de la demo
A.trasAgotar=()=>{try{const v=JSON.parse(localStorage.getItem('vc-demo-menu')||'null');if(v){v.ag=agTodo();localStorage.setItem('vc-demo-menu',JSON.stringify(v))}}catch(e){}};
A.trasExtender=()=>{if(D.pub)D.pub.b=firma().b;try{const v=JSON.parse(localStorage.getItem('vc-demo-menu')||'null');if(v){v.cierre=D.cierre;localStorage.setItem('vc-demo-menu',JSON.stringify(v))}}catch(e){}guardar();render()};
// (23/12) lo publicado se ve de verdad en la app de clientes de la demo, en este mismo celular
const _pub=A.publicar.bind(A);A.publicar=function(){const a=JSON.stringify(D.pub);_pub();if(JSON.stringify(D.pub)===a)return;try{localStorage.setItem('vc-demo-menu',JSON.stringify(vmenuDe()))}catch(e){}setTimeout(()=>toast('📣','Menú publicado (demo)','Tocá para verlo como tus clientes',null,()=>location.href='app/'),50)};
// --- Barra fija con el botón de la prueba y logo tocable ---
const _render=render;render=function(){_render();
 const top=document.querySelector('.top .logo');if(top&&!top.dataset.dm){top.dataset.dm=1;top.setAttribute('role','button');top.setAttribute('aria-label','Cambiar logo');top.onclick=ventanaLogo;top.insertAdjacentHTML('beforeend','<span class="dmLapiz" aria-hidden="true">✎</span>')}
 document.querySelectorAll('#fotosEd .subir').forEach(b=>b.setAttribute('onclick','ofertaFoto()'));
 if(!document.getElementById('dmBar')&&document.querySelector('.tabs'))document.body.insertAdjacentHTML('beforeend',`<button id="dmBar" onclick="pedirPrueba()"><b>Quiero mi app gratis por 14 días</b><span>Estás en la demo · con tu app cargás lo tuyo y recibís pedidos reales</span></button>`);
};
const _bv=bienvenida;bienvenida=function(){_bv();document.getElementById('dmBar')?.remove();
 const b=document.querySelector('.bienv');if(b){[...b.querySelectorAll('button')].filter(x=>/viandero nuevo/.test(x.textContent)).forEach(x=>x.remove());[...b.querySelectorAll('p.nota')].filter(x=>/segunda opción/.test(x.textContent)).forEach(x=>x.remove())}if(b)b.insertAdjacentHTML('beforeend',`<a class="grande alt" style="display:block;width:100%;margin:10px 0 0;text-align:center;text-decoration:none" href="app/">Ver la app de tus clientes</a>${ctaHTML()}`)};
// El hoja se re-pinta: reengancha el botón Subir cada vez
new MutationObserver(()=>document.querySelectorAll('#fotosEd .subir:not([data-dm])').forEach(b=>{b.dataset.dm=1;b.setAttribute('onclick','ofertaFoto()')})).observe(document.body,{childList:true,subtree:true});
render();

if(/[?&]prueba=1/.test(location.search))setTimeout(()=>pedirPrueba('El link para que tus clientes te pidan llega con tu app de prueba.'),300);
