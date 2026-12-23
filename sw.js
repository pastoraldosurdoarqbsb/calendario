/* Guarda o site no aparelho para abrir rápido e funcionar sem internet. */
var V='psb-cal-v9';
var BASE=['./','index.html','config.js','calendario.json','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','img/logo-psarq-branca.svg','img/logo-arquidiocese.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){return c.addAll(BASE)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      var rede=fetch(r).then(function(resp){if(resp&&resp.ok)c.put(r,resp.clone());return resp}).catch(function(){return hit});
      return hit||rede;
    });
  }));
});
