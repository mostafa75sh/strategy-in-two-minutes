/* استراتيجية في دقيقتين — مصطفى شعبان، مدرسة حمزة بن عبد المطلب للبنين */
var CACHE='strategy-2min-v71';var SW_VERSION='20261213-2210-homefast';
var SHELL=['./','index.html','teacher.html','assets/school-logo.jpg','assets/oman-vision-2040.jpg','assets/icon-192.png','assets/manifest-family.json','assets/manifest-teacher.json','assets/manifest-student.json','assets/manifest-parent.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(function(c){return c.match(r,{ignoreSearch:r.mode==='navigate'}).then(function(hit){
var net=fetch(r).then(function(res){if(res&&res.ok&&!r.headers.get('range'))c.put(r,res.clone()).catch(function(){});return res}).catch(function(){return hit});
return hit||net;})}))});
