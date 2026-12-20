const IMG=__IMGS__;
const LOGO=`__LOGO__`;
const DIAS=[['Lunes','Lun',21],['Martes','Mar',22],['Miércoles','Mié',23],['Jueves','Jue',24],['Viernes','Vie',25]];
const COLS=['#2f6a2b','#c62828','#7a5a2b','#3c6e8f','#8a4f9e','#c0762a','#4f7d5c','#a0473a'];
// Matriz de distancias por calle (m) entre la cocina (0) y los domicilios de la demo (1-9). En producción la calcula nuestro propio servidor de rutas.
const PT=[[-26.187723,-58.169384],[-26.185993,-58.176134],[-26.189302,-58.171304],[-26.181784,-58.171222],[-26.189373,-58.163613],[-26.183759,-58.164553],[-26.182116,-58.168676],[-26.186282,-58.166106],[-26.18238,-58.171528],[-26.1844,-58.163044]];
const MAT=[[0,1103,1110,733,1070,940,1249,428,630,851],[1358,0,1017,1127,1948,1334,1643,1304,1024,1727],[831,963,0,1072,1459,1280,1589,769,970,1192],[1017,1392,1637,0,1598,985,516,954,385,1379],[848,1953,990,1582,0,829,1612,788,1479,739],[993,1615,1612,1244,1133,0,1280,451,1141,394],[980,1355,1599,451,1561,956,0,925,348,1342],[543,1646,1164,1275,642,1003,1311,0,1172,904],[1121,1488,1741,103,1701,1088,620,1057,0,1482],[1073,1694,1692,1324,1212,571,873,530,1220,0]];
const FUENTE='Carrefour online · 20/12/2026';
// Catálogo interno: [id, nombre, unidad, categoría, sinónimos, precio de referencia por unidad o null]
const CAT=[['pollo','Pechuga de pollo','kg','Carnicería','pechuga,suprema,filet de pollo',7490],['pollo_muslo','Pata y muslo de pollo','kg','Carnicería','muslo,pata muslo,cuarto trasero',5290],['pollo_entero','Pollo entero','kg','Carnicería','pollo',2989],
['picada','Carne picada','kg','Carnicería','picada,carne molida,molida',12990],['nalga','Nalga','kg','Carnicería','milanesa de carne,nalga para milanesa',17990],['cuadrada','Cuadrada','kg','Carnicería','milanesa de cuadrada',15990],['peceto','Peceto','kg','Carnicería','',18990],['vacio','Vacío','kg','Carnicería','',15490],['roastbeef','Roast beef','kg','Carnicería','rosbif,rost beef',14990],['bola_lomo','Bola de lomo','kg','Carnicería','milanesa de bola de lomo',15990],['carre','Carré de cerdo','kg','Carnicería','cerdo,bondiola,pechito',7800],
['merluza','Filet de merluza','kg','Carnicería','merluza,pescado,filete de merluza',23998],['salchicha','Salchichas','u','Carnicería','salchicha,viena,frankfurt',633],['jamon','Jamón cocido','kg','Fiambrería','jamon',31890],['chorizo','Chorizo','kg','Carnicería','',15900],
['huevo','Huevos','u','Almacén','huevo,maple',317],['papa','Papa','kg','Verdulería','papas,patata',null],['boniato','Batata','kg','Verdulería','boniato,camote',3099],['calabaza','Zapallo anco','kg','Verdulería','calabaza,zapallo,anco',1999],['zapallito','Zapallito','kg','Verdulería','zapallitos,zapallito largo,zapallito redondo',2299],['zucchini','Zucchini','kg','Verdulería','zuquini,zuchini,zucchina',null],['berenjena','Berenjena','kg','Verdulería','berenjenas',3499],
['cebolla','Cebolla','kg','Verdulería','cebollas',1489],['cebolla_morada','Cebolla morada','kg','Verdulería','',3299],['verdeo','Cebolla de verdeo','u','Verdulería','verdeo',1899],['ajo','Ajo','kg','Verdulería','ajos',7999],['tomate','Tomate','kg','Verdulería','tomates,tomate redondo',4990],['cherry','Tomate cherry','kg','Verdulería','cherrys,cherry',9990],['lechuga','Lechuga','kg','Verdulería','lechuga criolla,mantecosa',2999],['zanahoria','Zanahoria','kg','Verdulería','zanahorias',1399],
['morron','Morrón','kg','Verdulería','morron,pimiento,ají',null],['choclo','Choclo','u','Verdulería','maíz,maiz',1690],['espinaca','Espinaca','u','Verdulería','',3290],['acelga','Acelga','u','Verdulería','',1899],['brocoli','Brócoli','kg','Verdulería','brocoli,brocolí',6290],['repollo','Repollo','kg','Verdulería','col',2199],['limon','Limón','kg','Verdulería','limones',2299],['naranja','Naranja de jugo','kg','Verdulería','naranjas,naranja,jugo de naranja',1100],['manzana','Manzana','kg','Verdulería','manzanas',3299],['banana','Banana','kg','Verdulería','bananas,plátano',2499],['perejil','Perejil','u','Verdulería','',1299],['verdura','Verduras para sopa','kg','Verdulería','verdura,juliana,sopa',null],
['arroz','Arroz largo fino','kg','Almacén','arroz',2200],['integral','Arroz integral','kg','Almacén','',2500],['fideos','Fideos secos','kg','Almacén','fideo,tallarines,spaghetti,mostachol',4398],['harina','Harina 000','kg','Almacén','harina',1100],['harina0000','Harina 0000','kg','Almacén','',1400],['rallado','Pan rallado','kg','Almacén','rebozador',3000],['tomPure','Puré de tomate','kg','Almacén','pure de tomate,salsa de tomate,passata',2500],['tomLata','Tomate perita en lata','kg','Almacén','perita,tomate en lata',4250],
['aceite','Aceite de girasol','l','Almacén','aceite',4617],['oliva','Aceite de oliva','l','Almacén','oliva',23800],['azucar','Azúcar','kg','Almacén','azucar',1390],['sal','Sal fina','kg','Almacén','sal',1810],['lentejas','Lentejas','kg','Almacén','lenteja',4577],['garbanzos','Garbanzos','kg','Almacén','garbanzo',6333],['arvejas','Arvejas','kg','Almacén','arveja',4333],['choclo_lata','Choclo en lata','kg','Almacén','choclo amarillo,choclo cremoso',4500],['caldo','Caldo en cubos','u','Almacén','caldo,cubito',267],['pimenton','Pimentón','kg','Almacén','paprika',42980],['oregano','Orégano','kg','Almacén','',55960],['mayonesa','Mayonesa','kg','Almacén','mayo',6632],['polenta','Polenta','kg','Almacén','harina de maiz',2329],
['pan_hamb','Pan de hamburguesa','u','Almacén','pan hamburguesa',675],['tapas_emp','Tapas de empanada','u','Almacén','tapas,empanadas',133],['tapas_tarta','Tapas de tarta','u','Almacén','masa de tarta,pascualina',1069],['leche','Leche entera','l','Lácteos','leche',1901],['crema','Crema de leche','l','Lácteos','crema',16500],['manteca','Manteca','kg','Lácteos','mantequilla',18995],['parme','Queso rallado','kg','Lácteos','queso rallado,parmesano,reggianito',35526],['muzza','Muzzarella','kg','Lácteos','mozzarella,mozarella,muzarella',18730],['cremoso','Queso cremoso','kg','Lácteos','queso,cremoso',14990],['ricota','Ricota','kg','Lácteos','ricotta',7518],['yogur','Yogur','kg','Lácteos','yogurt',4222],['dulce_leche','Dulce de leche','kg','Lácteos','',10500],['gelatina','Gelatina','u','Almacén','',839],['flan','Flan en polvo','u','Almacén','flan',1719],
['bandeja','Bandeja descartable con tapa','u','Envases','bandeja,vianda,envase,tapper',null],['vaso','Vaso térmico con tapa','u','Envases','vaso sopa,pote sopa',null],['pote','Pote de postre','u','Envases','pote',null],['botella','Botella 500 ml','u','Envases','botella',null],['servilleta','Servilletas','u','Envases','servilleta',26],['cubiertos','Cubiertos descartables','u','Envases','cubierto,tenedor',383]];
const CATI=Object.fromEntries(CAT.map(c=>[c[0],c]));
const PROPIO={papa:1200,zucchini:2600,verdura:1500,bandeja:180,vaso:150,pote:120,botella:200};
const MERMA={pollo:10,nalga:5,merluza:5,papa:15,calabaza:15,boniato:15,zapallito:10,berenjena:10,cebolla:10,tomate:10,cherry:5,zucchini:10,verdura:15};
function ingDe(id,precioPropio){const c=CATI[id];const p=precioPropio!=null?precioPropio:c[5];return [c[1],c[2],p,c[3],MERMA[id]||0,precioPropio!=null||c[5]==null?'propio':FUENTE]}
const ING0=Object.fromEntries(['pollo','picada','nalga','merluza','salchicha','papa','calabaza','boniato','zapallito','berenjena','cebolla','tomate','cherry','lechuga','zucchini','verdura','naranja','arroz','integral','harina','rallado','tomPure','aceite','azucar','huevo','leche','parme','muzza','bandeja','vaso','pote','botella'].map(id=>[id,ingDe(id,PROPIO[id])]));
const REC0={p1:{arroz:.09,pollo:.15,parme:.015,cebolla:.03,aceite:.01,bandeja:1},p2:{harina:.06,zapallito:.08,cebolla:.04,huevo:.5,muzza:.03,integral:.08,bandeja:1},
 p3:{nalga:.18,huevo:1.5,rallado:.05,papa:.3,leche:.05,aceite:.03,bandeja:1},p4:{berenjena:.25,huevo:.5,rallado:.05,muzza:.05,tomPure:.08,calabaza:.3,aceite:.03,bandeja:1},
 p5:{harina:.12,huevo:1,picada:.12,tomPure:.15,cebolla:.05,parme:.015,bandeja:1},p6:{pollo:.18,huevo:2,rallado:.05,zapallito:.2,cebolla:.04,aceite:.03,bandeja:1},
 p7:{picada:.2,huevo:2,cebolla:.03,lechuga:.1,tomate:.08,bandeja:1},p8:{merluza:.2,boniato:.25,lechuga:.1,tomate:.08,aceite:.02,bandeja:1},
 p9:{salchicha:2,papa:.3,huevo:1,cebolla:.03,aceite:.02,bandeja:1},p10:{picada:.2,papa:.25,zucchini:.15,cherry:.06,aceite:.02,bandeja:1},
 x1:{verdura:.25,cebolla:.03,vaso:1},x2:{leche:.12,huevo:1,azucar:.04,pote:1},x3:{naranja:.6,botella:1}};
