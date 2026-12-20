const IMG=__IMGS__;
const LOGO=`__LOGO__`;
const DIAS=[['Lunes','Lun',21],['Martes','Mar',22],['Miércoles','Mié',23],['Jueves','Jue',24],['Viernes','Vie',25]];
const COLS=['#2f6a2b','#c62828','#7a5a2b','#3c6e8f','#8a4f9e','#c0762a','#4f7d5c','#a0473a'];
// Matriz de distancias por calle (m) entre la cocina (0) y los domicilios de la demo (1-9). En producción la calcula nuestro propio servidor de rutas.
const PT=[[-26.187723,-58.169384],[-26.185993,-58.176134],[-26.189302,-58.171304],[-26.181784,-58.171222],[-26.189373,-58.163613],[-26.183759,-58.164553],[-26.182116,-58.168676],[-26.186282,-58.166106],[-26.18238,-58.171528],[-26.1844,-58.163044]];
const MAT=[[0,1103,1110,733,1070,940,1249,428,630,851],[1358,0,1017,1127,1948,1334,1643,1304,1024,1727],[831,963,0,1072,1459,1280,1589,769,970,1192],[1017,1392,1637,0,1598,985,516,954,385,1379],[848,1953,990,1582,0,829,1612,788,1479,739],[993,1615,1612,1244,1133,0,1280,451,1141,394],[980,1355,1599,451,1561,956,0,925,348,1342],[543,1646,1164,1275,642,1003,1311,0,1172,904],[1121,1488,1741,103,1701,1088,620,1057,0,1482],[1073,1694,1692,1324,1212,571,873,530,1220,0]];
const ING0={pollo:['Pechuga de pollo','kg',7500,'Carnicería',10],picada:['Carne picada','kg',8000,'Carnicería',0],nalga:['Nalga para milanesa','kg',11000,'Carnicería',5],merluza:['Filet de merluza','kg',12000,'Carnicería',5],salchicha:['Salchicha alemana','kg',9000,'Carnicería',0],
 papa:['Papa','kg',900,'Verdulería',15],calabaza:['Calabaza','kg',900,'Verdulería',15],boniato:['Boniato','kg',1200,'Verdulería',15],zapallito:['Zapallito','kg',1500,'Verdulería',10],berenjena:['Berenjena','kg',1800,'Verdulería',10],cebolla:['Cebolla','kg',900,'Verdulería',10],tomate:['Tomate','kg',2000,'Verdulería',10],cherry:['Tomate cherry','kg',4000,'Verdulería',5],lechuga:['Lechuga','u',900,'Verdulería',0],zucchini:['Zucchini','kg',2200,'Verdulería',10],verdura:['Verduras para sopa','kg',1500,'Verdulería',15],naranja:['Naranja','kg',1200,'Verdulería',0],
 arroz:['Arroz','kg',1800,'Almacén',0],integral:['Arroz integral','kg',2600,'Almacén',0],harina:['Harina','kg',900,'Almacén',0],rallado:['Pan rallado','kg',2000,'Almacén',0],tomPure:['Puré de tomate','kg',1700,'Almacén',0],aceite:['Aceite','l',3000,'Almacén',0],azucar:['Azúcar','kg',1200,'Almacén',0],huevo:['Huevos','u',250,'Almacén',0],
 leche:['Leche','l',1300,'Lácteos',0],parme:['Queso rallado','kg',18000,'Lácteos',0],muzza:['Mozzarella','kg',9000,'Lácteos',0],
 bandeja:['Bandeja descartable','u',180,'Envases',0],vaso:['Vaso con tapa (sopa)','u',150,'Envases',0],pote:['Pote de postre','u',120,'Envases',0],botella:['Botella 500 ml','u',200,'Envases',0]};
const REC0={p1:{arroz:.09,pollo:.15,parme:.015,cebolla:.03,aceite:.01,bandeja:1},p2:{harina:.06,zapallito:.08,cebolla:.04,huevo:.5,muzza:.03,integral:.08,bandeja:1},
 p3:{nalga:.18,huevo:1.5,rallado:.05,papa:.3,leche:.05,aceite:.03,bandeja:1},p4:{berenjena:.25,huevo:.5,rallado:.05,muzza:.05,tomPure:.08,calabaza:.3,aceite:.03,bandeja:1},
 p5:{harina:.12,huevo:1,picada:.12,tomPure:.15,cebolla:.05,parme:.015,bandeja:1},p6:{pollo:.18,huevo:2,rallado:.05,zapallito:.2,cebolla:.04,aceite:.03,bandeja:1},
 p7:{picada:.2,huevo:2,cebolla:.03,lechuga:.1,tomate:.08,bandeja:1},p8:{merluza:.2,boniato:.25,lechuga:.1,tomate:.08,aceite:.02,bandeja:1},
 p9:{salchicha:.15,papa:.3,huevo:1,cebolla:.03,aceite:.02,bandeja:1},p10:{picada:.2,papa:.25,zucchini:.15,cherry:.06,aceite:.02,bandeja:1},
 x1:{verdura:.25,cebolla:.03,vaso:1},x2:{leche:.12,huevo:1,azucar:.04,pote:1},x3:{naranja:.6,botella:1}};
const CLI0=[['Daniela Romero','Envío','Av. 25 de Mayo 845','Sin cebolla en la ensalada',1],['Martín Benítez','Retira',''],['Lucía Ferreyra','Envío','Fontana 1220, dpto 3B','Tocar timbre 3B',2],
 ['Javier Acosta','Envío','Saavedra 560 (oficina)','Entregar antes de las 12:30',3],['Sofía Giménez','Retira',''],['Carlos Duarte','Envío','Rivadavia 1450','',4],['Valeria Núñez','Envío','Belgrano 932','',5],
 ['Pablo Sosa','Retira',''],['Mariela Ortiz','Envío','España 377','Sin sal agregada',6],['Gonzalo Ríos','Envío','Moreno 1105','',7],['Andrea Vera','Retira',''],['Federico Paz','Envío','Mitre 640 (estudio)','',8]];
const MENU0=[[['Arroz amarillo con trocitos de pechuga y parmesano','p1',6500,20],['Canastitas de verduras con arroz integral','p2',6500,15]],[['Milanesas de carne a caballo con puré de papas','p3',6500,20],['Napolitana de berenjena con puré de calabaza','p4',6500,15]],
 [['Tallarines caseros con bolognesa y parmesano','p5',6500,20],['Milanesas de pollo con revuelto de zapallitos','p6',6500,15]],[['Hamburguesas de carne al plato con omelette','p7',6500,20],['Filete de merluza con boniato y ensalada','p8',6500,15]],
 [['Fiambre alemán','p9',6500,20],['Hamburguesas al plato con papas, zucchini y cherrys','p10',6500,15]]];
