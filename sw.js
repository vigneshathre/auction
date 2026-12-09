var C="auction-v3";
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(["./","index.html","manifest.webmanifest","IMG_5998.png","IMG_5999.png"].map(function(u){return fetch(u,{cache:"reload"}).then(function(r){return c.put(u,r)}).catch(function(){})}))}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;
var same=new URL(r.url).origin===location.origin;
function store(n){var k=n.clone();caches.open(C).then(function(c){c.put(r,k)});return n}
if(same){e.respondWith(fetch(r.url,{cache:"reload",credentials:"same-origin"}).then(store).catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}))}
else{e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(store)}))}});
