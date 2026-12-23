// ===== DEMO GENÉRICA /vianderos — capa que se carga después de app3.js =====
// Todo lo que sea cargar datos propios o pagar lleva a pedir la app de prueba de 14 días.
const IG='https://ig.me/m/webs.emprendedores';
const PRE={foto:2900,p5:8900,p10:14900,rebr:29900};   /* 22/12: 2 imágenes por plato */
const DM=document.createElement('div');DM.id='dm';document.body.appendChild(DM);
function dmCerrar(){DM.innerHTML='';document.body.classList.remove('dmOn')}
function dmAbrir(h){DM.innerHTML=`<div class="dmVelo" onclick="dmCerrar()"></div><div class="dmCaja" role="dialog" aria-modal="true"><button class="dmX" onclick="dmCerrar()" aria-label="Cerrar">✕</button><div class="dmIn">${h}</div></div>`;document.body.classList.add('dmOn')}
function ctaHTML(txt){return `<button class="grande dmCta" onclick="pedirPrueba()">Quiero mi app gratis por 14 días</button>${txt?`<p class="dmNota">${txt}</p>`:''}`}
// --- Pedir la app de prueba ---
function pedirPrueba(motivo){dmAbrir(`<div class="dmLogo">${LOGO}</div><h2 class="serif">Quiero mi app gratis por 14 días</h2>
<p class="dmSub">Solicitá tu app funcional y usala 14 días sin cargo. Cargá tus platos, personalizala con tu marca y empezá a recibir pedidos reales.</p>
${motivo?`<p class="dmMot">${motivo}</p>`:''}
<label class="dmL">Tu nombre</label><input id="ppN" class="dmI" autocomplete="name" oninput="ppMsg()">
<label class="dmL">Nombre de tu emprendimiento</label><input id="ppE" class="dmI" autocomplete="organization" oninput="ppMsg()">
<label class="dmL">Elegí cómo recibir los pedidos de tus clientes</label>
<label class="dmOpc"><input type="radio" name="ppW" value="sin" checked onchange="ppMsg()"><span><b>Sin WhatsApp (recomendado)</b>Recibís y confirmás los pedidos desde tu panel, sin responder mensajes. Tus clientes ven el estado y, si instalan la app, reciben avisos.</span></label>
<label class="dmOpc"><input type="radio" name="ppW" value="con" onchange="ppMsg()"><span><b>Con WhatsApp</b>Recibís los pedidos en tu panel y también por WhatsApp. Tus clientes no necesitan instalar la app, pero vas a tener que confirmarles cada pedido por mensaje.</span></label>
<p class="dmNota">Podés cambiar de modalidad durante los 14 días de prueba.</p>
<div id="ppOut"></div>`);ppMsg()}
function ppMsg(){const n=(document.getElementById('ppN')||{}).value?.trim()||'',e=(document.getElementById('ppE')||{}).value?.trim()||'',o=document.getElementById('ppOut');if(!o)return;
 if(!n||!e){o.innerHTML=`<p class="dmNota">Completá los dos datos y te armamos el mensaje para mandarnos.</p>`;return}
 const w=(document.querySelector('input[name=ppW]:checked')||{}).value==='con'?'con WhatsApp':'sin WhatsApp';const m=`Hola! Quiero mi app de viandas gratis por 14 días.\nMi nombre: ${n}\nMi emprendimiento: ${e}\nLa quiero ${w}`;window._ppM=m;
 o.innerHTML=`<div class="dmMsg">${m.replace(/\n/g,'<br>')}</div><button class="grande dmCta" onclick="ppCopiar()">Copiar solicitud</button><a class="grande alt dmIg" href="${IG}" target="_blank" rel="noopener">Abrir Instagram</a><p class="dmNota">Pegá el mensaje en el chat de @webs.emprendedores. Preparamos tu app y te mandamos el link por ese mismo chat.</p>`}
function ppCopiar(){const m=window._ppM||'';(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(()=>toast('✓','Solicitud copiada','Ahora abrí Instagram y pegala'),()=>{const t=document.createElement('textarea');t.value=m;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();toast('✓','Solicitud copiada','Ahora abrí Instagram y pegala')})}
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
function ventanaLogo(){dmAbrir(`<h2 class="serif">Para usar tu propio logo, solicitá tu app funcional por 14 días sin cargo.</h2>
<div class="dmAD dmLogos"><figure><img src="${ANTES_LOGO}" alt="Logo antes"><figcaption>Antes</figcaption></figure><figure><div class="dmLogoD">${LOGO}</div><figcaption>Después</figcaption></figure></div>
<p class="dmSub">Si tu logo necesita una mano, te lo rediseñamos: 2 propuestas para elegir, 2 rondas de correcciones y el logo animado para tu app. ${plata(PRE.rebr)} por única vez.</p>
${ctaHTML('El rediseño se pide desde tu app de prueba.')}`)}
// --- Reemplazos de acciones ---
const _g=A.guardarPlato.bind(A);
Object.assign(A,{
 empezar0:A.empezar,
 pagar(t){if(t==='plus'){dmAbrir(`<h2 class="serif">Plus</h2><p class="dmSub">Se paga junto con la app, en un solo pago y con la misma fecha de vencimiento.</p><div class="dmOps"><div class="dmOp"><b>App + Plus · 1 mes</b><span>${plata(9900+8900)}</span></div><div class="dmOp"><b>App + Plus · 6 meses</b><span>${plata(49500+44500)}</span></div></div><p class="dmNota">Si lo sumás durante la prueba, empieza cuando termina la prueba. En la demo no se cobra nada.</p>${ctaHTML()}`);return}dmAbrir(`<h2 class="serif">En la demo no se cobra nada</h2><p class="dmSub">Con tu app de prueba activás lo que quieras y lo pagás por Mercado Pago. Lo que pagás lo usás desde ese mismo día, y empieza a contar cuando termina tu prueba.</p>${ctaHTML()}`)},
 guardarPlato(){const H=S.hoja;if(H&&!H.ext&&!H.id){pedirPrueba('Para guardar tus propios platos, pedí tu app de prueba. Ahí cargás tu menú real.');return}_g()},
 compartir(){pedirPrueba('El link para que tus clientes te pidan llega con tu app de prueba.')}
});
// "Empezar como viandero nuevo" = cargar lo propio → prueba
const _emp=A.empezar.bind(A);A.empezar=function(m){if(m==='vacio'){pedirPrueba('Para empezar con tus platos y tu marca, pedí tu app de prueba.');return}_emp(m)};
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