const EXT0=[['Sopa','x1',1200],['Postre','x2',1500],['Jugo','x3',1000]];
const CLAVE='vc-panel-v2';
let D;
function nuevoD(){
 const R=i=>{let x=Math.sin(i*99.13)*10000;return x-Math.floor(x)};
 const P=CLI0.map((c,i)=>{const dias={};for(let d=0;d<5;d++){if(R(i*7+d)<.78){const k=R(i*3+d*5)<.55?0:1,a=[0,0];a[k]=1;if(R(i*11+d)<.22)a[1-k]+=1;dias[d]={q:a,x:[R(i+d*2)<.4?1:0,R(i*2+d)<.35?1:0,R(i*5+d*3)<.3?1:0]}}}
  return {cobrado:R(i*13)<.62?1e9:0,forma:'Transferencia',dias}});
 const d={CLI:JSON.parse(JSON.stringify(CLI0)),P,MENU:JSON.parse(JSON.stringify(MENU0)),EXT:JSON.parse(JSON.stringify(EXT0)),ING:JSON.parse(JSON.stringify(ING0)),REC:JSON.parse(JSON.stringify(REC0)),tengo:{},comprado:{},
  prep:[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],
  avisos:[{ic:'🍲',t:'Pedido nuevo de Federico Paz',s:'5 viandas · hace 12 min'},{ic:'💸',t:'Daniela Romero pagó la semana',s:'Transferencia · hace 40 min'},{ic:'🍲',t:'Pedido nuevo de Andrea Vera',s:'3 viandas · ayer 21:10'}],
  noLeidos:1,promo:true,exOn:[true,true,true],sinServicio:[false,false,false,false,false],publicado:false,prox:false,demoHecha:false,
  cierre:{dia:'Domingo',hora:'20:00',auto:true},reparto:{modo:'Propio',vuelve:true,sel:{},orden:null}};
 // lunes: entregados y algunos platos ya hechos
 [0,3,5].forEach(i=>{if(P[i].dias[0])P[i].dias[0].st='ent'});
 D=d;const t=totales(0);d.prep[0]=[Math.round(t[0]*.75),Math.round(t[1]*.55),t[2],Math.ceil(t[3]/2),Math.round(t[4]*.6)];minPrep(0);
 return d;
}
function cargar(){try{const s=JSON.parse(localStorage.getItem(CLAVE));if(s&&s.P){D=s;return}}catch(e){}D=nuevoD();guardar()}
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}}
let S={tab:'cocina',dia:0,seg:'pend',hoja:null,hojaAbre:false,abiertos:{},flash:{},quieta:false,tpl:0,comp:'lista',vistaRep:false};
const plata=n=>'$'+Math.round(n).toLocaleString('es-AR');
const ini=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');
const vec=o=>[o.q[0],o.q[1],o.x[0],o.x[1],o.x[2]];
function totales(d){const t=[0,0,0,0,0];D.P.forEach(p=>{const o=p.dias[d];if(o)vec(o).forEach((v,k)=>t[k]+=v)});return t}
function fijos(d){const t=[0,0,0,0,0];D.P.forEach(p=>{const o=p.dias[d];if(o&&(o.st==='ent'||o.st==='rep'))vec(o).forEach((v,k)=>t[k]+=v)});return t}
function minPrep(d){const f=fijos(d),t=totales(d);D.prep[d]=D.prep[d].map((v,k)=>Math.min(t[k],Math.max(v,f[k])))}
/* Asignación: lo preparado se reparte solo entre los pedidos. Entregados y en reparto primero; después los marcados a mano; después por orden de llegada; los devueltos a mano al final. */
function asignar(d){const pool=D.prep[d].slice(),est={},L=[];
 D.P.forEach((p,i)=>{const o=p.dias[d];if(o)L.push([i,o])});
 const rango=([i,o])=>o.st==='ent'||o.st==='rep'?0:o.prio?1:o.hold?3:2;
 L.sort((a,b)=>rango(a)-rango(b)||(a[1].prio||0)-(b[1].prio||0)||a[0]-b[0]);
 L.forEach(([i,o])=>{const v=vec(o);if(o.st==='ent'||o.st==='rep'){v.forEach((x,k)=>pool[k]-=x);est[i]=o.st;return}
  if(!o.hold&&v.every((x,k)=>x<=pool[k])){v.forEach((x,k)=>pool[k]-=x);est[i]='listo'}else est[i]='pend'});
 return {est,libre:pool}}
function delDia(d){const {est}=asignar(d);return D.P.map((p,i)=>({p,i,o:p.dias[d],st:est[i]})).filter(z=>z.o)}
function precioP(d,k){return D.MENU[d][k][2]}
function subDia(d,o){return o.q[0]*precioP(d,0)+o.q[1]*precioP(d,1)+o.x.reduce((s,v,k)=>s+v*D.EXT[k][2],0)}
function totalCli(p){let s=0;for(const d in p.dias)s+=subDia(d,p.dias[d]);return D.promo&&Object.keys(p.dias).length===5?s*.9:s}
function debe(i){return Math.max(0,Math.round(totalCli(D.P[i])-D.P[i].cobrado))}
function viandas(p){let n=0;for(const d in p.dias)n+=p.dias[d].q[0]+p.dias[d].q[1];return n}
function nomRec(k){if(D.RECN&&D.RECN[k])return D.RECN[k];for(const sem of [D.MENU,D.N&&D.N.MENU])if(sem)for(const dd of sem)for(const m of dd)if(rk(m)===k)return m[0];const e=D.EXT.find(e=>e[1]===k);return e?e[0]:k}
function recetas(){const v=[];const add=k=>{if(!v.some(x=>x[0]===k))v.push([k,nomRec(k)])};for(const sem of [D.MENU,D.N&&D.N.MENU])if(sem)sem.forEach(dd=>dd.forEach(m=>add(rk(m))));Object.keys(D.REC).forEach(add);return v}
function costoRec(key){const r=D.REC[key]||{};let s=0;for(const g in r){const I=D.ING[g];if(I)s+=r[g]*I[2]*(1+I[4]/100)}return s}
function fmtQ(q,u){if(u==='kg')return q<1?Math.round(q*1000)+' g':(Math.round(q*10)/10).toLocaleString('es-AR')+' kg';if(u==='l')return q<1?Math.round(q*1000)+' ml':(Math.round(q*10)/10).toLocaleString('es-AR')+' l';return Math.ceil(q)+' u'}
function compras(){const need={};D.P.forEach(p=>{for(const d in p.dias){const o=p.dias[d];[[rk(D.MENU[d][0]),o.q[0]],[rk(D.MENU[d][1]),o.q[1]],['x1',o.x[0]],['x2',o.x[1]],['x3',o.x[2]]].forEach(([k,n])=>{if(!n)return;const r=D.REC[k]||{};for(const g in r)need[g]=(need[g]||0)+r[g]*n})}});
 const out=[];for(const g in need){const I=D.ING[g];const bruto=need[g]*(1+I[4]/100),ten=D.tengo[g]||0,comprar=Math.max(0,bruto-ten);out.push({g,n:I[0],u:I[1],cat:I[3],bruto,ten,comprar,costo:comprar*I[2],costoTot:bruto*I[2]})}
 return out}
function rutaURL(stops,vuelve,aqui){const o=PT[0].join(',');const tr=[];let ini=aqui?'':o;const T=[...stops];const ult=vuelve?[...T.map(s=>PT[s].join(',')),o]:T.map(s=>PT[s].join(','));
 for(let i=0;i<ult.length;i+=4){const g=ult.slice(i,i+4);const dest=g[g.length-1],wp=g.slice(0,-1);tr.push('https://www.google.com/maps/dir/?api=1&travelmode=driving'+(ini?'&origin='+ini:'')+'&destination='+dest+(wp.length?'&waypoints='+encodeURIComponent(wp.join('|')):''));ini=dest}
 return tr}
function man(a,b){const dy=(PT[a][0]-PT[b][0])*111320,dx=(PT[a][1]-PT[b][1])*111320*Math.cos(PT[a][0]*Math.PI/180);return Math.abs(dx)+Math.abs(dy)}
function dist(a,b){return MAT[a]&&MAT[a][b]!=null?MAT[a][b]:man(a,b)}
function largo(o,vuelve){let s=0,c=0;o.forEach(x=>{s+=dist(c,x);c=x});return s+(vuelve?dist(c,0):0)}
function ordenar(ps,vuelve){if(ps.length<=8){let best=null,bv=1e18;const perm=(a,n)=>{if(n===a.length){const v=largo(a,vuelve);if(v<bv){bv=v;best=a.slice()}return}for(let i=n;i<a.length;i++){[a[n],a[i]]=[a[i],a[n]];perm(a,n+1);[a[n],a[i]]=[a[i],a[n]]}};perm(ps.slice(),0);return best}
 const rest=new Set(ps),o=[];let c=0;while(rest.size){let b=null,bv=1e18;rest.forEach(x=>{const v=dist(c,x);if(v<bv){bv=v;b=x}});o.push(b);rest.delete(b);c=b}
 let mej=true;while(mej){mej=false;for(let i=0;i<o.length-1;i++)for(let j=i+1;j<o.length;j++){const n=o.slice(0,i).concat(o.slice(i,j+1).reverse(),o.slice(j+1));if(largo(n,vuelve)<largo(o,vuelve)-1){o.splice(0,o.length,...n);mej=true}}}return o}
