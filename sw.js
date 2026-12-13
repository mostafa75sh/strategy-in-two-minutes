/* استراتيجية في دقيقتين — مصطفى شعبان، مدرسة حمزة بن عبد المطلب للبنين */
/* إصلاح وصول النسخة الجديدة: الصفحات من الشبكة أولاً، والوسائط المحفوظة تبقى كما هي */
var SW_VERSION='20261213-2300-vision2040';
var SHELL_CACHE='strategy-shell-20261213-2300';
var MEDIA_CACHE='strategy-2min-v71';
var V='?v=20261213-2300';
var SHELL=['index.html'+V,'teacher.html'+V,'assets/school-logo.jpg','assets/oman-vision-2040.jpg','assets/icon-192.png','assets/manifest-family.json','assets/manifest-teacher.json','assets/manifest-student.json','assets/manifest-parent.json'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(SHELL_CACHE).then(function(c){
    return Promise.all(SHELL.map(function(u){
      return fetch(u,{cache:'reload'}).then(function(res){if(res&&res.ok)return c.put(u,res)}).catch(function(){});
    }));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){
      if(k!==SHELL_CACHE&&k!==MEDIA_CACHE&&k.indexOf('strategy-shell-')===0)return caches.delete(k);
    }));
  }).then(function(){return self.clients.claim()}));
});
function shellKey(u){
  var p=u.pathname;
  if(/teacher\.html$/.test(p))return 'teacher.html'+V;
  return 'index.html'+V;
}
function isMedia(u){return /\.(mp4|mp3|m4a|webm|pdf)$/i.test(u.pathname)}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||/\.html$/.test(u.pathname)||u.pathname.endsWith('/')){
    e.respondWith(caches.open(SHELL_CACHE).then(function(c){
      var key=shellKey(u);
      var net=fetch(u.pathname+u.search,{cache:'no-cache'}).then(function(res){
        if(res&&res.ok)c.put(key,res.clone()).catch(function(){});
        return res;
      });
      var timeout=new Promise(function(resolve){setTimeout(function(){resolve(null)},3000)});
      return Promise.race([net.catch(function(){return null}),timeout]).then(function(res){
        if(res)return res;
        return c.match(key).then(function(hit){
          if(hit)return hit;
          return net;
        });
      });
    }));
    return;
  }
  if(isMedia(u)){
    e.respondWith(caches.open(MEDIA_CACHE).then(function(c){
      return c.match(r,{ignoreSearch:true}).then(function(hit){
        if(hit)return hit;
        return fetch(r).then(function(res){
          if(res&&res.ok&&!r.headers.get('range'))c.put(r,res.clone()).catch(function(){});
          return res;
        });
      });
    }));
    return;
  }
  e.respondWith(caches.open(SHELL_CACHE).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      var net=fetch(r).then(function(res){
        if(res&&res.ok)c.put(r,res.clone()).catch(function(){});
        return res;
      }).catch(function(){return hit});
      return hit||net;
    });
  }));
});
