const CACHE_NAME = 'v1';
const archivos = [
    '/',
    '/index.html',
    '/sw.js'
]

self.addEventListener('install', ev=>{
    ev.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache=>{
            return cache.addAll(archivos);
        })
    )
})
self.addEventListener('fetch', ev=>{
    ev.respondWith(
        caches.match(ev.request)
        .then(response=>{
            if(response){
                return response;
            }
            return fetch(ev.request);
        })
    )
})