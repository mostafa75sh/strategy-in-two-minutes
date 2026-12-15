const C='hallucination-lab-v15-real-cartoon-video';
const CORE=['./','index.html','manifest.webmanifest',
'videos/stage-1.mp4','videos/stage-2.mp4','videos/stage-3.mp4','videos/stage-4.mp4',
'videos/stage-5.mp4','videos/stage-6.mp4','videos/stage-7.mp4','videos/stage-8.mp4',
'videos/stage-1.jpg','videos/stage-2.jpg','videos/stage-3.jpg','videos/stage-4.jpg',
'videos/stage-5.jpg','videos/stage-6.jpg','videos/stage-7.jpg','videos/stage-8.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy));return res})))});
