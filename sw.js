// 存一份在手机里，没有网也能打开
const V='ty-f7f7a06c67',A='ty-sound-1572b9d3',CORE=['./','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ty-')&&k!=V&&k!=A).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const snd=u.pathname.includes('/a/'),nav=e.request.mode=='navigate',key=nav?new Request(new URL('./',self.registration.scope)):e.request;
 e.respondWith(caches.open(snd?A:V).then(async c=>{const hit=await c.match(key,{ignoreSearch:true}),get=()=>fetch(nav?key:e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});
  if(hit){if(nav)e.waitUntil(get().catch(()=>{}));return hit}return get()}))});
