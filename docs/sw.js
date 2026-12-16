// Offline support: serve the app shell from cache, refresh it in the background.
const C='questlog-v1',SHELL=['./','index.html','app.js','firebase-config.js','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||(u.origin!=location.origin&&!u.hostname.endsWith('gstatic.com')&&u.hostname!='fonts.googleapis.com'))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:u.origin==location.origin});
  const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit||(e.request.mode=='navigate'?c.match('index.html'):Response.error()));
  return hit||net}))});
