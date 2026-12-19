/* تثبيت وعمل دون إنترنت — parents-council-v14-images-only-remember
   إصلاح الكاش: الصفحات تُجلب من الشبكة دون كاش HTTP عند الاتصال، وعند تفعيل
   نسخة جديدة تُحدَّث الصفحات المفتوحة مرة واحدة تلقائياً حتى لا تبقى واجهة قديمة. */
const CACHE="parents-council-v14-images-only-remember";
const VERSION="14";
const CORE=["./","./index.html","./committees.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./icon-180.png","./assets/school-logo.webp","./assets/vision-logo.webp","./assets/cover.webp","./assets/kufi.woff2","./assets/sansar.woff2","./assets/sansar-bold.woff2"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(cache=>Promise.all(CORE.map(path=>
    fetch(new Request(path,{cache:"no-store"})).then(r=>{
      if(!r.ok) throw new Error(path+" "+r.status);
      return cache.put(path,r);
    })
  ))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    const hadOld=keys.some(k=>k!==CACHE);
    await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
    if(hadOld){
      const clients=await self.clients.matchAll({type:"window",includeUncontrolled:true});
      await Promise.all(clients.map(client=>{
        try{
          const url=new URL(client.url);
          if(url.searchParams.get("pcv")===VERSION) return;
          url.searchParams.set("pcv",VERSION);
          return client.navigate(url.href);
        }catch(err){}
      }));
    }
  })());
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.hostname.endsWith("workers.dev")||url.pathname.includes("/api/"))return;
  if(url.pathname.includes("/assets/")){
    e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{
      const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;
    })));
    return;
  }
  e.respondWith(fetch(new Request(e.request,{cache:"no-store"})).then(r=>{
    const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})
    .then(m=>m||caches.match("./index.html"))));
});
