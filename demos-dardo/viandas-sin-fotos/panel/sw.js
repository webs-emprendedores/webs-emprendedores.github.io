/* SERVICE WORKER DE ESTA CARPETA (21/11): panel de configuración. Muestra la notificación que manda /api/push y, al tocarla, abre ESTA pantalla
   (si el aviso trae otra dirección, igual abre la de esta carpeta: el panel nunca abre la página del cliente y al revés). No guarda nada en caché. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => { let m = {}; try{ m = e.data ? e.data.json() : {}; }catch(x){ m = {title: 'Aviso', body: e.data ? e.data.text() : ''}; } m = m.data || m;
  e.waitUntil(self.registration.showNotification(m.title || 'Aviso', {body: m.body || '', icon: 'img/icon-panel-192.png', tag: 'wep-' + Date.now(), data: {url: m.url || ''}})); });
self.addEventListener('notificationclick', e => { e.notification.close(); const S = self.registration.scope; let u = S;
  try{ const x = new URL((e.notification.data && e.notification.data.url) || S, S); if(x.href.split('#')[0] === S || x.href.split('#')[0] === S + 'index.html') u = x.href; }catch(err){}
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => { const c = l.find(x => x.url.split('#')[0].replace(/index\.html$/, '') === S); return c ? c.focus().then(w => w && w.navigate(u)) : self.clients.openWindow(u); })); });
