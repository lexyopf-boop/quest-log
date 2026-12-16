// Offline support. Pages and app code: network first (so updates show at once), cache as fallback.
// Icons and fonts: cache first.
const C='questlog-v18',SHELL=['./','index.html','terms.html','privacy.html','guidelines.html','terms-cs.html','privacy-cs.html','guidelines-cs.html','legal.css','app.js','firebase-config.js','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C&&k!='questlog-state').map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),same=u.origin==location.origin;
 if(e.request.method!='GET'||(!same&&!u.hostname.endsWith('gstatic.com')&&u.hostname!='fonts.googleapis.com'))return;
 const fresh=same&&(e.request.mode=='navigate'||/\.(html|js|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/'));
 e.respondWith(caches.open(C).then(async c=>{
  if(fresh){try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)c.put(e.request,r.clone());return r}
   catch(err){return (await c.match(e.request,{ignoreSearch:true}))||(e.request.mode=='navigate'?c.match('index.html'):Response.error())}}
  const hit=await c.match(e.request);if(hit)return hit;
  const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))});
// Daily reminder (Android Chrome with the app installed; the browser decides when this runs).
self.addEventListener('periodicsync',e=>{if(e.tag!='questlog-remind')return;e.waitUntil((async()=>{
 const c=await caches.open('questlog-state'),r=await c.match('/__state');if(!r)return;const st=await r.json();if(!st.on)return;
 const d=new Date(),k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(d.getHours()<st.h||st.last==k)return;
 const left=st.date==k?st.left:st.total;if(!left)return;const body=st.date==k?st.mLeft:st.mTotal;st.last=k;await c.put('/__state',new Response(JSON.stringify(st)));
 await self.registration.showNotification('Quest log',{body:body||'Quest log',icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'questlog-remind'})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws)if('focus' in w)return w.focus();return clients.openWindow('./')}))});
