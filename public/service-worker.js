'use strict';
const CACHE_NAME = 'green-acres-harvest-v2';
const APP_SHELL = ['/', '/index.html', '/manifest.webmanifest', '/offline.html', '/icons/harvest-192.png', '/icons/harvest-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(async cache => {
    await cache.addAll(APP_SHELL);
    const page = await cache.match('/index.html');
    if (page) await cache.put('/offline.html', page.clone());
    const assets = await fetch('/index.html').then(r => r.text()).catch(() => '');
    const js = [...assets.matchAll(/(?:src|href)="(\/(?:assets\/[^\"]+))"/g)].map(m => m[1]);
    await Promise.all(js.map(async url => { try { const response = await fetch(url); if (response.ok) await cache.put(url, response); } catch {} }));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith('green-acres-harvest-') && name !== CACHE_NAME).map(name => caches.delete(name)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put('/index.html', response.clone()));
      return response;
    }).catch(async () => (await caches.match('/index.html')) || (await caches.match('/offline.html')) || Response.error()));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok && response.type === 'basic') caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
    return response;
  }).catch(() => request.destination === 'document' ? caches.match('/offline.html') : Response.error())));
});
