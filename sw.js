const CACHE_NAME = 'rep-days-v08-battle-party-quests-2';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './assets/hero.svg', './assets/dungeon.svg', './assets/slime.svg', './assets/goblin.svg', './assets/dark-knight.svg', './assets/orc.svg', './assets/boss.svg', './assets/enemies/slime.png', './assets/enemies/goblin.png', './assets/enemies/dark-knight.png', './assets/enemies/orc.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')) {
    event.respondWith(fetch(event.request).then(response => {const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));return response;}).catch(()=>caches.match(event.request)));
  } else {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));return response;})));
  }
});
