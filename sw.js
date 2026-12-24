const CACHE='sk-phone-b890f0f880',FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sk-phone-')&&n!==CACHE&&n!=='sk-phone-fonts').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 // the page: the newest one when there is a signal, the saved one when there is not
 if(q.mode==='navigate')return e.respondWith(fetch(q.url,{cache:'no-cache'}).catch(()=>caches.match('./index.html')));
 // the lettering is kept too, so it looks the same with no signal
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>{const c=r.clone();caches.open('sk-phone-fonts').then(x=>x.put(q,c));return r})));
 if(u.origin===location.origin)e.respondWith(caches.match(q).then(r=>r||fetch(q)));
});
