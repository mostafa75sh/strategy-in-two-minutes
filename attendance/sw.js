/* حضور بلا ورق — Service Worker v12: يعمل التطبيق كاملاً دون إنترنت بعد أول فتح متصل.
   الشعارات مضمّنة داخل index.html نفسه، فلا يعتمد التثبيت على أي ملف صور خارجي.
   الملكية الفكرية: مصطفى شعبان، مدرسة حمزة بن عبد المطلب للبنين (5-12). */
const CACHE = "attendance-pwa-v12";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];
self.addEventListener("install", (e) => {
  /* حفظ كل ملف على حدة: فشل أي ملف لا يُفشل تثبيت التحديث كله أبداً */
  e.waitUntil(caches.open(CACHE).then((c) =>
    Promise.allSettled(CORE.map((u) => c.add(new Request(u, {cache: "reload"}))))
  ).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    /* الشبكة أولاً دون كاش HTTP حتى تصل التحديثات فوراً، والكاش عند انقطاع الإنترنت */
    e.respondWith(fetch(req, {cache: "no-store"}).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); }
      return res;
    }).catch(() => caches.match("./index.html", {ignoreSearch: true})));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  })));
});
