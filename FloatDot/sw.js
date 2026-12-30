importScripts('media.js');
const C='floatdot-7-'+self.MEDIA.version;
const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const FILES=['./','index.html','manifest.webmanifest','media.js','icon-192.png','icon-512.png',
CDN+'/vision_bundle.mjs',
...['vision_wasm_internal','vision_wasm_nosimd_internal'].flatMap(n=>[CDN+'/wasm/'+n+'.js',CDN+'/wasm/'+n+'.wasm']),
'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})));await Promise.all([MEDIA.video,...MEDIA.sounds].filter(Boolean).map(f=>c.add(f).catch(()=>{})))}).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('floatdot')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true,ignoreVary:true}).then(r=>r||fetch(e.request)));