const ICON={cocina:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 11h16v2a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M2 11h20M9 4c0 2 2 2 2 4M14 4c0 2 2 2 2 4"/></svg>',
 pedidos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/></svg>',
 compras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
 caja:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="3"/><circle cx="12" cy="12.5" r="2.6"/><path d="M3 10h2M19 15h2"/></svg>',
 campana:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#2a2118" stroke-width="2" stroke-linecap="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg>'};
const fl=k=>S.flash[k]?' '+S.flash[k]:'';
const rk=m=>m[4]||m[1];
const NOM5=d=>[D.MENU[d][0][0],D.MENU[d][1][0],'Sopas','Postres','Jugos'];
function stepper(k,v,n){return `<div class="step"><button class="m" onclick="A.prep(${k},-1)" ${v<=0?'disabled':''} aria-label="Restar">−</button><b class="${fl('p'+k)}">${v}<small>/${n}</small></b><button class="p" onclick="A.prep(${k},1)" ${v>=n?'disabled':''} aria-label="Sumar">+</button></div>`}
function vCocina(){
 const d=S.dia,t=totales(d),pr=D.prep[d],L=delDia(d);
 const vi=t[0]+t[1],ex=t[2]+t[3]+t[4],hv=Math.min(pr[0],t[0])+Math.min(pr[1],t[1]),hx=[2,3,4].reduce((s,k)=>s+Math.min(pr[k],t[k]),0),tot=vi+ex,hechas=hv+hx;
 const env=L.filter(z=>D.CLI[z.i][1]==='Envío').length,ret=L.length-env,porEnt=L.filter(z=>z.st!=='ent').length;
 if(D.sinServicio[d])return `<div class="vacio"><span class="serif">El ${DIAS[d][0].toLowerCase()} no cocinás</span>Lo marcaste como cerrado.</div>`;
 let h=`<div class="hero"><div class="bandejas"><img class="flota" style="--r:-8deg;left:0;top:6px" src="${IMG[D.MENU[d][1][1]]}"><img class="flota" style="--r:6deg;left:34px;top:0;animation-delay:-1.7s" src="${IMG[D.MENU[d][0][1]]}"></div>
  <div class="kick">${DIAS[d][0]} ${DIAS[d][2]} · ${L.length} pedidos</div>
  <div class="tot2"><div><b class="${fl('tot')}">${vi}</b><span>viandas</span></div><div><b class="${fl('tot')}">${ex}</b><span>extras</span></div></div>
  <div class="barra"><i style="width:${tot?hechas/tot*100:0}%"></i></div>
  <div class="faltan"><span>${hechas} de ${tot} listos</span>${tot-hechas>0?`<span>Faltan <b>${vi-hv}</b> viandas y <b>${ex-hx}</b> extras</span>`:`<span class="ok">✓ Todo listo</span>`}</div>
  <button class="entr" onclick="A.ir('pedidos')"><span>🛵 <b>${env}</b> envíos</span><span>🏠 <b>${ret}</b> retiran</span><span>📦 <b>${porEnt}</b> por entregar</span><span class="fl">›</span></button></div>`;
 h+=`<div class="sec">Platos del día<span class="ln"></span></div>`;
 D.MENU[d].forEach((m,k)=>{const n=t[k],p=Math.min(pr[k],n),ok=n>0&&p>=n;
  h+=`<div class="plato${ok?' lista':''}" style="align-items:flex-start"><img src="${IMG[m[1]]}"><div style="flex:1;min-width:0"><div class="tipo">${k?'Más liviano':'Menú clásico'}</div><div class="nom">${m[0]}</div>
  <div class="mini"><i style="width:${n?p/n*100:0}%"></i></div><div class="platoAcc"><span class="pr" style="margin:0">${ok?'✓ Todas listas':`Faltan ${n-p}`}${ok?'':` · <button class="todas" onclick="A.todas(${k})">Todas</button>`}</span>${stepper(k,p,n)}</div></div></div>`});
 h+=`<div class="sec">Extras<span class="ln"></span></div>`;
 D.EXT.forEach((e,j)=>{const k=j+2,n=t[k],p=Math.min(pr[k],n),ok=n>0&&p>=n;h+=`<div class="exF${ok?' lista':''}"><img src="${IMG[e[1]]}"><div class="t">${n===1?e[0]:e[0]+'s'}<span>${ok?'✓ Todas listas':`Faltan ${n-p} · <button class="todas" onclick="A.todas(${k})">Todas</button>`}</span></div>${stepper(k,p,n)}</div>`});
 if(!D.demoHecha)h+=`<div class="demo">Así le llegan los pedidos de tus clientes, solos, sin WhatsApp.<br><button onclick="A.nuevo()">Simular un pedido nuevo</button></div>`;
 return h;
}
function tarjeta(z,d){const c=D.CLI[z.i],o=z.o,ab=S.abiertos[z.i+'-'+d],pago=debe(z.i)===0,parcial=!pago&&D.P[z.i].cobrado>0;
 const it=[];D.MENU[d].forEach((m,k)=>{if(o.q[k])it.push(`<li><b>${o.q[k]}</b>${m[0]}</li>`)});D.EXT.forEach((e,k)=>{if(o.x[k])it.push(`<li><b>${o.x[k]}</b>${e[0]}</li>`)});
 const envio=c[1]==='Envío',ruta=envio&&c[4]?`<a class="ruta" href="https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${PT[c[4]].join(',')}" target="_blank" rel="noopener">📍 Ver ruta</a>`:'';
 let acc='';
 if(z.st==='pend')acc=`<button class="accion" onclick="A.listo(${z.i})">Marcar listo</button>`;
 else if(z.st==='listo')acc=`${ruta}<button class="accion" onclick="A.entregar(${z.i})">${envio?'Entregado':'Lo retiró'}</button>`;
 else if(z.st==='rep')acc=`${ruta}<button class="accion" onclick="A.entregar(${z.i})">Entregado</button>`;
 else acc=`<button class="accion sec2" onclick="A.desentregar(${z.i})">Deshacer</button>`;
 return `<div class="ped${fl('c'+z.i)}" id="ped${z.i}"><div class="cab"><div class="av" style="background:${COLS[z.i%COLS.length]}">${ini(c[0])}</div><div><div class="quien">${c[0]}${D.P[z.i].nuevo?' <span class="nuevo">Nuevo</span>':''}</div><div class="como">${envio?'🛵 Envío':'🏠 Retira'} · ${DIAS[d][0]}</div></div>
  <span class="pill ${pago?'pago':'debe'}">${pago?'Pagó':'Debe '+plata(debe(z.i))}</span></div><ul>${it.join('')}</ul>
  ${ab?`<div class="det">${c[2]?`📍 <b>${c[2]}</b><br>`:''}${c[3]?`📝 ${c[3]}<br>`:''}💳 ${pago?'Pagó la semana · '+D.P[z.i].forma:parcial?'Pagó una parte · le falta '+plata(debe(z.i)):'Todavía no pagó la semana ('+plata(totalCli(D.P[z.i]))+')'}${z.st==='listo'?`<br><button class="todas" onclick="A.devolver(${z.i})">Volver a Por preparar</button>`:''}</div>`:''}
  <div class="pie"><div><div class="total">${plata(subDia(d,o))}</div><button class="ver" onclick="A.abrir(${z.i})">${ab?'Menos':'Ver detalle'}</button></div><div class="acc2" style="margin:0 0 0 auto">${acc}</div></div></div>`}
function vPedidos(){
 if(S.vistaRep)return vReparto();
 const d=S.dia,L=delDia(d),cnt={pend:0,listo:0,rep:0,ent:0};L.forEach(z=>cnt[z.st]++);
 let h=`<div class="seg cuatro">${[['pend','Por preparar'],['listo','Listos'],['rep','En reparto'],['ent','Entregados']].map(([k,n])=>`<button class="${S.seg===k?'on':''}" onclick="A.seg('${k}')">${n}<i>${cnt[k]}</i></button>`).join('')}</div>`;
 const F=L.filter(z=>z.st===S.seg).sort((a,b)=>(D.P[b.i].nuevo?1:0)-(D.P[a.i].nuevo?1:0));
 if(S.seg==='listo'){const en=F.filter(z=>D.CLI[z.i][1]==='Envío'),re=F.filter(z=>D.CLI[z.i][1]!=='Envío');
  if(en.length)h+=`<button class="armar" onclick="A.reparto()"><div><b>🛵 Armar reparto · ${en.length} envíos listos</b><span>Ordenados por cercanía, para vos o tu cadete</span></div><span class="fl">›</span></button>`;
  if(en.length)h+=`<div class="grupo">🛵 Para enviar</div>`+en.map(z=>tarjeta(z,d)).join('');
  if(re.length)h+=`<div class="grupo">🏠 Para retirar</div>`+re.map(z=>tarjeta(z,d)).join('');}
 else if(S.seg==='rep'){const sa=(D.salidas||{})[d],ord=sa?sa.orden.filter(i=>F.some(z=>z.i===i)):[];F.forEach(z=>{if(!ord.includes(z.i))ord.push(z.i)});
  if(ord.length){const tr=rutaURL(ord.map(i=>D.CLI[i][4]).filter(x=>x),sa?sa.vuelve:true,true);
   h+=`<div class="hero" style="padding:12px 14px;margin-top:12px"><div class="kick">Recorrido en curso · ${ord.length} por entregar</div><div style="font-size:13px;font-weight:700;color:var(--mu);margin-top:3px">${sa&&sa.modo==='Cadete'?'Lo lleva el cadete':'Reparto propio'} · el recorrido arranca desde donde estás</div>
   <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${tr.map((u,k)=>`<a class="ruta" href="${u}" target="_blank" rel="noopener">🗺️ Recorrido${tr.length>1?' '+(k+1)+'/'+tr.length:''}</a>`).join('')}<a class="ruta" href="https://wa.me/?text=${encodeURIComponent(msjCadete(ord))}" target="_blank" rel="noopener">💬 WhatsApp</a></div></div>`;
   ord.forEach((i,n)=>{const z=F.find(z=>z.i===i);h+=`<div class="grupo" style="margin-top:12px"><span class="nro" style="width:24px;height:24px;border-radius:50%;background:var(--ve);color:#fff;display:grid;place-items:center;font-size:12px">${n+1}</span>${infoEnt(i,d)}</div>`+tarjeta(z,d)})}}
 else F.forEach(z=>h+=tarjeta(z,d));
 if(!F.length)h+=`<div class="vacio"><span class="serif">${{pend:'Nada por preparar',listo:'Nada listo todavía',rep:'Nadie en reparto',ent:'Todavía no entregaste nada'}[S.seg]}</span>${S.seg==='pend'?'Todo lo del '+DIAS[d][0].toLowerCase()+' está listo.':''}</div>`;
 return h}
function vReparto(){const d=S.dia,R=D.reparto,L=delDia(d).filter(z=>z.st==='listo'&&D.CLI[z.i][1]==='Envío'&&D.CLI[z.i][4]);
 L.forEach(z=>{if(R.sel[z.i]===undefined)R.sel[z.i]=true});
 const sel=L.filter(z=>R.sel[z.i]).map(z=>z.i);
 let orden=(R.orden||[]).filter(i=>sel.includes(i));sel.forEach(i=>{if(!orden.includes(i))orden.push(i)});
 const pts=orden.map(i=>D.CLI[i][4]),km=(largo(pts,R.vuelve)/1000).toLocaleString('es-AR',{maximumFractionDigits:1});
 let h=`<button class="volver" onclick="A.salirRep()">‹ Pedidos</button><div class="hero" style="padding:14px 16px"><div class="kick">Reparto · ${DIAS[d][0]} <span class="mod">Módulo opcional</span></div><div class="serif" style="font-size:24px;font-weight:700;margin-top:4px">${sel.length} entregas · ${km} km</div>
 <div class="chips" style="margin-top:10px">${['Propio','Cadete'].map(m=>`<button class="chip${R.modo===m?' on':''}" onclick="A.modoRep('${m}')">${m==='Propio'?'🚗 Reparto propio':'🛵 Cadete'}</button>`).join('')}<button class="chip${R.vuelve?' on':''}" onclick="A.vuelve()">${R.vuelve?'↩ Vuelve a la cocina':'→ Termina en la última'}</button></div></div>`;
 h+=`<div class="sec">Qué pedidos salen<span class="ln"></span></div>`;
 L.forEach(z=>{const c=D.CLI[z.i];h+=`<button class="selF" onclick="A.selRep(${z.i})"><span class="chk${R.sel[z.i]?' on':''}">${R.sel[z.i]?'✓':''}</span><div class="t"><b>${c[0]}</b><span>${c[2]}</span></div></button>`});
 if(!sel.length)return h+`<div class="vacio">Tildá al menos un pedido.</div>`;
 h+=`<div class="sec">Recorrido<span class="ln"></span><button class="todas" onclick="A.ordenar()">Ordenar por cercanía</button></div>${mapa(pts,R.vuelve)}<div class="nota" style="margin-top:6px">Esquema del recorrido: las líneas unen las paradas, no siguen las calles.</div>`;
 orden.forEach((i,n)=>{const c=D.CLI[i];h+=`<div class="orden${fl('o'+i)}"><span class="nro">${n+1}</span><div class="t"><b>${c[0]}</b><span>${c[2]}<br>${infoEnt(i,d)}${c[3]?'<br>📝 '+c[3]:''}</span></div><div class="flechas"><button onclick="A.mover(${n},-1)" ${n===0?'disabled':''} aria-label="Subir">▲</button><button onclick="A.mover(${n},1)" ${n===orden.length-1?'disabled':''} aria-label="Bajar">▼</button></div></div>`});
 R.orden=orden;
 const tr=rutaURL(pts,R.vuelve);
 h+=`<div class="nota">${R.ordenado?'Orden más corto por calles, teniendo en cuenta las de una mano. Lo podés cambiar con las flechas.':'Tocá "Ordenar por cercanía" o acomodalo a mano con las flechas.'}</div>`;
 h+=tr.map((u,k)=>`<a class="grande alt" style="display:block;text-align:center;text-decoration:none" href="${u}" target="_blank" rel="noopener">🗺️ Abrir recorrido en Google Maps${tr.length>1?` · tramo ${k+1} de ${tr.length}`:''}</a>`).join('');
 if(tr.length>1)h+=`<div class="nota">Google Maps en el celular acepta pocas paradas por vez, así que lo partimos en tramos.</div>`;
 h+=`<a class="grande alt" style="display:block;text-align:center;text-decoration:none" href="https://wa.me/?text=${encodeURIComponent(msjCadete(orden))}" target="_blank" rel="noopener">💬 Mandar ${R.modo==='Cadete'?'al cadete':'el recorrido'} por WhatsApp</a>
 <button class="grande" onclick="A.salir()">Salir a repartir · ${sel.length} pedidos</button>`;
 return h}
function paq(i,d){const o=D.P[i].dias[d];return vec(o).reduce((a,b)=>a+b,0)}
function infoEnt(i,d){const p=paq(i,d),f=debe(i);return `📦 ${p} ${p===1?'paquete':'paquetes'}${f>0?' · 💵 cobrar '+plata(f):' · pagado'}`}
function msjCadete(orden){return `Reparto ${DIAS[S.dia][0]} · ${orden.length} entregas\n\n`+orden.map((i,n)=>{const c=D.CLI[i];const f=debe(i),p=paq(i,S.dia);return `${n+1}. ${c[0]}\n${c[2]}${c[3]?'\nNota: '+c[3]:''}\n${p} ${p===1?'paquete':'paquetes'}${f>0?' · Cobrar '+plata(f):' · Ya pagó'}\nhttps://maps.google.com/?q=${PT[c[4]].join(',')}`}).join('\n\n')}
function mapa(pts,vuelve){const all=[0,...pts];const la=all.map(i=>PT[i][0]),lo=all.map(i=>PT[i][1]);
 const mnA=Math.min(...la),mxA=Math.max(...la),mnO=Math.min(...lo),mxO=Math.max(...lo),W=360,H=210,pad=26;
 const cx=Math.cos(mnA*Math.PI/180),sx=(mxO-mnO)*cx||1e-4,sy=(mxA-mnA)||1e-4,sc=Math.min((W-2*pad)/sx,(H-2*pad)/sy);
 const P=i=>[pad+(PT[i][1]-mnO)*cx*sc+((W-2*pad)-sx*sc)/2,pad+(mxA-PT[i][0])*sc+((H-2*pad)-sy*sc)/2];
 const seq=[0,...pts,...(vuelve?[0]:[])].map(P);
 let g='';for(let x=0;x<W;x+=24)g+=`<path d="M${x} 0V${H}" stroke="#e6dbc6" stroke-width="1"/>`;for(let y=0;y<H;y+=24)g+=`<path d="M0 ${y}H${W}" stroke="#e6dbc6" stroke-width="1"/>`;
 const d='M'+seq.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L');
 const o=P(0);
 return `<div class="mapa"><svg viewBox="0 0 ${W} ${H}">${g}<path d="${d}" fill="none" stroke="#2f6a2b" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="900" style="animation:traza 1.2s ease-out forwards"/>
 <g transform="translate(${o[0]},${o[1]})"><circle r="13" fill="#2a2118"/><text y="5" text-anchor="middle" font-size="13">🏠</text></g>
 ${pts.map((i,n)=>{const p=P(i);return `<g transform="translate(${p[0]},${p[1]})"><circle r="11" fill="#c62828" stroke="#fff" stroke-width="2.5"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Manrope">${n+1}</text></g>`}).join('')}</svg></div>`}
function vMenu(){
 const fe=d=>DIAS[d][2]+7>31?DIAS[d][2]+7-31+'/1':DIAS[d][2]+7+'/12';
 let h=`<div class="hero" style="padding:14px 16px"><div class="kick">Menú de la próxima semana</div><div class="serif" style="font-size:24px;font-weight:700;margin-top:4px">28/12 al 1/1</div><div style="font-size:13px;color:var(--mu);font-weight:600;margin-top:4px">${D.N?(D.publicado?'✓ Publicado. Tus clientes ya lo pueden pedir.':'Listo para revisar y publicar.'):'Todavía está vacío.'}</div></div>`;
 const N=D.N;
 if(!N){h+=`<button class="grande" onclick="A.copiar()">↻ Copiar el menú de esta semana</button><div style="text-align:center;font-size:13px;color:var(--mu);margin-top:8px;font-weight:600">Después cambiás solo lo que quieras.</div>`;
  for(let d=0;d<5;d++)h+=`<div class="mdia"><h3>${DIAS[d][0]} <span>${fe(d)}</span></h3><button class="mpl vac" onclick="A.copiar()">+ Cargar platos</button></div>`;
  return h+vCierre()}
 for(let d=0;d<5;d++){const no=N.sin[d];h+=`<div class="mdia"><h3>${DIAS[d][0]} <span>${fe(d)}</span><button class="noC${no?' on':''}" onclick="A.sinS(${d})">${no?'Este día no cocino ✓':'No cocino'}</button></h3>`;
  if(no){h+=`<div class="mpl vac" style="cursor:default;font-family:Manrope,sans-serif;font-size:13px;font-weight:700">Cerrado. Tus clientes no pueden pedir este día.</div></div>`;continue}
  N.MENU[d].forEach((m,k)=>{const c=costoRec(rk(m));h+=`<button class="mpl${fl('m'+d+k)}" onclick="A.editar(${d},${k})"><img src="${IMG[m[1]]}"><div class="t"><div class="nom">${m[0]}</div><div class="pr">${plata(m[2])} · hasta ${m[3]} · <span style="color:var(--ve)">costo ${plata(c)} · margen ${plata(m[2]-c)}</span></div></div><span class="ed">Cambiar</span></button>`});h+=`</div>`}
 h+=`<div class="sec">Extras<span class="ln"></span></div>`;
 N.EXT.forEach((e,k)=>h+=`<div class="fila"><img src="${IMG[e[1]]}"><button class="t" style="text-align:left" onclick="A.editEx(${k})">${e[0]}<span>+ ${plata(e[2])} · costo ${plata(costoRec(e[1]))} · <u style="color:var(--ve)">cambiar precio</u></span></button><button class="sw${N.exOn[k]?' on':''}" onclick="A.ex(${k})" aria-label="Activar ${e[0]}"></button></div>`);
 h+=`<div class="sec">Promoción<span class="ln"></span></div><div class="fila"><div class="t">Semana completa 10% menos<span>Si piden los 5 días</span></div><button class="sw${N.promo?' on':''}" onclick="A.promo()" aria-label="Activar promoción"></button></div>`;
 h+=vCierre();
 h+=`<button class="grande alt" onclick="A.vista()">👀 Ver cómo lo ven mis clientes</button><div class="fijo"><button class="grande${D.publicado?' hecho':''}" onclick="A.publicar()">${D.publicado?'✓ Menú publicado':'Publicar menú y avisar a mis clientes'}</button></div>`;
 return h}
const DSEM=['Jueves','Viernes','Sábado','Domingo'];
function txtCierre(){const c=D.cierre;return `Recordá: podés pedir tu semana hasta el ${c.dia.toLowerCase()} a las ${c.hora.replace(':00','')} h 🍲`}
function vCierre(){const c=D.cierre;return `<div class="sec">Cierre de pedidos<span class="ln"></span></div><div style="margin:0 16px 8px" class="chips">${DSEM.map(x=>`<button class="chip${c.dia===x?' on':''}" onclick="A.cDia('${x}')">${x}</button>`).join('')}</div>
 <div class="horaF"><span style="font-weight:700;font-size:14px">a las</span><select class="campo" style="width:110px" onchange="A.cHora(this.value)">${[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map(n=>`<option value="${n}:00"${c.hora===n+':00'?' selected':''}>${n} h</option>`).join('')}</select><span style="font-size:12.5px;color:var(--mu);font-weight:600">Después no se puede pedir.</span></div>
 <div class="fila"><div class="t">Recordatorio automático<span>Les llega 24 h y 2 h antes del cierre</span></div><button class="sw${c.auto?' on':''}" onclick="A.cAuto()" aria-label="Recordatorio automático"></button></div>
 ${c.auto?`<div style="margin:0 16px"><div class="prev"><span>ASÍ LES LLEGA</span>${txtCierre()}</div></div>`:''}`}
function vCompras(){const L=compras(),aComprar=L.reduce((s,x)=>s+x.costo,0),costoTot=L.reduce((s,x)=>s+x.costoTot,0);let ventas=0;D.P.forEach(p=>ventas+=totalCli(p));
 let h=`<div class="cajaTop"><div class="kick">Compras de la semana · 21 al 25/12 <span class="mod">Módulo opcional</span></div><div class="big">${plata(aComprar)}</div><div style="font-size:13px;font-weight:700;color:var(--mu);margin-top:4px">a comprar</div>
 <div class="leyenda" style="margin-top:10px;flex-direction:column;gap:3px"><span>Costo de ingredientes (con lo que ya tenés): ${plata(costoTot)}</span><span class="v">Margen antes de otros gastos: ${plata(ventas-costoTot)} de ${plata(ventas)} vendidos</span></div></div>
 <div class="seg">${[['lista','Lista de compras'],['recetas','Recetas y costos']].map(([k,n])=>`<button class="${S.comp===k?'on':''}" onclick="A.comp('${k}')">${n}</button>`).join('')}</div>`;
 if(S.comp==='lista'){const cats=['Carnicería','Verdulería','Almacén','Lácteos','Envases','Otros'];
  h+=`<div class="nota">Sale sola de los pedidos. Junta lo que se repite en distintas recetas y suma la merma. Tocá un ingrediente para cambiar el precio o lo que ya tenés.</div>`;
  cats.forEach(c=>{const I=L.filter(x=>(cats.includes(x.cat)?x.cat:'Otros')===c).sort((a,b)=>b.costo-a.costo);if(!I.length)return;const sc=I.reduce((s,x)=>s+x.costo,0);
   h+=`<div class="sec">${c}<span class="ln"></span><span style="text-transform:none;letter-spacing:0">${plata(sc)}</span></div>`;
   I.forEach(x=>{const cq=D.comprado[x.g]||0,ok=cq>0&&cq>=x.comprar-1e-6,falta=cq>0&&!ok;
    h+=`<div class="lc${ok?' hecho':''}"><button class="chk${ok?' on':''}" onclick="A.tilde('${x.g}')" aria-label="Comprado">${ok?'✓':''}</button><button class="t" style="text-align:left" onclick="A.ingHoja('${x.g}')"><b>${x.n}</b><span>${plata(D.ING[x.g][2])} el ${x.u==='u'?'unidad':x.u}${x.ten?' · ya tenés '+fmtQ(x.ten,x.u):''}${falta?` · <b style="color:var(--ro);display:inline;text-decoration:none">compraste ${fmtQ(cq,x.u)}, faltan ${fmtQ(x.comprar-cq,x.u)}</b>`:''}</span></button><div class="q">${fmtQ(x.comprar,x.u)}<span>${plata(x.costo)}</span></div></div>`})});
 }else{h+=`<div class="nota">Costo por porción según la receta y el precio de cada ingrediente. El margen es antes de otros gastos (gas, luz, envío). Tocá una para cambiarla.</div><button class="grande alt" style="margin-top:8px" onclick="A.nuevaRec()">+ Nueva receta</button><div style="height:10px"></div>`;
  const vis={};for(let d=0;d<5;d++)D.MENU[d].forEach((m,k)=>{const key=rk(m);vis[key]=1;const c=costoRec(key);h+=`<button class="rec" onclick="A.recHoja('${key}')"><img src="${IMG[m[1]]}"><div class="t"><b>${m[0]}</b><span>${DIAS[d][0]} · costo ${plata(c)} por porción</span></div><div class="g"><b>${plata(m[2]-c)}</b>margen</div></button>`});
  D.EXT.forEach(e=>{vis[e[1]]=1;const c=costoRec(e[1]);h+=`<button class="rec" onclick="A.recHoja('${e[1]}')"><img src="${IMG[e[1]]}" style="object-fit:contain"><div class="t"><b>${e[0]}</b><span>costo ${plata(c)} por porción</span></div><div class="g"><b>${plata(e[2]-c)}</b>margen</div></button>`});
  Object.keys(D.REC).filter(k=>!vis[k]).forEach(k=>{const c=costoRec(k);h+=`<button class="rec" onclick="A.recHoja('${k}')"><div style="width:46px;height:46px;border-radius:10px;background:#f3eadb;display:grid;place-items:center;flex:none">📒</div><div class="t"><b>${nomRec(k)}</b><span>costo ${plata(c)} por porción · sin usar esta semana</span></div></button>`})}
 return h}
function vCaja(){let tot=0,cob=0,vi=0;const deben=[];
 D.P.forEach((p,i)=>{const t=totalCli(p),f=debe(i);tot+=t;vi+=viandas(p);cob+=t-f;if(f>0)deben.push([i,f])});
 let h=`<div class="cajaTop"><div class="kick">Ventas de la semana · 21 al 25/12</div><div class="big">${plata(tot)}</div>
 <div class="barra"><i style="width:${cob/tot*100}%"></i></div><div class="leyenda"><span class="v">Cobrado ${plata(cob)}</span><span class="r">Falta ${plata(tot-cob)}</span></div></div>
 <div class="kpis"><div class="kpi"><b>${vi}</b><span>Viandas vendidas</span></div><div class="kpi"><b>${D.P.length}</b><span>Clientes esta semana</span></div></div><div class="sec">Falta cobrar<span class="ln"></span></div>`;
 if(!deben.length)h+=`<div class="vacio"><span class="serif">Cobraste todo 🎉</span>No te debe nadie esta semana.</div>`;
 deben.forEach(([i,t])=>h+=`<div class="deu${fl('d'+i)}" id="deu${i}"><div class="av" style="width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;background:${COLS[i%COLS.length]}">${ini(D.CLI[i][0])}</div><div class="t"><b>${D.CLI[i][0]}</b><span>${viandas(D.P[i])} viandas · ${D.P[i].cobrado>0?'pagó '+plata(D.P[i].cobrado):Object.keys(D.P[i].dias).length+' días'}</span></div><span class="m">${plata(t)}</span><button onclick="A.cobrarHoja(${i})">Registrar cobro</button></div>`);
 return h}
const TPL=()=>[['Menú nuevo','Ya está el menú de la semana que viene 🍲 Armá tu semana antes del '+D.cierre.dia.toLowerCase()+' a las '+D.cierre.hora.replace(':00','')+' h.'],['Cierre de pedidos',txtCierre()],['Cambio de horario','Esta semana las entregas son de 11:30 a 13:30.'],['Feriado','El viernes 1/1 no cocinamos. Felices fiestas!']];
function hoja(){if(!S.hoja)return '';let h='';const H=S.hoja;
 if(H.t==='avisos'){const T=TPL();h=`<h2>Avisos</h2><div class="sub">Les llega a tus clientes como notificación de la app.</div><label>Mandar un aviso</label><div class="chips" id="chipsAv">${T.map((t,i)=>`<button class="chip${S.tpl===i?' on':''}" onclick="A.tpl(${i})">${t[0]}</button>`).join('')}</div>
  <textarea class="campo" id="txAviso" style="margin-top:8px">${T[S.tpl][1]}</textarea><button class="grande" style="width:100%;margin:12px 0 0" onclick="A.mandarAviso()">Enviar a mis ${D.CLI.length+26} clientes</button>
  <label>Últimas novedades</label>${D.avisos.map(a=>`<div class="not"><div class="ic">${a.ic}</div><div>${a.t}<span>${a.s}</span></div></div>`).join('')}`}
 if(H.t==='editar'){const m=D.N.MENU[H.d][H.k];h=`<h2>${DIAS[H.d][0]} · ${H.k?'Más liviano':'Menú clásico'}</h2><label>Foto</label><div class="fotos" id="fotosEd">${Object.keys(IMG).filter(z=>z[0]==='p').map(z=>`<button class="${H.f===z?'on':''}" data-f="${z}" onclick="A.foto('${z}')"><img src="${IMG[z]}"></button>`).join('')}</div>
  <label>Nombre del plato</label><input class="campo" id="edN" value="${m[0].replace(/"/g,'&quot;')}"><div style="display:flex;gap:8px"><div style="flex:1"><label>Precio</label><input class="campo" id="edP" inputmode="numeric" value="${m[2]}"></div><div style="flex:1"><label>Porciones máx.</label><input class="campo" id="edC" inputmode="numeric" value="${m[3]}"></div></div>
  <label>Receta</label><select class="campo" id="edR">${recetas().map(([k,n])=>`<option value="${k}"${H.r===k?' selected':''}>${n}</option>`).join('')}</select>
  <button class="grande" style="width:100%;margin:16px 0 0" onclick="A.guardarPl()">Guardar</button>`}
 if(H.t==='cobro'){const f=debe(H.i);h=`<h2>Registrar cobro</h2><div class="sub">${D.CLI[H.i][0]} · debe ${plata(f)}</div><label>Cuánto te pagó</label><input class="campo" id="coM" inputmode="numeric" value="${f}">
  <div style="font-size:12.5px;color:var(--mu);margin-top:6px;font-weight:600">Si te pagó una parte, cambiá el monto.</div><label>Cómo te pagó</label><div class="chips" id="chipsCo">${['Efectivo','Transferencia','Mercado Pago'].map(x=>`<button class="chip${H.forma===x?' on':''}" data-x="${x}" onclick="A.forma('${x}')">${x}</button>`).join('')}</div>
  <button class="grande" style="width:100%;margin:16px 0 0" onclick="A.cobrar()">Registrar cobro</button>`}
 if(H.t==='extra'){const e=D.N.EXT[H.k];h=`<h2>${e[0]}</h2><div class="sub">Precio que se suma a la vianda.</div><label>Precio</label><input class="campo" id="exP" inputmode="numeric" value="${e[2]}"><button class="grande" style="width:100%;margin:16px 0 0" onclick="A.guardarEx()">Guardar</button>`}
 if(H.t==='ing'){const I=D.ING[H.g];h=`<h2>${I[0]}</h2><div class="sub">${I[3]}</div><div style="display:flex;gap:8px"><div style="flex:1"><label>Precio por ${I[1]==='u'?'unidad':I[1]}</label><input class="campo" id="inP" inputmode="numeric" value="${I[2]}"></div><div style="flex:1"><label>Ya tengo (${I[1]})</label><input class="campo" id="inT" inputmode="decimal" value="${(D.tengo[H.g]||0).toString().replace('.',',')}"></div></div>
  <label>Merma (%)</label><input class="campo" id="inM" inputmode="numeric" value="${I[4]}"><div style="font-size:12.5px;color:var(--mu);margin-top:6px;font-weight:600">Lo que se pierde al limpiar o cocinar. Se suma a la compra.</div><button class="grande" style="width:100%;margin:16px 0 0" onclick="A.guardarIng()">Guardar</button>`}
 if(H.t==='rec'){const r=D.REC[H.key]||{};
  h=`<h2 style="font-size:21px">${nomRec(H.key)}</h2><div class="sub">Ingredientes por porción · costo <b id="recC">${plata(costoRec(H.key))}</b></div><div style="margin-top:8px">${Object.keys(r).map(g=>{const I=D.ING[g];const u=I[1]==='kg'?'g':I[1]==='l'?'ml':'u';const v=I[1]==='u'?r[g]:Math.round(r[g]*1000);
   return `<div class="ingF"><div class="t">${I[0]}<span>${plata(I[2])} el ${I[1]==='u'?'unidad':I[1]}</span></div><input class="campo" inputmode="decimal" value="${String(v).replace('.',',')}" onchange="A.recQ('${g}',this.value)"><span style="width:22px;font-weight:700;color:var(--mu)">${u}</span><button onclick="A.recDel('${g}')" aria-label="Sacar ${I[0]}" style="width:32px;height:32px;border-radius:50%;border:1.5px solid var(--bo);color:var(--mu);font-weight:800">✕</button></div>`}).join('')}</div>
  <label>Agregar ingrediente</label><div style="display:flex;gap:8px"><select class="campo" id="recAdd" style="flex:1"><option value="">Elegí uno…</option>${Object.keys(D.ING).filter(g=>!(g in r)).sort((a,b)=>D.ING[a][0].localeCompare(D.ING[b][0])).map(g=>`<option value="${g}">${D.ING[g][0]}</option>`).join('')}<option value="__nuevo">+ Ingrediente nuevo…</option></select><button class="accion" onclick="A.recAdd()">Agregar</button></div>
  <button class="grande" style="width:100%;margin:16px 0 0" onclick="A.cerrar()">Listo</button>`}
 if(H.t==='nuevoIng'){h=`<h2>Ingrediente nuevo</h2><label>Nombre</label><input class="campo" id="niN"><div style="display:flex;gap:8px"><div style="flex:1"><label>Se compra por</label><select class="campo" id="niU"><option value="kg">kg</option><option value="l">litro</option><option value="u">unidad</option></select></div><div style="flex:1"><label>Precio</label><input class="campo" id="niP" inputmode="numeric"></div></div>
  <label>Dónde se compra</label><select class="campo" id="niC">${['Carnicería','Verdulería','Almacén','Lácteos','Envases','Otros'].map(c=>`<option>${c}</option>`).join('')}</select><button class="grande" style="width:100%;margin:16px 0 0" onclick="A.guardarNI()">Agregar a la receta</button>`}
 if(H.t==='nuevaRec'){h=`<h2>Nueva receta</h2><div class="sub">Después le cargás los ingredientes y la asignás a un plato desde Menú.</div><label>Nombre</label><input class="campo" id="nrN" placeholder="Ej: Pastel de papas"><button class="grande" style="width:100%;margin:16px 0 0" onclick="A.guardarNR()">Crear</button>`}
 if(H.t==='vista'){const N=D.N;h=`<h2>Así lo ven tus clientes</h2><div class="sub">Semana del 28/12 · ${D.publicado?'publicado':'todavía sin publicar'}</div>${DIAS.map((x,d)=>N.sin[d]?`<div class="mdia"><h3>${x[0]}</h3><div class="mpl vac" style="cursor:default;font-size:13px;font-weight:700">Cerrado</div></div>`:`<div class="mdia"><h3>${x[0]}</h3>${N.MENU[d].map((m,k)=>`<div class="plato" style="margin:0 0 8px"><img src="${IMG[m[1]]}" style="width:56px;height:56px"><div style="flex:1"><div class="tipo">${k?'Más liviano':'Menú clásico'}</div><div class="nom">${m[0]}</div><div style="font-weight:800;font-size:13px;margin-top:2px">${plata(m[2])}</div></div><span class="btnR" style="width:38px;height:38px;font-size:20px">+</span></div>`).join('')}</div>`).join('')}
  <div class="mdia"><h3>Extras</h3><div class="chips">${N.EXT.filter((e,k)=>N.exOn[k]).map(e=>`<span class="chip">${e[0]} + ${plata(e[2])}</span>`).join('')}</div></div>${N.promo?`<div class="prev" style="margin-top:12px"><span>PROMO</span>Semana completa 10% menos</div>`:''}<button class="grande" style="width:100%;margin:16px 0 0" onclick="A.cerrar()">Listo</button>`}
 return `<div class="velo${S.hojaAbre?' abre':''}" onclick="A.cerrar()"></div><div class="hoja${S.hojaAbre?' abre':''}" id="hoja"><div class="agarre" id="agarre"><div class="asa"></div></div>${h}</div>`}
function render(){
 const titulos={cocina:['Mi cocina','Semana 21 al 25/12'],pedidos:['Pedidos','Semana 21 al 25/12'],menu:['Menú','Cargá y publicá tu semana'],compras:['Compras','Recetas, costos y lista del súper'],caja:['Caja','Lo que vendiste y lo que falta cobrar']};
 const conDias=(S.tab==='cocina'||S.tab==='pedidos');
 const pendTot=delDia(S.dia).filter(z=>z.st==='pend').length;
 const v={cocina:vCocina,pedidos:vPedidos,menu:vMenu,compras:vCompras,caja:vCaja}[S.tab]();
 const hs=document.getElementById('hoja')?.scrollTop||0;
 document.getElementById('app').innerHTML=`<div class="top"><div class="logo">${LOGO}</div><div><h1>${titulos[S.tab][0]}</h1><div class="sub">${titulos[S.tab][1]}</div></div><button class="campana${fl('bell')}" onclick="A.avisos()" aria-label="Avisos">${ICON.campana}${D.noLeidos?`<span class="num">${D.noLeidos}</span>`:''}</button></div>
 ${conDias?`<div class="dias">${DIAS.map((x,i)=>{const t=totales(i);return `<button class="dia${S.dia===i?' on':''}" onclick="A.dia(${i})"><div class="n">${x[1]}</div><div class="c${i===S.dia?fl('tot'):''}">${D.sinServicio[i]?'–':t[0]+t[1]}</div><div class="l">viandas</div></button>`}).join('')}</div>`:''}
 <div class="vista${S.quieta?' quieta':''}">${v}<div class="pie-logo"><div style="width:64px;height:64px">${LOGO}</div></div><button class="reinicia" onclick="A.reiniciar()">Volver a empezar la demo</button></div>
 <nav class="tabs">${[['cocina','Cocina'],['pedidos','Pedidos'],['menu','Menú'],['compras','Compras'],['caja','Caja']].map(([k,n])=>`<button class="tab${S.tab===k?' on':''}" onclick="A.ir('${k}')">${ICON[k]}${n}${k==='pedidos'&&pendTot?`<span class="num">${pendTot}</span>`:''}</button>`).join('')}</nav>${hoja()}`;
 if(S.hoja){const el=document.getElementById('hoja');if(!S.hojaAbre)el.scrollTop=hs;arrastre(el)}
 document.body.classList.toggle('traba',!!S.hoja);
 S.quieta=true;S.hojaAbre=false;guardar();
}
function arrastre(el){const ag=document.getElementById('agarre');let y0=null,dy=0;
 ag.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;dy=0;el.style.transition='none'},{passive:true});
 ag.addEventListener('touchmove',e=>{if(y0==null)return;e.preventDefault();dy=Math.max(0,e.touches[0].clientY-y0);el.style.transform=`translate(-50%,${dy}px)`},{passive:false});
 ag.addEventListener('touchend',()=>{if(y0==null)return;y0=null;el.style.transition='transform .25s ease';if(dy>90){el.style.transform='translate(-50%,110%)';setTimeout(()=>A.cerrar(),230)}else el.style.transform='translate(-50%,0)'});}
