const CACHE_NAME = 'v1';
const archivos = [
    '/',
    '/index.html',
    '/app.js',
    '/sw.js',
    '/datos'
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
    console.log('a cachear: ', ev.request);
    ev.respondWith(
        caches.match(ev.request)
        .then(response=>{
            if(response){
                return response;
            }
            console.log('no ai: ', ev.request)
            return fetch(ev.request);
        })
    )
})
