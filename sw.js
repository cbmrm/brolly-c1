// Funciona sin conexión. Solo toca cachés que empiezan por «brolly-c1-».
const V='brolly-c1-app-1',AU='brolly-c1-audio-1';
const CORE=['./','index.html','manifest.webmanifest','css/app.css',...['app','ai','art','audio','core','ex','exam','files','home','pics','profile','run','sets','talk','ui','views','write'].map(x=>`js/${x}.js`),...['bank','diagnostic','listening','reading-mock','reading-practice','speaking','tips','writing'].map(x=>`content/${x}.js`),'fonts/figtree-latin-wght-normal.woff2','fonts/figtree-latin-ext-wght-normal.woff2','img/icon-180.png','img/icon-192.png','img/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('brolly-c1-')&&k!==V&&k!==AU).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/audio/'))return e.respondWith(caches.open(AU).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const r=await fetch(u.pathname);if(r.status===200)c.put(u.pathname,r.clone());return r}));
 // La app: primero la red, para recibir cambios; si falla o tarda más de 3 s, la copia guardada
 e.respondWith(caches.open(V).then(async c=>{const k=e.request.mode==='navigate'?'./':e.request,h=await c.match(k,{ignoreSearch:true});const net=fetch(e.request).then(r=>{if(r.status===200)c.put(k,r.clone());return r});if(!h)return net;return Promise.race([net.catch(()=>h),new Promise(r=>setTimeout(()=>r(h),3000))])}))});