let flashT;function flash(o){S.flash=o;clearTimeout(flashT);flashT=setTimeout(()=>{S.flash={}},800)}
let toastT;function toast(ic,t,s,deshacer,ver){document.querySelector('.toast')?.remove();const el=document.createElement('div');el.className='toast';el.innerHTML=`<div class="ic">${ic}</div><div style="min-width:0"><b>${t}</b>${s?`<span>${s}</span>`:''}</div>${deshacer?'<button>Deshacer</button>':ver?'<button>Ver</button>':''}`;
 if(deshacer)el.querySelector('button').onclick=e=>{e.stopPropagation();deshacer();el.remove()};if(ver)el.onclick=()=>{ver();el.remove()};document.body.appendChild(el);clearTimeout(toastT);toastT=setTimeout(()=>{el.classList.add('sale');setTimeout(()=>el.remove(),400)},deshacer?4200:3400)}
function anim(sel,cls,cb,ms){const el=document.querySelector(sel);if(!el){cb();return}el.classList.add(cls);setTimeout(cb,ms)}
function avisarListos(d,antes){const ahora=asignar(d).est;const nuevos=Object.keys(ahora).filter(i=>ahora[i]==='listo'&&antes[i]==='pend');
 if(nuevos.length)toast('✓',nuevos.length===1?D.CLI[nuevos[0]][0]+' pasó a Listos':nuevos.length+' pedidos pasaron a Listos','Tienen todo lo que pidieron',null,()=>{S.tab='pedidos';S.seg='listo';S.quieta=false;render()})}
