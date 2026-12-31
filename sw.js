const CACHE_NAME = 'rep-days-v13-balance-assets-1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './assets/TINY_CREATURES_LICENSE.txt', './assets/hero.svg', './assets/dungeon.svg', './assets/slime.svg', './assets/goblin.svg', './assets/dark-knight.svg', './assets/orc.svg', './assets/boss.svg', './assets/enemies/slime.png', './assets/enemies/goblin.png', './assets/enemies/dark-knight.png', './assets/enemies/orc.png', './assets/enemies/tile_0014.png', './assets/enemies/tile_0021.png', './assets/enemies/tile_0043.png', './assets/enemies/tile_0041.png', './assets/enemies/tile_0055.png', './assets/enemies/tile_0102.png', './assets/enemies/tile_0047.png', './assets/enemies/tile_0152.png', './assets/enemies/tile_0050.png', './assets/enemies/tile_0046.png', './assets/enemies/tile_0124.png', './assets/enemies/tile_0034.png', './assets/companions/companion-1.svg', './assets/companions/companion-2.svg', './assets/companions/companion-3.svg', './assets/companions/companion-4.svg', './assets/areas/forest.svg', './assets/areas/desert.svg', './assets/areas/snowfield.svg', './assets/areas/volcano.svg'];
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
