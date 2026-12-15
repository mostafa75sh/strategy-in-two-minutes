/* تثبيت وعمل دون إنترنت — nasim-lima-v3 */
const CACHE="nasim-lima-v3";
const CORE=["./","./index.html","./manifest.webmanifest","./hero.jpg","./poster.jpg",
"./poster-cover.jpg","./poster-holes.jpg","./poster-clay.jpg","./poster-gap.jpg","./poster-shutter.jpg","./poster-frame.jpg",
"./icon-192.png","./icon-512.png","./icon-maskable-512.png","./icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(/\.mp4($|\?)/.test(e.request.url))return; /* الفيديو يُبث مباشرة ولا يدخل الكاش حتى لا يتعطل */
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match("./index.html"))));
});
