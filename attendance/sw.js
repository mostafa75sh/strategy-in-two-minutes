/* حضور بلا ورق — Service Worker v17: فتح فوري من الذاكرة وتحديث في الخلفية.
   إصلاح ERR_FAILED: لا نمرر طلب التنقل نفسه إلى fetch مع cache:no-store
   (يرفضه المتصفح فيفشل فتح الصفحة)، ولا نترك أي طلب دون رد احتياطي.
   الملكية الفكرية: مصطفى شعبان، مدرسة حمزة بن عبد المطلب للبنين (5-12). */
const CACHE = "attendance-pwa-v18";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./school-logo.jpg", "./vision-logo.jpg",
  "./lib-qrcode.js", "./lib-jsqr.js", "./lib-xlsx.js",
  "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) =>
    Promise.allSettled(CORE.map((u) => c.add(new Request(u, {cache: "reload"}))))
  ).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()).catch(() => self.clients.claim()));
});
self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});
function refreshIndex() {
  return fetch("./index.html", {cache: "no-cache"}).then((res) => {
    if (res && res.ok) {
      const copy = res.clone();
      return caches.open(CACHE).then((c) => c.put("./index.html", copy)).then(() => res);
    }
    return res;
  }).catch(() => null);
}
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    /* الذاكرة أولاً: تفتح الصفحة فوراً، والتحديث يصل في الخلفية للفتحة التالية */
    e.respondWith(
      caches.match("./index.html", {ignoreSearch: true}).then((hit) => {
        const net = refreshIndex();
        if (hit) { e.waitUntil(net.catch(() => null)); return hit; }
        return net.then((res) => res || caches.match("./", {ignoreSearch: true}))
          .then((res) => res || new Response("<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><body style=\"font-family:system-ui;text-align:center;padding:40px\"><h2>حضور بلا ورق</h2><p>تعذّر التحميل الآن — تحقق من الإنترنت ثم أعد المحاولة.</p><button onclick=\"location.reload()\">إعادة المحاولة</button></body></html>",
            {status: 200, headers: {"Content-Type": "text/html; charset=utf-8"}}));
      }).catch(() => refreshIndex().then((res) => res || new Response("حضور بلا ورق", {status: 200, headers: {"Content-Type": "text/html; charset=utf-8"}})))
    );
    return;
  }
  e.respondWith(
    caches.match(req, {ignoreSearch: true}).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
        return res;
      });
    }).catch(() => new Response("", {status: 504}))
  );
});