const CLI0=[['Daniela Romero','Envío','Av. 25 de Mayo 845','Sin cebolla en la ensalada',1],['Martín Benítez','Retira',''],['Lucía Ferreyra','Envío','Fontana 1220, dpto 3B','Tocar timbre 3B',2],
 ['Javier Acosta','Envío','Saavedra 560 (oficina)','Entregar antes de las 12:30',3],['Sofía Giménez','Retira',''],['Carlos Duarte','Envío','Rivadavia 1450','',4],['Valeria Núñez','Envío','Belgrano 932','',5],
 ['Pablo Sosa','Retira',''],['Mariela Ortiz','Envío','España 377','Sin sal agregada',6],['Gonzalo Ríos','Envío','Moreno 1105','',7],['Andrea Vera','Retira',''],['Federico Paz','Envío','Mitre 640 (estudio)','',8]];
const MENU0=[[['Arroz amarillo con trocitos de pechuga y parmesano','p1',6500,20],['Canastitas de verduras con arroz integral','p2',6500,15]],[['Milanesas de carne a caballo con puré de papas','p3',6500,20],['Napolitana de berenjena con puré de calabaza','p4',6500,15]],
 [['Tallarines caseros con bolognesa y parmesano','p5',6500,20],['Milanesas de pollo con revuelto de zapallitos','p6',6500,15]],[['Hamburguesas de carne al plato con omelette','p7',6500,20],['Filete de merluza con boniato y ensalada','p8',6500,15]],
 [['Fiambre alemán','p9',6500,20],['Hamburguesas al plato con papas, zucchini y cherrys','p10',6500,15]]];
const EXT0=[['Sopa','x1',1200],['Postre','x2',1500],['Jugo','x3',1000]];
const CLAVE='vc-panel-v3';
let D;
function nuevoD(modo){
 const vacio=modo==='vacio';
 const R=i=>{let x=Math.sin(i*99.13)*10000;return x-Math.floor(x)};
 const P=vacio?[]:CLI0.map((c,i)=>{const dias={};for(let d=0;d<5;d++){if(R(i*7+d)<.78){const k=R(i*3+d*5)<.55?0:1,a=[0,0];a[k]=1;if(R(i*11+d)<.22)a[1-k]+=1;dias[d]={q:a,x:[R(i+d*2)<.4?1:0,R(i*2+d)<.35?1:0,R(i*5+d*3)<.3?1:0]}}}
  return {cobrado:R(i*13)<.62?1e9:0,forma:'Transferencia',deudaAnt:0,dias}});
 if(!vacio){P[1].deudaAnt=8200;P[1].cobrado=0;P[6].deudaAnt=13000;P[6].cobrado=0}
 const PL=vacio?[]:MENU0.flat().map(m=>({id:m[1],n:m[0],f:m[1],p:m[2],c:m[3]}));
 const d={modo,CLI:vacio?[]:JSON.parse(JSON.stringify(CLI0)),P,MENU:vacio?[[null,null],[null,null],[null,null],[null,null],[null,null]]:JSON.parse(JSON.stringify(MENU0)),EXT:JSON.parse(JSON.stringify(EXT0)),
  ING:vacio?{}:JSON.parse(JSON.stringify(ING0)),REC:vacio?{}:JSON.parse(JSON.stringify(REC0)),PL,FOTOS:{},tengo:{},comprado:{},NP:[],plus:false,pagos:[],
  hist:vacio?[]:[{sem:'14 al 18/12',ventas:412300,costo:221500}],
  prep:[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],
  avisos:vacio?[]:[{ic:'🍲',t:'Pedido nuevo de Federico Paz',s:'5 viandas · hace 12 min'},{ic:'💸',t:'Daniela Romero pagó la semana',s:'Transferencia · hace 40 min'},{ic:'🍲',t:'Pedido nuevo de Andrea Vera',s:'3 viandas · ayer 21:10'}],
  noLeidos:vacio?0:1,promo:true,exOn:[true,true,true],sinServicio:[false,false,false,false,false],publicado:false,N:null,demoHecha:vacio,
  cierre:{dia:'Sábado',hora:'12:00',auto:true},reparto:{modo:'Propio',vuelve:true,sel:{},orden:null}};
 if(vacio){d.N={MENU:[[null,null],[null,null],[null,null],[null,null],[null,null]],EXT:JSON.parse(JSON.stringify(EXT0)),promo:true,exOn:[true,true,true],sin:[false,false,false,false,false]}}
 else [0,3,5].forEach(i=>{if(P[i].dias[0])P[i].dias[0].st='ent'});
 D=d;if(!vacio){const t=totales(0);d.prep[0]=[Math.round(t[0]*.75),Math.round(t[1]*.55),t[2],Math.ceil(t[3]/2),Math.round(t[4]*.6)];minPrep(0)}
 return d;
}
function cargar(){try{const s=JSON.parse(localStorage.getItem(CLAVE));if(s&&s.P){D=s;return true}}catch(e){}return false}
function guardar(){if(!D)return;try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){}}
const foto=k=>(D&&D.FOTOS&&D.FOTOS[k])||IMG[k]||'';
let S={tab:'cocina',dia:0,seg:'pend',hoja:null,hojaAbre:false,abiertos:{},flash:{},quieta:false,tpl:0,comp:'lista',vistaRep:false,mseg:'semana',semana:'act'};
const plata=n=>(n<0?'-':'')+'$'+Math.abs(Math.round(n)).toLocaleString('es-AR');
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
function totalCli(p){let s=0,v=0;for(const d in p.dias){s+=subDia(d,p.dias[d]);const o=p.dias[d];v+=o.q[0]*precioP(d,0)+o.q[1]*precioP(d,1)}return D.promo&&Object.keys(p.dias).length===5?s-v*.1:s}
function debe(i){return deudaInfo(i).total}
function steamT(){return Math.round((5*6500+5*1200)*.9)}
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
function guia(){const pl=D.PL.length>0,mn=!!(D.N&&D.N.MENU.some(dd=>dd.some(Boolean))),pub=D.publicado;
 const pasos=[[pl,'Cargá tus platos','Foto, precio y receta. La app calcula el costo.',"A.ir('menu');A.mseg('platos')"],[mn,'Armá el menú de la semana','Elegí qué cocinás cada día.',"A.ir('menu');A.mseg('semana')"],[pub,'Publicalo y compartí tu link','Tus clientes piden desde la app.',"A.ir('menu');A.mseg('semana')"]];
 return `<div class="hero" style="margin-top:12px"><div class="kick">Primeros pasos</div><div class="serif" style="font-size:24px;font-weight:700;margin-top:4px">Tu app en 3 pasos</div></div>${pasos.map((p,i)=>`<button class="paso${p[0]?' ok':''}" onclick="${p[3]}"><span class="nro">${p[0]?'✓':i+1}</span><div class="t"><b>${p[1]}</b><span>${p[2]}</span></div><span class="fl">›</span></button>`).join('')}`}
