PROPUESTA — Viandas: demo genérica, solicitud de app, rebranding, fotos y suscripción (20/12/2026)

QUÉ YA EXISTE (se conserva)
- App de pedidos del cliente y panel del viandero (Cocina, Pedidos, Menú, Compras, Caja), con modo demo y modo "viandero nuevo".
- Recetas y catálogo de ingredientes, costo y margen.
- Promo de fotos en Menú: antes/después, packs, pago con Mercado Pago (simulado), número F-xxxx, "Copiar pedido", "Abrir Instagram", historial "Mis pedidos de fotos".
- Plus con bloqueo en reparto, difusión y compras, y pago (simulado).
- Datos de la demo en el navegador de cada visitante (no se mezclan visitantes).
- Servidor real de las apps (Apps Script) con prueba de 14 días y suscripción por Mercado Pago, ya usado en otras apps.

QUÉ CAMBIA
1. Reel: cierre sin "7 días"; CTA "Escribinos VIANDAS por Instagram y te mandamos la demo."
2. Demo: se publica en Netlify, miwebsapp.netlify.app/vianderos/ (hoy está en GitHub Pages). Logo genérico "Viandas" (hoy "Viandas Caseras"). Menos datos de ejemplo.
3. En la demo se bloquean: subir fotos propias, cambiar logo, compartir link operativo (el botón muestra la invitación a pedir la app). La app del cliente queda simulada dentro de la demo.
4. "Subir foto" en el editor de plato: hoy abre la galería directo; pasa a mostrar primero la oferta de fotos encima del formulario (sin perder datos). En la demo, solo la oferta (nunca la galería).
5. Packs de foto en el momento de subir: "No, gracias. Usar mi foto" / Mejorar una foto / Pack 5 / Pack 10.
6. Contratación de servicios unificada (fotos y rebranding) con el mismo flujo y un solo seguimiento "Mis pedidos de servicios".
7. Prueba gratis: 7 → 14 días en todos los textos.

QUÉ ES NUEVO
- Botón fijo "Quiero mi app gratis por 14 días" (+ texto) en la demo → nombre del viandero y del emprendimiento → mensaje listo → "Copiar solicitud" y "Abrir Instagram" (ig.me/m/webs.emprendedores).
- Logo genérico en dos versiones: ANTES (casero) y DESPUÉS (rediseño) con animación corta.
- Ventana de logo: en la demo, "Para usar tu propio logo, solicitá tu app funcional por 14 días sin cargo" + antes/después animado + botones Pedir mi app / Conocer el rediseño. En la app personalizada: antes/después + "Usar mi logo actual" / "Quiero renovar mi logo" (con precio). Después de entregado: "Rebranding realizado" y "Solicitar otro rediseño (nuevo costo)".
- Suscripción (etapas B y C): elegir base Mensual/Semestral (obligatoria) + Plus opcionales cada uno Mensual/Semestral, total y un solo pago; aviso 3 días antes; pantalla de renovación con base fija, Plus por vencer tildados, el resto destildados; vencida la base: 7 días solo para terminar pedidos ya recibidos y cobrar.
- Las etapas B y C viven en la plantilla real (servidor), no en la demo. En la demo se puede mostrar una vista previa de la pantalla de planes, sin cobrar.

PRECIOS (lo aprobado en DECISIONES VIGENTES vs lo del pedido)
- Rebranding = "Logo nuevo o rediseño" aprobado: $24.900, 2 propuestas, 2 rondas de correcciones; extras se cotizan aparte. Animación del logo aprobada aparte: $14.900 por única vez.
- Pack 5 fotos $6.900 y pack 10 fotos + 1 video $11.900: aprobados. "Mejorar una foto" suelta: no tiene precio aprobado (en el panel figura $1.900, propuesta nuestra).
- App base emprendedores $9.900/mes y $49.500/6 meses: aprobados.
- Plus: en DECISIONES está aprobado "Plus de gestión" $9.900 cada 6 meses (viandas: cuánto cocinar y qué comprar). El pedido dice Plus $4.900/mes y $24.500/6 meses (que era una propuesta nuestra del panel). Hay que elegir uno.
- Contenido del Plus: el pedido y ChatGPT dicen reparto + compras automáticas + difusión; recetas y avisos en la base.

PROPUESTA PARA LOS PUNTOS PENDIENTES (13)
a. Precio del rebranding: $24.900 ya aprobado. Opción combo rebranding + animación del logo $34.900 (en vez de $39.800) → decide Dardo.
b. Semestral: se pagan 5 meses y se reciben 6, como el resto del catálogo.
c. Pack 10: incluye 1 video (aprobado).
d. Contratar durante la prueba: los días gratis que quedan se respetan; el período pago arranca al terminar la prueba (no se pierden días).
e. Plus a mitad de período: no se prorratea; el Plus se cobra desde hoy hasta la próxima fecha de vencimiento de la base, a precio diario redondeado a $100, para que base y Plus venzan el mismo día. Alternativa más simple: el Plus arranca en la próxima renovación (sin cobro parcial).
f. Sincronizar vencimientos: una sola fecha de corte por cuenta (la de la base). Un Plus semestral contratado con base mensual vence a los 6 meses desde su fecha; en cada renovación de la base se muestra tildado solo si vence en ese corte.
g. Vence la base con Plus semestral vigente: el Plus queda congelado (no corre su plazo) mientras la base no esté paga; al renovar sigue con los días que le quedaban.
h. Después de los 7 días: la app queda en pausa (los clientes ven "Volvemos pronto"), los datos se guardan 90 días, y al pagar vuelve tal cual. Pasados 90 días se avisa antes de borrar.

ORDEN DE TRABAJO PROPUESTO
1. Ya (sin depender de precios): reel nuevo cierre; logo Viandas antes/después + animación; demo /vianderos con bloqueos, botón de solicitud y ventanas de fotos/logo; publicar en Netlify en una sola subida.
2. Cuando Dardo apruebe precios y reglas: suscripción, renovación y vencimiento en la plantilla real con servidor, y pruebas.

ACORDADO CON CHATGPT (20/12 13:20)
- e: prorrateo diario hasta el corte. f: un corte mensual por cuenta. g: Plus congelado y vencimiento recalculado. h: operaciones bloqueadas, datos visibles y exportables 90 días, aviso antes de borrar.
- d: contratando base + Plus durante la prueba: un solo pago ese día, el Plus se habilita ya sin costo hasta el fin de la prueba, y base y Plus arrancan juntos al terminar los 14 días.
- Renovar antes no pierde días. Formularios guardados si sale a pagar o a Instagram. Después del rebranding se puede seguir cargando un logo propio sin costo. Demo: todo simulado.
- Mercado Pago real: verificación desde el servidor, sin cobros duplicados, pagos pendientes y rechazados.
