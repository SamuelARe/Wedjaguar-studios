var V="wedjaguar-v2";
var ASSETS=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png",
"web/estilos.css","web/app.js","web/fuentes/saira-latin-wdth-normal.woff2","web/img/logo.webp","web/img/logo-horizontal.webp",
"web/img/dulce-capa.webp","web/img/cancha-urbana.webp","web/img/entutienda.webp","web/img/entutienda-inicio.webp","web/img/sportfit.webp"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(ASSETS.map(function(a){return new Request(a,{cache:"reload"});}));}));self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}));self.clients.claim();});
// Imágenes y fuentes: primero la caché. Página, estilos y código: primero la red, para que siempre vayan juntos.
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 if(/\.(png|webp|woff2)$/.test(u.pathname)){e.respondWith(caches.match(r).then(function(h){return h||fetch(r);}));return;}
 var clave=r.mode==="navigate"?"index.html":r;
 e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(clave,cp);});}return res;}).catch(function(){return caches.match(clave);}));});