const A={
 ir(t){S.tab=t;S.vistaRep=false;S.quieta=false;scrollTo({top:0});render()},
 dia(i){S.dia=i;S.quieta=false;render()},
 seg(k){S.seg=k;S.quieta=false;render()},
 prep(k,v){const d=S.dia,t=totales(d)[k],f=fijos(d)[k],antes=asignar(d).est;const nv=Math.max(f,Math.min(t,Math.min(D.prep[d][k],t)+v));
  if(v<0&&nv===D.prep[d][k]&&f>0)toast('🛵','No se puede bajar más','Esas porciones ya salieron o se entregaron');
  D.prep[d][k]=nv;if(v>0)D.P.forEach(p=>{if(p.dias[d])delete p.dias[d].hold});flash({['p'+k]:'rebota'});render();if(v>0)avisarListos(d,antes)},
 todas(k){const d=S.dia,antes=asignar(d).est;D.prep[d][k]=totales(d)[k];D.P.forEach(p=>{if(p.dias[d])delete p.dias[d].hold});flash({['p'+k]:'rebota'});render();avisarListos(d,antes)},
 abrir(i){const k=i+'-'+S.dia;S.abiertos[k]=!S.abiertos[k];render()},
 listo(i){const d=S.dia,o=D.P[i].dias[d];const {libre}=asignar(d);const v=vec(o);delete o.hold;
  // suma a lo preparado solo lo que le falta a este pedido
  const falta=v.map((x,k)=>Math.max(0,x-Math.max(0,libre[k])));anim('#ped'+i,'saleDer',()=>{falta.forEach((x,k)=>D.prep[d][k]+=x);o.prio=Date.now();render();
   toast('✓',D.CLI[i][0]+' está listo','Se sumó a lo preparado en Cocina',()=>{delete o.prio;o.hold=true;render()})},480)},
 devolver(i){const d=S.dia,o=D.P[i].dias[d];delete o.prio;o.hold=true;render();toast('↺','Volvió a Por preparar','Lo cocinado sigue en Cocina',()=>{delete o.hold;render()})},
 entregar(i){const d=S.dia,o=D.P[i].dias[d],ant=o.st;anim('#ped'+i,'saleDer',()=>{o.st='ent';minPrep(d);render();toast('✓',D.CLI[i][0]+' ya tiene su vianda','Pasó a Entregados',()=>{if(ant)o.st=ant;else delete o.st;render()})},480)},
 desentregar(i){const d=S.dia,o=D.P[i].dias[d];delete o.st;o.prio=Date.now();render();toast('↺','Volvió a Listos','')},
 reparto(){S.vistaRep=true;D.reparto.orden=null;D.reparto.ordenado=false;D.reparto.sel={};S.quieta=false;scrollTo({top:0});render()},
 salirRep(){S.vistaRep=false;S.quieta=false;render()},
 modoRep(m){D.reparto.modo=m;render()},
 vuelve(){D.reparto.vuelve=!D.reparto.vuelve;if(D.reparto.ordenado)A.ordenar(true);else render()},
 selRep(i){D.reparto.sel[i]=!D.reparto.sel[i];if(D.reparto.ordenado)A.ordenar(true);else render()},
 ordenar(silencio){const R=D.reparto,sel=(R.orden||[]).filter(i=>R.sel[i]);Object.keys(R.sel).forEach(i=>{i=+i;if(R.sel[i]&&!sel.includes(i))sel.push(i)});
  const antes=sel.map(i=>D.CLI[i][4]);const o=ordenar(antes,R.vuelve);const a=largo(antes,R.vuelve),b=largo(o,R.vuelve);
  R.orden=o.map(p=>sel.find(i=>D.CLI[i][4]===p));R.ordenado=true;S.quieta=true;flash(Object.fromEntries(R.orden.map(i=>['o'+i,'llega'])));render();
  if(!silencio)toast('🗺️','Recorrido ordenado',a-b>20?'Ahorrás '+((a-b)/1000).toLocaleString('es-AR',{maximumFractionDigits:1})+' km':'Ya estaba en el mejor orden')},
 mover(n,v){const o=D.reparto.orden;[o[n],o[n+v]]=[o[n+v],o[n]];flash({['o'+o[n+v]]:'llega'});render()},
 salir(){const d=S.dia,R=D.reparto,o=R.orden.slice();o.forEach(i=>D.P[i].dias[d].st='rep');D.salidas=D.salidas||{};D.salidas[d]={orden:o,vuelve:R.vuelve,modo:R.modo};S.vistaRep=false;S.seg='rep';S.quieta=false;render();
  toast('🛵',o.length+' pedidos en reparto','Marcalos como entregados a medida que llegás',()=>{o.forEach(i=>delete D.P[i].dias[d].st);render()})},
 nuevo(){const i=D.CLI.length;D.CLI.push(['Lucía Medina','Envío','San Martín 1033','Sin picante',9]);D.P.push({nuevo:true,cobrado:0,forma:'',dias:{0:{q:[1,1],x:[1,0,1]},1:{q:[1,0],x:[0,1,0]},2:{q:[0,1],x:[0,0,0]},3:{q:[1,0],x:[1,0,0]},4:{q:[1,0],x:[0,0,1]}}});
  D.avisos.unshift({ic:'🍲',t:'Pedido nuevo de Lucía Medina',s:'6 viandas · recién'});D.noLeidos++;D.demoHecha=true;S.dia=0;
  toast('🍲','Pedido nuevo · Lucía Medina','6 viandas · ya se sumó a tu cocina',null,()=>{S.tab='pedidos';S.seg='pend';S.dia=0;S.abiertos[i+'-0']=true;S.quieta=false;render();setTimeout(()=>document.getElementById('ped'+i)?.scrollIntoView({behavior:'smooth',block:'center'}),80)});
  flash({tot:'rebota',p0:'rebota',p1:'rebota',p2:'rebota',p4:'rebota',bell:'rebota'});render()},
 avisos(){S.hoja={t:'avisos'};S.hojaAbre=true;D.noLeidos=0;render()},
 tpl(i){S.tpl=i;document.querySelectorAll('#chipsAv .chip').forEach((b,k)=>b.classList.toggle('on',k===i));document.getElementById('txAviso').value=TPL()[i][1]},
 mandarAviso(){A.cerrar();toast('📣','Aviso enviado',`Les llegó a tus ${D.CLI.length+26} clientes`)},
 cerrar(){S.hoja=null;render()},
 copiar(){D.N={MENU:JSON.parse(JSON.stringify(D.MENU)),EXT:JSON.parse(JSON.stringify(D.EXT)),promo:D.promo,exOn:D.exOn.slice(),sin:[false,false,false,false,false]};S.quieta=false;render();toast('↻','Menú copiado','Cambiá lo que quieras y publicalo')},
 editar(d,k){S.hoja={t:'editar',d,k,f:D.N.MENU[d][k][1],r:rk(D.N.MENU[d][k])};S.hojaAbre=true;render()},
 foto(z){S.hoja.f=z;document.querySelectorAll('#fotosEd button').forEach(b=>b.classList.toggle('on',b.dataset.f===z))},
 guardarPl(){const {d,k,f}=S.hoja,m=D.N.MENU[d][k];D.N.MENU[d][k]=[document.getElementById('edN').value.trim()||m[0],f,parseInt(document.getElementById('edP').value.replace(/\D/g,''))||m[2],parseInt(document.getElementById('edC').value)||m[3],document.getElementById('edR').value];
  S.hoja=null;D.publicado=false;flash({['m'+d+k]:'cae'});render()},
 editEx(k){S.hoja={t:'extra',k};S.hojaAbre=true;render()},
 guardarEx(){const k=S.hoja.k;D.N.EXT[k][2]=parseInt(document.getElementById('exP').value.replace(/\D/g,''))||D.N.EXT[k][2];S.hoja=null;D.publicado=false;render()},
 ex(k){D.N.exOn[k]=!D.N.exOn[k];D.publicado=false;render()},
 sinS(d){D.N.sin[d]=!D.N.sin[d];D.publicado=false;render()},
 promo(){D.N.promo=!D.N.promo;D.publicado=false;render()},
 cDia(x){D.cierre.dia=x;render()},cHora(v){D.cierre.hora=v||'20:00';render()},cAuto(){D.cierre.auto=!D.cierre.auto;render()},
 publicar(){if(D.publicado)return;D.publicado=true;render();toast('📣','Menú publicado',`Avisamos a tus ${D.CLI.length+26} clientes`)},
 cobrarHoja(i){S.hoja={t:'cobro',i,forma:'Transferencia'};S.hojaAbre=true;render()},
 forma(f){S.hoja.forma=f;document.querySelectorAll('#chipsCo .chip').forEach(b=>b.classList.toggle('on',b.dataset.x===f))},
 cobrar(){const {i,forma}=S.hoja,f=debe(i),m=Math.min(f,parseInt(document.getElementById('coM').value.replace(/\D/g,''))||0);if(!m)return;const ant=D.P[i].cobrado,antF=D.P[i].forma;S.hoja=null;
  const fin=()=>{D.P[i].cobrado=(ant>=1e9?0:ant)+m;D.P[i].forma=forma;render();toast('💸','Cobraste '+plata(m),m>=f?D.CLI[i][0]+' ya pagó la semana':'Le falta '+plata(f-m),()=>{D.P[i].cobrado=ant;D.P[i].forma=antF;render()})};
  render();if(m>=f)anim('#deu'+i,'saleDer',fin,480);else{fin();flash({['d'+i]:'rebota'});render()}},
 comp(k){S.comp=k;S.quieta=false;render()},
 tilde(g){const x=compras().find(z=>z.g===g);const cq=D.comprado[g]||0;D.comprado[g]=cq>0&&cq>=x.comprar-1e-6?0:x.comprar;render()},
 recDel(g){delete D.REC[S.hoja.key][g];render()},
 recAdd(){const g=document.getElementById('recAdd').value;if(!g)return;if(g==='__nuevo'){S.hoja={t:'nuevoIng',key:S.hoja.key};render();return}const I=D.ING[g];D.REC[S.hoja.key][g]=I[1]==='u'?1:.1;render()},
 guardarNI(){const n=document.getElementById('niN').value.trim();if(!n)return;const id='i'+Date.now();D.ING[id]=[n,document.getElementById('niU').value,parseInt(document.getElementById('niP').value.replace(/\D/g,''))||0,document.getElementById('niC').value,0];const key=S.hoja.key;D.REC[key][id]=D.ING[id][1]==='u'?1:.1;S.hoja={t:'rec',key};render()},
 nuevaRec(){S.hoja={t:'nuevaRec'};S.hojaAbre=true;render()},
 guardarNR(){const n=document.getElementById('nrN').value.trim();if(!n)return;const k='r'+Date.now();D.RECN=D.RECN||{};D.RECN[k]=n;D.REC[k]={bandeja:1};S.hoja={t:'rec',key:k};render()},
 vista(){S.hoja={t:'vista'};S.hojaAbre=true;render()},
 ingHoja(g){S.hoja={t:'ing',g};S.hojaAbre=true;render()},
 guardarIng(){const g=S.hoja.g,I=D.ING[g];I[2]=parseInt(document.getElementById('inP').value.replace(/\D/g,''))||I[2];I[4]=Math.max(0,parseInt(document.getElementById('inM').value)||0);D.tengo[g]=Math.max(0,parseFloat(document.getElementById('inT').value.replace(',','.'))||0);S.hoja=null;render()},
 recHoja(key){D.REC[key]=D.REC[key]||{};S.hoja={t:'rec',key};S.hojaAbre=true;render()},
 recQ(g,v){const I=D.ING[g];let n=parseFloat(String(v).replace(',','.'))||0;if(I[1]!=='u')n=n/1000;D.REC[S.hoja.key][g]=n;document.getElementById('recC').textContent=plata(costoRec(S.hoja.key));guardar()},
 reiniciar(){try{localStorage.removeItem(CLAVE);sessionStorage.removeItem('vpDemo2')}catch(e){}D=nuevoD();S={...S,tab:'cocina',dia:0,seg:'pend',hoja:null,vistaRep:false,quieta:false};guardar();scrollTo({top:0});render()}
};
cargar();render();
if(!D.demoHecha){setTimeout(()=>{if(S.tab==='cocina'&&!D.demoHecha&&!S.hoja)A.nuevo()},2600)}
