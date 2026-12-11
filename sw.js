/* عامل خدمة بسيط لدعم تثبيت المنصة كتطبيق.
   لا يعترض ملفات الفيديو والصوت حتى لا تنكسر طلبات النطاق (Range). */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request); }));
});
