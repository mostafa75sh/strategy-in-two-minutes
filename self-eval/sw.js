// Service worker: cache the app shell and its assets so the platform
// opens on the device with no network at all (Mustafa 2026-12-28:
// it must keep working even if the host closes). Platform data is
// encrypted and lives in the local vault (IndexedDB) / on the
// server; nothing sensitive is cached here, and action calls are
// never intercepted — the vault layer answers them locally when the
// server cannot be reached.
const CACHE = "hamza-self-eval-shell-v11";
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(["./", "./manifest.webmanifest"])).catch(() => undefined),
  );
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Never intercept or cache hosted download files: the browser
  // must fetch them fresh from the server and hand them to its
  // own download manager (Mustafa 2026-12-28 download fix).
  if (event.request.method !== "GET" || url.pathname.includes("/actions") || url.pathname.includes("/blobs/")) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => undefined);
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(event.request, { ignoreSearch: true });
        if (cached) return cached;
        // Navigation with no network: the cached shell itself.
        if (event.request.mode === "navigate") {
          const shell = await caches.match("./", { ignoreSearch: true });
          if (shell) return shell;
        }
        throw new Error("offline");
      }),
  );
});
