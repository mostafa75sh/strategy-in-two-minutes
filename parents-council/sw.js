/* تثبيت وعمل دون إنترنت — parents-council-v9-event-title-image */
const CACHE="parents-council-v9-event-title-image";
const CORE=["./","./index.html","./committees.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./icon-180.png","./assets/school-logo.webp","./assets/vision-logo.webp","./assets/cover.webp","./assets/kufi.woff2","./assets/sansar.woff2","./assets/sansar-bold.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  // API الخادم المركزي: شبكة فقط، والتخزين المحلي للأعمال في IndexedDB داخل الصفحة
  if(url.hostname.endsWith("workers.dev")||url.pathname.includes("/api/"))return;
  // مكتبات المعالجة (JSZip/PDF.js): كاش أولاً لتعمل الرفعات دون إنترنت بعد أول استخدام
  // الأصول الثابتة (صور/خطوط/فيديو): كاش أولاً لسرعة الظهور والعمل دون إنترنت
  if(url.pathname.includes("/assets/")||url.hostname==="cdnjs.cloudflare.com"){
    e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;})));
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match("./index.html"))));
});