function vCocina(){
 if(!D.P.length)return guia()+`<div class="vacio" style="margin-top:20px">Cuando entren pedidos, acá vas a ver qué cocinar cada día.</div>`;
 const d=S.dia,t=totales(d),pr=D.prep[d],L=delDia(d);
 const vi=t[0]+t[1],ex=t[2]+t[3]+t[4],hv=Math.min(pr[0],t[0])+Math.min(pr[1],t[1]),hx=[2,3,4].reduce((s,k)=>s+Math.min(pr[k],t[k]),0),tot=vi+ex,hechas=hv+hx;
 const env=L.filter(z=>D.CLI[z.i][1]==='Envío').length,ret=L.length-env,porEnt=L.filter(z=>z.st!=='ent').length;
 if(D.sinServicio[d])return `<div class="vacio"><span class="serif">El ${DIAS[d][0].toLowerCase()} no cocinás</span>Lo marcaste como cerrado.</div>`;
 let h=`<div class="hero"><div class="bandejas"><img class="flota" style="--r:-8deg;left:0;top:6px" src="${foto(D.MENU[d][1][1])}"><img class="flota" style="--r:6deg;left:34px;top:0;animation-delay:-1.7s" src="${foto(D.MENU[d][0][1])}"></div>
  <div class="kick">${DIAS[d][0]} ${DIAS[d][2]} · ${L.length} pedidos</div>
  <div class="tot2"><div><b class="${fl('tot')}">${vi}</b><span>viandas</span></div><div><b class="${fl('tot')}">${ex}</b><span>extras</span></div></div>
  <div class="barra"><i style="width:${tot?hechas/tot*100:0}%"></i></div>
  <div class="faltan"><span>${hechas} de ${tot} listos</span>${tot-hechas>0?`<span>Faltan <b>${vi-hv}</b> viandas y <b>${ex-hx}</b> extras</span>`:`<span class="ok">✓ Todo listo</span>`}</div>
  <button class="entr" onclick="A.ir('pedidos')"><span>🛵 <b>${env}</b> envíos</span><span>🏠 <b>${ret}</b> retiran</span><span>📦 <b>${porEnt}</b> por entregar</span><span class="fl">›</span></button></div>`;
 h+=`<div class="sec">Platos del día<span class="ln"></span></div>`;
 D.MENU[d].forEach((m,k)=>{const n=t[k],p=Math.min(pr[k],n),ok=n>0&&p>=n;
  h+=`<div class="plato${ok?' lista':''}" style="align-items:flex-start"><img src="${foto(m[1])}"><div style="flex:1;min-width:0"><div class="tipo">${k?'Más liviano':'Menú clásico'}</div><div class="nom">${m[0]}</div>
  <div class="mini"><i style="width:${n?p/n*100:0}%"></i></div><div class="platoAcc"><span class="pr" style="margin:0">${ok?'✓ Todas listas':`Faltan ${n-p}`}${ok?'':` · <button class="todas" onclick="A.todas(${k})">Todas</button>`}</span>${stepper(k,p,n)}</div></div></div>`});
 h+=`<div class="sec">Extras<span class="ln"></span></div>`;
 D.EXT.forEach((e,j)=>{const k=j+2,n=t[k],p=Math.min(pr[k],n),ok=n>0&&p>=n;h+=`<div class="exF${ok?' lista':''}"><img src="${foto(e[1])}"><div class="t">${n===1?e[0]:e[0]+'s'}<span>${ok?'✓ Todas listas':`Faltan ${n-p} · <button class="todas" onclick="A.todas(${k})">Todas</button>`}</span></div>${stepper(k,p,n)}</div>`});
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
  <span class="pill ${pago?'pago':'debe'}">${pago?'Pagó':'Debe '+plata(debe(z.i))}</span></div>${(()=>{const di=deudaInfo(z.i);return di.antPend>0?`<div class="deudaAv">⚠️ Debe ${plata(di.antPend)} de semanas anteriores · total a cobrar ${plata(di.total)}</div>`:''})()}<ul>${it.join('')}</ul>
  ${ab?`<div class="det">${c[2]?`📍 <b>${c[2]}</b><br>`:''}${c[3]?`📝 ${c[3]}<br>`:''}${(()=>{const di=deudaInfo(z.i);return pago?'💳 Pagó todo · '+D.P[z.i].forma:`<div class="cuenta3">${di.ant?`<span>Deuda anterior</span><b>${plata(di.ant)}</b>`:''}<span>Esta semana</span><b>${plata(di.sem)}</b>${di.pag?`<span>Ya pagó</span><b>−${plata(di.pag)}</b>`:''}<span class="t">Total a cobrar</span><b class="t">${plata(di.total)}</b></div>`})()}${z.st==='listo'?`<br><button class="todas" onclick="A.devolver(${z.i})">Volver a Por preparar</button>`:''}</div>`:''}
  <div class="pie"><div><div class="total">${plata(subDia(d,o))}</div><button class="ver" onclick="A.abrir(${z.i})">${ab?'Menos':'Ver detalle'}</button></div><div class="acc2" style="margin:0 0 0 auto">${acc}</div></div></div>`}
function vPedidos(){
 if(S.vistaRep)return vReparto();
 const sw=`<div class="semSw">${[['act','Esta semana · 21–25/12'],['prox',`Próxima · 28/12${D.NP.length?' ('+D.NP.length+')':''}`]].map(([k,n])=>`<button class="${S.semana===k?'on':''}" onclick="A.semana('${k}')">${n}</button>`).join('')}</div>`;
 if(S.semana==='prox')return sw+vProx();
 const d=S.dia,L=delDia(d),cnt={pend:0,listo:0,rep:0,ent:0};L.forEach(z=>cnt[z.st]++);
 let h=sw+`<div class="seg cuatro">${[['pend','Por preparar'],['listo','Listos'],['rep','En reparto'],['ent','Entregados']].map(([k,n])=>`<button class="${S.seg===k?'on':''}" onclick="A.seg('${k}')">${n}<i>${cnt[k]}</i></button>`).join('')}</div>`;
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
function vProx(){let h=`<div class="nota" style="margin-top:12px">${D.publicado||D.NP.length?`Pedidos para la semana del 28/12. Cierra el ${D.cierre.dia.toLowerCase()} a las ${D.cierre.hora.replace(':00','')} h; ahí pasan a Cocina.`:'Cuando publiques el menú de la semana que viene, acá entran los pedidos.'}</div>`;
 if(!D.NP.length)return h+`<div class="vacio"><span class="serif">Todavía no hay pedidos</span>${D.publicado?'Les avisamos a tus clientes.':'Publicá el menú en Menú.'}</div>`;
 D.NP.forEach((x,n)=>{const ci=D.CLI.findIndex(c=>norm(c[0])===norm(x.nombre)),di=ci>=0?deudaInfo(ci):null,deu=di?di.total:0;const N=D.N||{MENU:D.MENU.map(dd=>dd.map(m=>m?m[1]:null))};
  const it=[];Object.keys(x.dias).forEach(d=>{const o=x.dias[d];const nom=k=>{if(o.n&&o.n[k])return o.n[k];const id=N.MENU[d]&&N.MENU[d][k];const p=id&&PLid(id);return p?p.n:'Plato '+(k+1)};const l=[];[0,1].forEach(k=>{if(o.q[k])l.push(o.q[k]+' '+nom(k))});EXT0.forEach((e,k)=>{if(o.x[k])l.push(o.x[k]+' '+e[0].toLowerCase())});if(l.length)it.push(`<li><b style="width:34px">${DIAS[d][1]}</b>${l.join(' · ')}</li>`)});
  h+=`<div class="ped"><div class="cab"><div class="av" style="background:${COLS[(n+3)%COLS.length]}">${ini(x.nombre)}</div><div><div class="quien">${x.nombre}${x.origen==='app'?' <span class="nuevo" style="background:var(--ve)">Desde la app</span>':''}</div><div class="como">${x.dir?'🛵 '+x.dir:'🏠 Retira'}</div></div></div>
  ${deu>0?`<div class="deudaAv">⚠️ Debe ${plata(deu)} · total a cobrar con este pedido ${plata(deu+x.total)}</div>`:''}<ul>${it.join('')}</ul><div class="pie"><div class="total">${plata(x.total)}</div></div></div>`});
 return h}
function vReparto(){const d=S.dia,R=D.reparto,L=delDia(d).filter(z=>z.st==='listo'&&D.CLI[z.i][1]==='Envío'&&D.CLI[z.i][4]);
 L.forEach(z=>{if(R.sel[z.i]===undefined)R.sel[z.i]=true});
 const sel=L.filter(z=>R.sel[z.i]).map(z=>z.i);
 let orden=(R.orden||[]).filter(i=>sel.includes(i));sel.forEach(i=>{if(!orden.includes(i))orden.push(i)});
 const pts=orden.map(i=>D.CLI[i][4]),km=(largo(pts,R.vuelve)/1000).toLocaleString('es-AR',{maximumFractionDigits:1});
 let h=`<button class="volver" onclick="A.salirRep()">‹ Pedidos</button><div class="hero" style="padding:14px 16px"><div class="kick">Reparto · ${DIAS[d][0]} <span class="mod">Plus</span></div><div class="serif" style="font-size:24px;font-weight:700;margin-top:4px">${sel.length} entregas · ${km} km</div>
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
const PLid=id=>D.PL.find(p=>p.id===id);
function vMenu(){
 let h=`<div class="seg">${[['semana','Semana que viene'],['platos','Mis platos y recetas']].map(([k,n])=>`<button class="${S.mseg===k?'on':''}" onclick="A.mseg('${k}')">${n}</button>`).join('')}</div>`;
 if(D.PL.length&&S.mseg!=='platos')h+=`<button class="armar" style="background:linear-gradient(120deg,#2a2118,#5a3e1c)" onclick="A.fotos()"><div><b>✨ Mejorar las fotos de mis platos</b><span>Tus platos como en una revista · desde ${plata(1900)} por foto</span></div><span class="fl">›</span></button>`;
 if(S.mseg==='platos')return h+vPlatos();
 const fe=d=>DIAS[d][2]+7>31?DIAS[d][2]+7-31+'/1':DIAS[d][2]+7+'/12';
 const N=D.N;
 h+=`<div class="hero" style="padding:14px 16px;margin-top:12px"><div class="kick">Menú de la semana que viene</div><div class="serif" style="font-size:24px;font-weight:700;margin-top:4px">28/12 al 1/1</div><div style="font-size:13px;color:var(--mu);font-weight:600;margin-top:4px">${N?(D.publicado?`✓ Publicado · cierra el ${D.cierre.dia.toLowerCase()} a las ${D.cierre.hora.replace(':00','')} h`:'Listo para revisar y publicar.'):'Todavía está vacío.'}</div>
 ${D.publicado?`<button class="entr" onclick="A.ir('pedidos');A.semana('prox')"><span>🧾 <b>${D.NP.length}</b> ${D.NP.length===1?'pedido':'pedidos'} para esa semana</span><span class="fl">›</span></button>`:''}</div>`;
 if(!N){h+=`<button class="grande" onclick="A.copiar()">↻ Copiar el menú de esta semana</button><div class="nota" style="text-align:center">Después cambiás solo lo que quieras.</div>`;return h+vCierre()}
 for(let d=0;d<5;d++){const no=N.sin[d];h+=`<div class="mdia"><h3>${DIAS[d][0]} <span>${fe(d)}</span><button class="noC${no?' on':''}" onclick="A.sinS(${d})">${no?'Este día no cocino ✓':'No cocino'}</button></h3>`;
  if(no){h+=`<div class="mpl vac" style="cursor:default;font-family:Manrope,sans-serif;font-size:13px;font-weight:700">Cerrado. Tus clientes no pueden pedir este día.</div></div>`;continue}
  N.MENU[d].forEach((id,k)=>{const p=id&&PLid(id);if(!p){h+=`<button class="mpl vac" onclick="A.elegir(${d},${k})">+ ${k?'Opción más liviana':'Plato del día'}</button>`;return}
   const c=costoRec(p.id);h+=`<button class="mpl${fl('m'+d+k)}" onclick="A.elegir(${d},${k})"><img src="${foto(p.f)}"><div class="t"><div class="nom">${p.n}</div><div class="pr">${plata(p.p)}${D.REC[p.id]&&Object.keys(D.REC[p.id]).length?` · <span style="color:${p.p-c<0?'var(--ro)':'var(--ve)'}">costo ${plata(c)} · margen ${plata(p.p-c)}</span>`:' · sin receta'}</div></div><span class="ed">Cambiar</span></button>`});h+=`</div>`}
 h+=`<div class="sec">Extras<span class="ln"></span></div>`;
 N.EXT.forEach((e,k)=>h+=`<div class="fila"><img src="${foto(e[1])}"><button class="t" style="text-align:left" onclick="A.editEx(${k})">${e[0]}<span>+ ${plata(e[2])} · ${Object.keys(D.REC[e[1]]||{}).length?'costo '+plata(costoRec(e[1])):'costo sin calcular'} · <u style="color:var(--ve)">cambiar precio</u></span></button><button class="sw${N.exOn[k]?' on':''}" onclick="A.ex(${k})" aria-label="Activar ${e[0]}"></button></div>`);
 h+=`<div class="sec">Promoción<span class="ln"></span></div><div class="fila"><div class="t">Semana completa 10% menos<span>Si piden los 5 días</span></div><button class="sw${N.promo?' on':''}" onclick="A.promo()" aria-label="Activar promoción"></button></div>`;
 h+=vCierre();
 h+=`<button class="grande alt" onclick="A.vista()">👀 Ver cómo lo ven mis clientes</button><button class="grande alt" onclick="A.difusion()">📣 Difundir el menú en grupos ${D.plus?'':'<span class="mod">Plus</span>'}</button><div class="fijo"><button class="grande${D.publicado?' hecho':''}" onclick="A.publicar()">${D.publicado?'✓ Menú publicado':'Publicar menú y avisar a mis clientes'}</button></div>`;
 return h}
function vPlatos(){let h=`${D.PL.length?`<button class="armar" style="background:linear-gradient(120deg,#2a2118,#5a3e1c)" onclick="A.fotos()"><div><b>✨ Mejorar las fotos de mis platos</b><span>Tus platos como en una revista · desde ${plata(1900)} por foto</span></div><span class="fl">›</span></button>`:''}<div class="nota" style="margin-top:12px">Cargá cada plato una vez, con su foto, precio y receta. Después lo elegís para el día que quieras y la app calcula el costo y la lista de compras.</div><button class="grande" onclick="A.plato()">+ Cargar un plato nuevo</button><div style="height:12px"></div>`;
 if(!D.PL.length)h+=`<div class="vacio"><span class="serif">Todavía no cargaste platos</span>Empezá por el que más vendés.</div>`;
 D.PL.forEach(p=>{const r=D.REC[p.id]||{},n=Object.keys(r).length,c=costoRec(p.id);h+=`<button class="rec" onclick="A.plato('${p.id}')">${p.f&&foto(p.f)?`<img src="${foto(p.f)}">`:`<div style="width:46px;height:46px;border-radius:10px;background:#f3eadb;display:grid;place-items:center;flex:none">🍽️</div>`}<div class="t"><b>${p.n}</b><span>${plata(p.p)} · ${n?n+' ingredientes · costo '+plata(c):'<span style="color:var(--ro)">falta la receta</span>'}</span></div>${n?`<div class="g"><b>${plata(p.p-c)}</b>margen</div>`:''}</button>`});
 h+=`<div class="sec">Extras<span class="ln"></span></div>`;
 D.EXT.forEach(e=>{const c=costoRec(e[1]),n=Object.keys(D.REC[e[1]]||{}).length;h+=`<button class="rec" onclick="A.plato('${e[1]}',1)"><img src="${foto(e[1])}" style="object-fit:contain"><div class="t"><b>${e[0]}</b><span>${plata(e[2])} · ${n?'costo '+plata(c):'<span style="color:var(--ro)">falta la receta</span>'}</span></div>${n?`<div class="g"><b>${plata(e[2]-c)}</b>margen</div>`:''}</button>`});
 return h}
const DSEM=['Jueves','Viernes','Sábado','Domingo'];
function txtCierre(){const c=D.cierre;return `Recordá: podés pedir tu semana hasta el ${c.dia.toLowerCase()} a las ${c.hora.replace(':00','')} h 🍲`}
function vCierre(){const c=D.cierre;return `<div class="sec">Cierre de pedidos<span class="ln"></span></div><div style="margin:0 16px 8px" class="chips">${DSEM.map(x=>`<button class="chip${c.dia===x?' on':''}" onclick="A.cDia('${x}')">${x}</button>`).join('')}</div>
 <div class="horaF"><span style="font-weight:700;font-size:14px">a las</span><select class="campo" style="width:110px" onchange="A.cHora(this.value)">${[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map(n=>`<option value="${n}:00"${c.hora===n+':00'?' selected':''}>${n} h</option>`).join('')}</select><span style="font-size:12.5px;color:var(--mu);font-weight:600">Después no se puede pedir.</span></div>
 <div class="fila"><div class="t">Recordatorio automático<span>Les llega 24 h y 2 h antes del cierre</span></div><button class="sw${c.auto?' on':''}" onclick="A.cAuto()" aria-label="Recordatorio automático"></button></div>
 ${c.auto?`<div style="margin:0 16px"><div class="prev"><span>ASÍ LES LLEGA</span>${txtCierre()}</div></div>`:''}`}
function vCompras(){if(!D.plus)return vPlusTeaser('compras');
 const L=compras(),aComprar=L.reduce((s,x)=>s+x.costo,0),costoTot=L.reduce((s,x)=>s+x.costoTot,0);let ventas=0;D.P.forEach(p=>ventas+=totalCli(p));
 let h=`<div class="cajaTop"><div class="kick">Compras de la semana · 21 al 25/12</div><div class="big">${plata(aComprar)}</div><div style="font-size:13px;font-weight:700;color:var(--mu);margin-top:4px">a comprar</div>
 <div class="leyenda" style="margin-top:10px;flex-direction:column;gap:3px"><span>Costo de ingredientes (con lo que ya tenés): ${plata(costoTot)}</span><span class="v">Margen antes de otros gastos: ${plata(ventas-costoTot)} de ${plata(ventas)} vendidos</span></div></div>`;
 if(!L.length)return h+`<div class="vacio"><span class="serif">Sin compras todavía</span>La lista sale sola de los pedidos y las recetas de tus platos.</div>`;
 const cats=['Carnicería','Fiambrería','Verdulería','Almacén','Lácteos','Envases','Otros'];
 const sinR=[...new Set(D.MENU.flat().filter(Boolean).map(m=>rk(m)).concat(D.EXT.map(e=>e[1])).filter(k=>!Object.keys(D.REC[k]||{}).length))];
 if(sinR.length)h+=`<div class="deudaAv" style="margin:10px 16px 0;background:#fff3d6;color:#8a5a00">${sinR.length} ${sinR.length===1?'plato no tiene':'platos no tienen'} receta: el costo y la lista no están completos.</div>`;
 h+=`<div class="nota">Sale sola de los pedidos y las recetas (Menú › Mis platos). Junta lo que se repite y suma la merma. Tocá un ingrediente para cambiar el precio o lo que ya tenés.</div>`;
 cats.forEach(c=>{const I=L.filter(x=>(cats.includes(x.cat)?x.cat:'Otros')===c).sort((a,b)=>b.costo-a.costo);if(!I.length)return;const sc=I.reduce((s,x)=>s+x.costo,0);
  h+=`<div class="sec">${c}<span class="ln"></span><span style="text-transform:none;letter-spacing:0">${plata(sc)}</span></div>`;
  I.forEach(x=>{const cq=D.comprado[x.g]||0,ok=cq>0&&cq>=x.comprar-1e-6,falta=cq>0&&!ok;
   h+=`<div class="lc${ok?' hecho':''}"><button class="chk${ok?' on':''}" onclick="A.tilde('${x.g}')" aria-label="Comprado">${ok?'✓':''}</button><button class="t" style="text-align:left" onclick="A.ingHoja('${x.g}')"><b>${x.n}</b><span>${plata(D.ING[x.g][2])} el ${x.u==='u'?'unidad':x.u}${x.ten?' · ya tenés '+fmtQ(x.ten,x.u):''}${falta?` · <b style="color:var(--ro);display:inline;text-decoration:none">compraste ${fmtQ(cq,x.u)}, faltan ${fmtQ(x.comprar-cq,x.u)}</b>`:''}</span></button><div class="q">${fmtQ(x.comprar,x.u)}<span>${plata(x.costo)}</span></div></div>`})});
 if(D.hist.length){h+=`<div class="sec">Semanas anteriores<span class="ln"></span></div>`+D.hist.map(w=>`<div class="fila"><div class="t">${w.sem}<span>Vendiste ${plata(w.ventas)} · ingredientes ${plata(w.costo)} (precios de esa semana)</span></div><b style="color:var(--ve)">${plata(w.ventas-w.costo)}</b></div>`).join('')}
 return h}
const PLUS_PRECIO=8900;
function vPlusTeaser(q){return `<div class="hero" style="margin-top:12px"><div class="kick">Plan Plus</div><div class="serif" style="font-size:24px;font-weight:700;margin-top:4px">${q==='compras'?'La lista del súper se arma sola':'Más funciones'}</div><div class="nota" style="margin:6px 0 0">${q==='compras'?'Con tus pedidos y las recetas de tus platos, la app junta todo lo que tenés que comprar, con cantidades, merma y costo.':''}</div></div>${plusBeneficios()}<button class="grande" onclick="A.plusHoja()">Conocer Plus · ${plata(PLUS_PRECIO)} por mes</button>`}
function plusBeneficios(){return `<div style="margin:12px 16px 0">${[['🛒','Lista de compras automática','Según los pedidos y tus recetas, con merma y lo que ya tenés'],['🛵','Reparto ordenado','Recorrido más corto, Google Maps por tramos y un WhatsApp para el cadete'],['📣','Difusión en grupos','Tu menú listo para mandar a grupos y estados']].map(b=>`<div class="not"><div class="ic">${b[0]}</div><div><b>${b[1]}</b><span>${b[2]}</span></div></div>`).join('')}</div>`}
function vCaja(){let tot=0,cob=0,vi=0;const deben=[];
 let ant=0;D.P.forEach((p,i)=>{const t=totalCli(p),di=deudaInfo(i);tot+=t;vi+=viandas(p);cob+=Math.min(t,Math.max(0,di.pag-di.ant));ant+=di.antPend;if(di.total>0)deben.push([i,di.total])});
 let h=`<div class="cajaTop"><div class="kick">Ventas de la semana · 21 al 25/12</div><div class="big">${plata(tot)}</div>
 <div class="barra"><i style="width:${tot?cob/tot*100:0}%"></i></div><div class="leyenda"><span class="v">Cobrado ${plata(cob)}</span><span class="r">Falta ${plata(tot-cob)}</span></div></div>
 <div class="kpis"><div class="kpi"><b>${vi}</b><span>Viandas vendidas</span></div><div class="kpi"><b>${D.P.length}</b><span>Clientes esta semana</span></div></div>${ant?`<div class="deudaAv" style="margin:10px 16px 0">Además te deben ${plata(ant)} de semanas anteriores</div>`:''}<div class="sec">Falta cobrar<span class="ln"></span></div>`;
 if(!deben.length)h+=`<div class="vacio"><span class="serif">Cobraste todo 🎉</span>No te debe nadie esta semana.</div>`;
 deben.forEach(([i,t])=>h+=`<div class="deu${fl('d'+i)}" id="deu${i}"><div class="av" style="width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;background:${COLS[i%COLS.length]}">${ini(D.CLI[i][0])}</div><div class="t"><b>${D.CLI[i][0]}</b><span>${(()=>{const di=deudaInfo(i);return di.antPend?`<b style="color:var(--ro)">incluye ${plata(di.antPend)} de antes</b>`:'de esta semana'})()}</span></div><span class="m">${plata(t)}</span><button onclick="A.cobrarHoja(${i})">Registrar cobro</button></div>`);
 return h}
const TPL=()=>[['Menú nuevo','Ya está el menú de la semana que viene 🍲 Armá tu semana antes del '+D.cierre.dia.toLowerCase()+' a las '+D.cierre.hora.replace(':00','')+' h.'],['Cierre de pedidos',txtCierre()],['Cambio de horario','Esta semana las entregas son de 11:30 a 13:30.'],['Feriado','El viernes 1/1 no cocinamos. Felices fiestas!']];
function hoja(){if(!S.hoja)return '';let h='';const H=S.hoja;
 if(H.t==='avisos'){const T=TPL();h=`<h2>Avisos</h2><div class="sub">Les llega a tus clientes como notificación de la app.</div><label>Mandar un aviso</label><div class="chips" id="chipsAv">${T.map((t,i)=>`<button class="chip${S.tpl===i?' on':''}" onclick="A.tpl(${i})">${t[0]}</button>`).join('')}</div>
  <textarea class="campo" id="txAviso" style="margin-top:8px">${T[S.tpl][1]}</textarea><button class="grande" style="width:100%;margin:12px 0 0" onclick="A.mandarAviso()">Enviar a mis ${D.CLI.length+26} clientes</button>
  <label>Últimas novedades</label>${D.avisos.map(a=>`<div class="not"><div class="ic">${a.ic}</div><div>${a.t}<span>${a.s}</span></div></div>`).join('')}`}
 if(H.t==='editar'){const m=D.N.MENU[H.d][H.k];h=`<h2>${DIAS[H.d][0]} · ${H.k?'Más liviano':'Menú clásico'}</h2><label>Foto</label><div class="fotos" id="fotosEd">${Object.keys(IMG).filter(z=>z[0]==='p').map(z=>`<button class="${H.f===z?'on':''}" data-f="${z}" onclick="A.foto('${z}')"><img src="${foto(z)}"></button>`).join('')}</div>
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
 if(H.t==='vista'){const N=D.N;h=`<h2>Así lo ven tus clientes</h2><div class="sub">Semana del 28/12 · ${D.publicado?'publicado':'todavía sin publicar'}</div>${DIAS.map((x,d)=>N.sin[d]?`<div class="mdia"><h3>${x[0]}</h3><div class="mpl vac" style="cursor:default;font-size:13px;font-weight:700">Cerrado</div></div>`:`<div class="mdia"><h3>${x[0]}</h3>${N.MENU[d].map(id=>id&&PLid(id)).map((p,k)=>p?`<div class="plato" style="margin:0 0 8px">${p.f&&foto(p.f)?`<img src="${foto(p.f)}" style="width:56px;height:56px">`:''}<div style="flex:1"><div class="tipo">${k?'Más liviano':'Menú clásico'}</div><div class="nom">${p.n}</div><div style="font-weight:800;font-size:13px;margin-top:2px">${plata(p.p)}</div></div><span class="btnR" style="width:38px;height:38px;font-size:20px">+</span></div>`:'').join('')}</div>`).join('')}
  <div class="mdia"><h3>Extras</h3><div class="chips">${N.EXT.filter((e,k)=>N.exOn[k]).map(e=>`<span class="chip">${e[0]} + ${plata(e[2])}</span>`).join('')}</div></div>${N.promo?`<div class="prev" style="margin-top:12px"><span>PROMO</span>Semana completa 10% menos</div>`:''}<button class="grande" style="width:100%;margin:16px 0 0" onclick="A.cerrar()">Listo</button>`}
 if(H.t==='elegir'){const N=D.N,act=N.MENU[H.d][H.k];h=`<h2>${DIAS[H.d][0]} · ${H.k?'opción más liviana':'plato del día'}</h2><div class="sub">Elegí uno de tus platos.</div><div style="margin-top:10px">${D.PL.map(p=>`<button class="rec${p.id===act?' sel':''}" style="width:100%;margin:0 0 8px" onclick="A.ponerPlato('${p.id}')">${p.f?`<img src="${foto(p.f)}">`:''}<div class="t"><b>${p.n}</b><span>${plata(p.p)}</span></div>${p.id===act?'<span class="chk on">✓</span>':''}</button>`).join('')}</div>
  <button class="grande alt" style="width:100%;margin:6px 0 0" onclick="A.plato(null,0,{d:${H.d},k:${H.k}})">+ Cargar un plato nuevo</button>${act?`<button class="grande alt" style="width:100%;margin:8px 0 0;color:var(--ro);border-color:var(--ro)" onclick="A.ponerPlato(null)">Dejar vacío</button>`:''}`}
 if(H.t==='plato'){const fotos=[...(D.modo==='vacio'?[]:Object.keys(IMG).filter(z=>z[0]==='p')),...Object.keys(D.FOTOS||{})];
  h=`<h2>${H.ext?H.n:H.id?'Editar plato':'Plato nuevo'}</h2><div class="sub">${H.ext?'Receta por porción':'Foto, nombre, precio y receta. Lo cargás una vez.'}</div>
  ${H.ext?'':`<label>Foto</label><div class="fotos" id="fotosEd"><button class="subir" onclick="document.getElementById('upF').click()" aria-label="Subir foto">📷<span>Subir</span></button>${fotos.map(z=>`<button class="${H.f===z?'on':''}" data-f="${z}" onclick="A.fotoSel('${z}')"><img src="${foto(z)}"></button>`).join('')}</div><input type="file" id="upF" accept="image/*" style="display:none" onchange="A.subirFoto(this)">
  <label>Nombre del plato</label><input class="campo" id="plN" value="${(H.n||'').replace(/"/g,'&quot;')}" placeholder="Ej: Milanesa con puré">
  <div style="display:flex;gap:8px"><div style="flex:1"><label>Precio de venta</label><input class="campo" id="plP" inputmode="numeric" value="${H.p||''}" placeholder="6500" oninput="A.pintarRec()"></div><div style="flex:1"><label>Porciones máx.</label><input class="campo" id="plC" inputmode="numeric" value="${H.c||20}"></div></div>`}
  <label>Ingredientes por porción</label><div id="recL"></div>
  <div class="buscaI"><input class="campo" id="ingQ" placeholder="Escribí un ingrediente (ej: pechuga, papa)" autocomplete="off" oninput="A.buscar(this.value)"><div id="sug"></div></div>
  <button class="grande" style="width:100%;margin:16px 0 0" onclick="A.guardarPlato()">Guardar</button>`}
 if(H.t==='fotos'){const n=H.n||0,tot=fotoTotal(H);const hist=D.pagos.filter(p=>p.tipo==='fotos');h=`<h2>Mejorá las fotos de tus platos</h2><div class="sub">Mandanos la foto como la sacás vos y te la devolvemos lista para la app y las redes.</div>
  <div class="antdes">${[['a1','p1'],['a4','p4'],['a5','p5']].map(([x,y])=>`<div class="par"><div><img src="${foto(x)}"><span>Antes</span></div><div><img src="${foto(y)}" class="desp"><span>Después</span></div></div>`).join('')}</div>
  <label>Elegí</label>${FOTO_PACKS.map(p=>`<button class="opc${H.pack===p[0]?' on':''}" onclick="A.fotoPack('${p[0]}')"><div><b>${p[1]}</b><span>${p[2]}</span></div><b>${plata(p[3])}</b></button>`).join('')}
  <div class="opc${H.pack==='sueltas'?' on':''}" onclick="A.fotoPack('sueltas')"><div><b>Fotos sueltas</b><span>Para platos nuevos · ${plata(1900)} cada una</span></div><div class="step"><button class="m" onclick="event.stopPropagation();A.fotoN(-1)">−</button><b>${n}</b><button class="p" onclick="event.stopPropagation();A.fotoN(1)">+</button></div></div>
  <div class="totF"><span>Total</span><b>${plata(tot)}</b></div><button class="grande" style="width:100%;margin:12px 0 0" onclick="A.pagar('fotos')" ${tot?'':'disabled'}>Pagar ${plata(tot)}</button>
  ${hist.length?`<label>Mis pedidos de fotos</label>${hist.map(p=>`<div class="not"><div class="ic">📸</div><div><b>${p.nro||'Pendiente'} · ${p.desc||'Fotos'}</b><span>${plata(p.monto)} · ${p.estado==='aprobado'?'Pagado · esperando tus fotos originales':'Transferencia a confirmar'}</span></div></div>`).join('')}`:''}`}
 if(H.t==='pago'){h=`<h2>Pagar</h2><div class="sub">${H.concepto}</div><div class="totF" style="margin-top:12px"><span>Total</span><b>${plata(H.monto)}</b></div>
  ${H.estado==='procesando'?`<div class="vacio"><span class="spin"></span>Esperando la confirmación del pago…</div>`:H.estado==='alias'?`<div class="prev" style="margin-top:12px"><span>TRANSFERÍ A ESTE ALIAS</span><b style="font-size:17px">ALIAS.DE.EJEMPLO</b><br>En la app real va el alias del negocio</div><div class="nota" style="margin:8px 0 0">Cuando veamos la transferencia lo confirmamos y se habilita. Puede tardar unas horas.</div><button class="grande" style="width:100%;margin:12px 0 0" onclick="A.yaTransferi()">Ya transferí</button>`:
  `<button class="grande mp" style="width:100%;margin:14px 0 0" onclick="A.pagoMP()">Pagar con Mercado Pago</button><div class="nota" style="margin:6px 0 0;text-align:center">Tarjeta, débito o dinero en cuenta. Se confirma al instante.</div><button class="grande alt" style="width:100%;margin:12px 0 0" onclick="A.pagoAlias()">Prefiero transferir</button><div class="nota" style="margin:10px 0 0;text-align:center">Demo: no se cobra nada.</div>`}`}
 if(H.t==='fotosOK'){const msg=H.msg;h=`<h2>Pago aprobado ✓</h2><div class="sub">Pedido <b>${H.nro}</b></div><div class="prev" style="margin-top:12px;white-space:pre-line">${msg}</div>
  <div class="nota" style="margin:10px 0 0">1. Copiá el pedido. 2. Abrí Instagram: se abre nuestro chat. 3. Pegá el mensaje y mandanos las fotos originales de tus platos.</div>
  <button class="grande" style="width:100%;margin:12px 0 0" onclick="A.copiarPedido()">📋 Copiar pedido</button><a class="grande alt" style="display:block;text-align:center;text-decoration:none;margin:10px 0 0;width:100%" href="https://ig.me/m/webs.emprendedores" target="_blank" rel="noopener">Abrir Instagram</a>`}
 if(H.t==='plus'){h=`<h2>Plan Plus</h2><div class="sub">${H.motivo||'Más herramientas para tu negocio.'}</div>${plusBeneficios().replace('margin:12px 16px 0','margin:8px 0 0')}<div class="totF" style="margin-top:12px"><span>Por mes</span><b>${plata(PLUS_PRECIO)}</b></div><div class="nota" style="margin:4px 0 0">Tus pedidos, la cocina y las entregas siguen funcionando igual sin Plus.</div><button class="grande" style="width:100%;margin:12px 0 0" onclick="A.pagar('plus')">Contratar Plus</button>`}
 if(H.t==='difusion'){h=`<h2>Difundir el menú</h2><div class="sub">Para grupos de WhatsApp, estados y tus redes.</div><textarea class="campo" id="txDif" style="margin-top:12px;min-height:220px">${txtDifusion()}</textarea>
  <a class="grande" style="display:block;text-align:center;text-decoration:none;width:100%;margin:12px 0 0" href="https://wa.me/?text=${encodeURIComponent(txtDifusion())}" target="_blank" rel="noopener">💬 Mandar a grupos de WhatsApp</a><button class="grande alt" style="width:100%;margin:10px 0 0" onclick="A.copiarDif()">📋 Copiar texto</button>`}
 return `<div class="velo${S.hojaAbre?' abre':''}" onclick="A.cerrar()"></div><div class="hoja${S.hojaAbre?' abre':''}" id="hoja"><div class="agarre" id="agarre"><div class="asa"></div></div>${h}</div>`}

const FOTO_PACKS=[['p5','Pack 5 fotos','Para arrancar con tu menú',6900],['p10','Pack 10 fotos + 1 video','Menú completo y un video para redes',11900]];
function fotoTotal(H){if(H.pack==='sueltas')return (H.n||0)*1900;const p=FOTO_PACKS.find(x=>x[0]===H.pack);return p?p[3]:0}
function fotoDesc(H){if(H.pack==='sueltas')return (H.n||0)+' foto'+((H.n||0)===1?'':'s')+' suelta'+((H.n||0)===1?'':'s');const p=FOTO_PACKS.find(x=>x[0]===H.pack);return p?p[1]:''}
function txtDifusion(){const N=D.N;if(!N)return '';const L=[];DIAS.forEach((x,d)=>{if(N.sin[d]){L.push(`*${x[0]}*: no hay servicio`);return}const ps=N.MENU[d].map(id=>id&&PLid(id)).filter(Boolean);if(ps.length)L.push(`*${x[0]}*: ${ps.map(p=>p.n).join(' / ')}`)});
 return `🍲 Menú de la semana que viene (28/12 al 1/1)\n\n${L.join('\n')}\n\nExtras: ${N.EXT.filter((e,k)=>N.exOn[k]).map(e=>e[0].toLowerCase()).join(', ')}\n${N.promo?'Semana completa: 10% menos\n':''}\nPedí hasta el ${D.cierre.dia.toLowerCase()} a las ${D.cierre.hora.replace(':00','')} h en nuestra app:\n${location.origin}/prueba-viandas/`}
const norm=t=>(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]/g,' ').trim();
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return m[b.length]}
function puntaje(q,txt){if(q.includes(' ')){const ws=q.split(' ').filter(w=>w.length>=3);const sc=[puntaje1(q,txt),...ws.map(w=>puntaje1(w,txt)+1)];return Math.min(...sc)}return puntaje1(q,txt)}
function puntaje1(q,txt){const n=norm(txt);if(!q)return 9;if(n===q)return 0;if(n.startsWith(q))return 1;const ws=n.split(' ');if(ws.some(w=>w.startsWith(q)))return 2;if(n.includes(q))return 3;
 const tol=q.length>=7?2:q.length>=4?1:0;if(tol&&ws.some(w=>lev(q,w.slice(0,q.length+1))<=tol||lev(q,w)<=tol))return 4;return 9}
function buscarIng(qs){const q=norm(qs);if(!q)return[];const out=[];
 Object.keys(D.ING).forEach(g=>{const p=puntaje(q,D.ING[g][0]);if(p<9)out.push({g,n:D.ING[g][0],p:p-0.5,mio:1})});
 CAT.forEach(c=>{if(D.ING[c[0]])return;const p=Math.min(puntaje(q,c[1]),...(c[4]?c[4].split(','):[]).map(x=>puntaje(q,x)+0.2));if(p<9)out.push({g:c[0],n:c[1],p,cat:c})});
 return out.sort((a,b)=>a.p-b.p).slice(0,6)}
function pintarRec(){const H=S.hoja;if(!H||H.t!=='plato')return;const el=document.getElementById('recL');if(!el)return;const r=H.rec;let c=0;
 const rows=Object.keys(r).map(g=>{const I=D.ING[g];if(!I)return '';const u=I[1]==='kg'?'g':I[1]==='l'?'ml':'u';const v=I[1]==='u'?r[g]:Math.round(r[g]*1000);const cc=r[g]*I[2]*(1+I[4]/100);c+=cc;
  return `<div class="ingF"><div class="t">${I[0]}<span>${plata(I[2])} el ${I[1]==='u'?'unidad':I[1]} · ${I[5]&&I[5]!=='propio'?'ref. '+I[5]:'precio propio'}</span></div><input class="campo" inputmode="decimal" value="${String(v).replace('.',',')}" onchange="A.recQ('${g}',this.value)"><span style="width:24px;font-weight:700;color:var(--mu)">${u}</span><button onclick="A.recDel('${g}')" aria-label="Sacar ${I[0]}" class="x">✕</button></div>`}).join('');
 const pv=H.ext?H.precio:parseInt((document.getElementById('plP')||{}).value||H.p||0)||0;
 el.innerHTML=(rows||`<div class="nota" style="margin:0 0 6px">Sumá los ingredientes de una porción. La app calcula el costo y arma la lista de compras.</div>`)+(rows?`<div class="totF"><span>Costo por porción</span><b>${plata(c)}</b></div>${pv?`<div class="nota" style="margin:2px 0 0;text-align:right;color:var(--ve)">Margen ${plata(pv-c)} por vianda (antes de otros gastos)</div>`:''}`:'')}
function pintarSug(){const H=S.hoja,el=document.getElementById('sug');if(!el)return;if(H.conf){const c=H.conf;
  el.innerHTML=`<div class="confI"><b>${c.n}</b><span>${c.cat} · se compra por ${c.u==='u'?'unidad':c.u}</span>${c.precio!=null?`<div class="ref">Precio de referencia: <b>${plata(c.precio)}</b> el ${c.u==='u'?'unidad':c.u}<small>${FUENTE}</small></div><button class="accion" style="margin:8px 0 0;width:100%" onclick="A.confIng(true)">Usar este precio</button>`:'<div class="ref">Sin precio de referencia: poné el tuyo.</div>'}
  <div style="display:flex;gap:8px;margin-top:8px"><input class="campo" id="miP" inputmode="numeric" placeholder="Mi precio por ${c.u==='u'?'unidad':c.u}"><button class="accion sec2" onclick="A.confIng(false)">Usar el mío</button></div>
  ${c.nuevo?`<div style="display:flex;gap:8px;margin-top:8px"><select class="campo" id="nuU">${['kg','l','u'].map(u=>`<option value="${u}"${u===c.u?' selected':''}>${u==='u'?'unidad':u==='l'?'litro':'kg'}</option>`).join('')}</select><select class="campo" id="nuC">${['Carnicería','Verdulería','Almacén','Lácteos','Envases','Otros'].map(x=>`<option${x===c.cat?' selected':''}>${x}</option>`).join('')}</select></div>`:''}</div>`;return}
 const q=(document.getElementById('ingQ')||{}).value||'';if(!q.trim()){el.innerHTML='';return}const L=buscarIng(q);
 el.innerHTML=L.map((x,i)=>`<button class="sugI" onclick="A.elegirIng(${i})"><b>${x.n}</b><span>${x.mio?'en tus ingredientes':x.cat[5]!=null?'catálogo · ref. '+plata(x.cat[5])+' el '+(x.cat[2]==='u'?'unidad':x.cat[2]):'catálogo'}</span></button>`).join('')+`<button class="sugI nuevo" onclick="A.elegirIng(-1)"><b>+ Crear «${q.trim()}»</b><span>Ingrediente nuevo</span></button>`;S._sug=L}
function deudaInfo(i){const p=D.P[i],ant=p.deudaAnt||0,sem=totalCli(p),pag=Math.min(p.cobrado,ant+sem);return {ant,sem,pag,total:Math.max(0,Math.round(ant+sem-pag)),antPend:Math.max(0,ant-pag)}}
function importarApp(){let L=[];try{L=JSON.parse(localStorage.getItem('vc-app-pedidos')||'[]')}catch(e){}const firma=x=>x.nombre+'|'+JSON.stringify(x.dias)+'|'+x.total;const nuevos=L.filter(x=>!D.NP.some(y=>y.t===x.t||firma(y)===firma(x)));if(!nuevos.length)return;
 nuevos.forEach(x=>{x.origen='app';D.NP.unshift(x)});D.avisos.unshift({ic:'🍲',t:'Pedido nuevo de '+nuevos[0].nombre,s:'Semana 28/12 · desde la app · recién'});D.noLeidos++;
 render();toast('🍲','Pedido nuevo · '+nuevos[0].nombre,'Para la semana 28/12 · desde la app',null,()=>{S.tab='pedidos';S.semana='prox';S.quieta=false;render()})}
function bienvenida(){document.getElementById('app').innerHTML=`<div class="bienv"><div style="width:150px;height:150px;margin:0 auto">${LOGO}</div><h1 class="serif">Panel del viandero</h1><p>Así se ve tu negocio desde adentro: pedidos, cocina, menú, cobros y reparto.</p>
 <button class="grande" style="width:100%;margin:22px 0 0" onclick="A.empezar('demo')">Ver la demo con pedidos</button><button class="grande alt" style="width:100%;margin:10px 0 0" onclick="A.empezar('vacio')">Empezar como viandero nuevo</button><p class="nota" style="margin:10px 0 0;text-align:center">La segunda opción arranca vacía, como la recibe cada viandero, con una guía.</p></div>`;document.body.classList.remove('traba')}
function render(){
 if(!D)return bienvenida();
 const titulos={cocina:['Mi cocina','Semana 21 al 25/12'],pedidos:['Pedidos','Semana 21 al 25/12'],menu:['Menú','Cargá y publicá tu semana'],compras:['Compras','Lista del súper y costos'],caja:['Caja','Lo que vendiste y lo que falta cobrar']};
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
 reiniciar(){try{localStorage.removeItem(CLAVE);sessionStorage.removeItem('vpDemo2')}catch(e){}D=nuevoD();S={...S,tab:'cocina',dia:0,seg:'pend',hoja:null,vistaRep:false,quieta:false};guardar();scrollTo({top:0});render()},
 empezar(m){D=nuevoD(m);S={...S,tab:m==='vacio'?'menu':'cocina',mseg:m==='vacio'?'platos':'semana',dia:0,seg:'pend',hoja:null,vistaRep:false,quieta:false,semana:'act'};guardar();scrollTo({top:0});render();
  if(m!=='vacio')setTimeout(()=>{if(S.tab==='cocina'&&!D.demoHecha&&!S.hoja)A.nuevo()},2600)},
 reiniciar(){try{localStorage.removeItem(CLAVE)}catch(e){}D=null;S={...S,hoja:null,quieta:false};scrollTo({top:0});render()},
 pintarRec(){pintarRec()},
 mseg(k){S.mseg=k;S.quieta=false;render()},
 semana(k){S.semana=k;S.quieta=false;render()},
 copiar(){D.N={MENU:D.MENU.map(dd=>dd.map(m=>m?m[1]:null)),EXT:JSON.parse(JSON.stringify(D.EXT)),promo:D.promo,exOn:D.exOn.slice(),sin:[false,false,false,false,false]};S.quieta=false;render();toast('↻','Menú copiado','Cambiá lo que quieras y publicalo')},
 elegir(d,k){if(!D.N)A.copiar();S.hoja={t:'elegir',d,k};S.hojaAbre=true;render()},
 ponerPlato(id){const {d,k}=S.hoja;D.N.MENU[d][k]=id;D.publicado=false;S.hoja=null;flash({['m'+d+k]:'cae'});render()},
 plato(id,ext,destino){let H;if(ext){const e=D.EXT.find(e=>e[1]===id);H={t:'plato',id,ext:1,n:e[0],precio:e[2],rec:JSON.parse(JSON.stringify(D.REC[id]||{}))}}
  else{const p=id&&PLid(id);H={t:'plato',id:p?p.id:null,n:p?p.n:'',f:p?p.f:'',p:p?p.p:'',c:p?p.c:20,rec:JSON.parse(JSON.stringify(p?D.REC[p.id]||{}:{})),destino}}
  S.hoja=H;S.hojaAbre=true;render();pintarRec()},
 fotoSel(z){S.hoja.f=z;document.querySelectorAll('#fotosEd button[data-f]').forEach(b=>b.classList.toggle('on',b.dataset.f===z))},
 subirFoto(inp){const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,420/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  const id='u'+Date.now();D.FOTOS=D.FOTOS||{};D.FOTOS[id]=c.toDataURL('image/jpeg',.82);const H=S.hoja;H.f=id;H.n=document.getElementById('plN').value;H.p=document.getElementById('plP').value;H.c=document.getElementById('plC').value;render();pintarRec()};im.src=r.result};r.readAsDataURL(f)},
 buscar(v){S.hoja.conf=null;pintarSug()},
 elegirIng(i){const H=S.hoja,q=document.getElementById('ingQ').value.trim();if(i<0){H.conf={nuevo:1,n:q.charAt(0).toUpperCase()+q.slice(1),u:'kg',cat:'Almacén',precio:null};pintarSug();return}
  const x=S._sug[i];if(x.mio){A.addIng(x.g);return}const c=x.cat;H.conf={g:c[0],n:c[1],u:c[2],cat:c[3],precio:c[5]};pintarSug()},
 confIng(ref){const H=S.hoja,c=H.conf,mio=parseInt((document.getElementById('miP').value||'').replace(/\D/g,''));if(!ref&&!mio){document.getElementById('miP').focus();return}
  let g=c.g;if(c.nuevo){g='i'+Date.now();c.u=document.getElementById('nuU').value;c.cat=document.getElementById('nuC').value}
  D.ING[g]=[c.n,c.u,ref?c.precio:mio,c.cat,MERMA[g]||0,ref?FUENTE:'propio'];H.conf=null;A.addIng(g)},
 addIng(g){const H=S.hoja,I=D.ING[g];if(!(g in H.rec))H.rec[g]=I[1]==='u'?1:.1;document.getElementById('ingQ').value='';pintarSug();pintarRec();guardar()},
 recQ(g,v){const H=S.hoja,I=D.ING[g];let n=parseFloat(String(v).replace(',','.'))||0;if(I[1]!=='u')n=n/1000;H.rec[g]=n;pintarRec()},
 recDel(g){delete S.hoja.rec[g];pintarRec()},
 guardarPlato(){const H=S.hoja;if(H.ext){D.REC[H.id]=H.rec;S.hoja=null;render();toast('✓','Receta guardada','Costo '+plata(costoRec(H.id))+' por porción');return}
  const n=document.getElementById('plN').value.trim(),p=parseInt(document.getElementById('plP').value.replace(/\D/g,''))||0,c=parseInt(document.getElementById('plC').value)||20;
  if(!n){document.getElementById('plN').focus();return}if(!p){document.getElementById('plP').focus();return}
  let id=H.id;if(id){Object.assign(PLid(id),{n,p,c,f:H.f})}else{id='pl'+Date.now();D.PL.push({id,n,p,c,f:H.f||''})}D.REC[id]=H.rec;
  if(H.destino){if(!D.N)A.copiar();D.N.MENU[H.destino.d][H.destino.k]=id;D.publicado=false}
  S.hoja=null;render();toast('✓',H.id?'Plato actualizado':'Plato cargado',Object.keys(H.rec).length?'Costo '+plata(costoRec(id))+' · margen '+plata(p-costoRec(id)):'Podés sumarle la receta cuando quieras')},
 fotos(){S.hoja={t:'fotos',pack:'p5',n:0};S.hojaAbre=true;render()},
 fotoPack(p){S.hoja.pack=p;if(p==='sueltas'&&!S.hoja.n)S.hoja.n=1;render()},
 fotoN(v){S.hoja.pack='sueltas';S.hoja.n=Math.max(0,(S.hoja.n||0)+v);render()},
 pagar(tipo){const H=S.hoja;if(tipo==='fotos')S.hoja={t:'pago',tipo,monto:fotoTotal(H),concepto:fotoDesc(H)+' · fotos mejoradas',desc:fotoDesc(H)};else S.hoja={t:'pago',tipo,monto:PLUS_PRECIO,concepto:'Plan Plus · 1 mes'};render()},
 pagoMP(){S.hoja.estado='procesando';render();setTimeout(()=>{const H=S.hoja;if(!H||H.t!=='pago')return;A.aprobado(H)},1600)},
 pagoAlias(){S.hoja.estado='alias';render()},
 yaTransferi(){const H=S.hoja;S.hoja=null;D.pagos.push({tipo:H.tipo,monto:H.monto,estado:'a confirmar',medio:'Transferencia',desc:H.desc,nro:H.tipo==='fotos'?'F-'+(1000+Math.floor(Math.random()*9000)):null});render();toast('🕐','Transferencia a confirmar','Lo habilitamos cuando la veamos acreditada')},
 aprobado(H){const reg={tipo:H.tipo,monto:H.monto,estado:'aprobado',medio:'Mercado Pago',desc:H.desc};D.pagos.push(reg);
  if(H.tipo==='plus'){D.plus=true;S.hoja=null;render();toast('⭐','Plus activado','Ya podés usar reparto, compras y difusión');if(S.trasPlus){const f=S.trasPlus;S.trasPlus=null;setTimeout(f,400)}return}
  const nro='F-'+(1000+Math.floor(Math.random()*9000));reg.nro=nro;guardar();const msg=`Hola! Soy de ${'Viandas Caseras'}.\nPedido ${nro}: ${H.desc} (${plata(H.monto)}, pagado con Mercado Pago).\nLes mando las fotos originales de mis platos.`;
  S.hoja={t:'fotosOK',nro,msg};render()},
 copiarPedido(){try{navigator.clipboard.writeText(S.hoja.msg)}catch(e){}toast('📋','Pedido copiado','Ahora abrí Instagram y pegalo')},
 plusHoja(motivo){S.hoja={t:'plus',motivo};S.hojaAbre=true;render()},
 difusion(){if(!D.plus){S.trasPlus=()=>A.difusion();return A.plusHoja('Difundí tu menú en grupos con un toque.')}if(!D.N)A.copiar();S.hoja={t:'difusion'};S.hojaAbre=true;render()},
 copiarDif(){try{navigator.clipboard.writeText(document.getElementById('txDif').value)}catch(e){}toast('📋','Texto copiado','Pegalo en tus grupos o estados')},
 reparto(){if(!D.plus){S.trasPlus=()=>A.reparto();return A.plusHoja('Armá el reparto ordenado por cercanía, para vos o tu cadete.')}S.vistaRep=true;D.reparto.orden=null;D.reparto.ordenado=false;D.reparto.sel={};S.quieta=false;scrollTo({top:0});render()},
 publicar(){if(D.publicado)return;if(!D.N||!D.N.MENU.some(dd=>dd.some(Boolean))){toast('⚠️','Falta el menú','Elegí al menos un plato');return}D.publicado=true;render();toast('📣','Menú publicado',D.CLI.length?`Avisamos a tus ${D.CLI.length+26} clientes`:'Ya podés compartir tu link con tus clientes');
  if(D.modo!=='vacio'&&!D.NP.some(x=>x.origen==='demo'))setTimeout(()=>{D.NP.push({t:Date.now(),origen:'demo',nombre:'Martín Benítez',dir:'',dias:{0:{q:[1,0],x:[0,0,1]},1:{q:[0,1],x:[0,0,0]},2:{q:[1,0],x:[1,0,0]}},total:21700},{t:Date.now()+1,origen:'demo',nombre:'Federico Paz',dir:'Mitre 640 (estudio)',dias:{0:{q:[1,0],x:[1,0,0]},1:{q:[1,0],x:[1,0,0]},2:{q:[1,0],x:[1,0,0]},3:{q:[1,0],x:[1,0,0]},4:{q:[1,0],x:[1,0,0]}},total:steamT()});
   D.avisos.unshift({ic:'🍲',t:'2 pedidos para la semana 28/12',s:'recién'});D.noLeidos++;render();toast('🍲','2 pedidos para la semana que viene','Martín Benítez y Federico Paz',null,()=>{S.tab='pedidos';S.semana='prox';S.quieta=false;render()})},3500)}
};
if(cargar()){render();if(!D.demoHecha)setTimeout(()=>{if(S.tab==='cocina'&&!D.demoHecha&&!S.hoja)A.nuevo()},2600)}else render();
addEventListener('storage',e=>{if(e.key==='vc-app-pedidos'&&D)importarApp()});addEventListener('focus',()=>{if(D)importarApp()});setTimeout(()=>{if(D)importarApp()},900);
