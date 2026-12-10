var V='bimbel-v4',F=['./','./index.html','./css/style.css?v=4','./js/config.js?v=4','./js/app.js?v=4','./manifest.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return; /* API GAS & CDN tidak pernah di-cache SW */
e.respondWith(caches.match(e.request).then(function(h){var n=fetch(e.request).then(function(r){if(r.ok)caches.open(V).then(function(c){c.put(e.request,r.clone())});return r}).catch(function(){return h});return h||n}))});
