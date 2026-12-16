// Offline support. Pages and app code: network first (so updates show at once), cache as fallback.
// Icons and fonts: cache first.
const C='questlog-v17',SHELL=['./','index.html','terms.html','privacy.html','guidelines.html','legal.css','app.js','firebase-config.js','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),same=u.origin==location.origin;
 if(e.request.method!='GET'||(!same&&!u.hostname.endsWith('gstatic.com')&&u.hostname!='fonts.googleapis.com'))return;
 const fresh=same&&(e.request.mode=='navigate'||/\.(html|js|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/'));
 e.respondWith(caches.open(C).then(async c=>{
  if(fresh){try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)c.put(e.request,r.clone());return r}
   catch(err){return (await c.match(e.request,{ignoreSearch:true}))||(e.request.mode=='navigate'?c.match('index.html'):Response.error())}}
  const hit=await c.match(e.request);if(hit)return hit;
  const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))});
