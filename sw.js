// Barley moved to /glean/. This replaces the old offline helper: clear its caches, step aside, and send open pages to the new address.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate('https://benskylineclean.github.io/glean/');
})()));
