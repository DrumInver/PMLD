const C='floatdot-v1';
const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
CDN+'/vision_bundle.mjs',
...['vision_wasm_internal','vision_wasm_nosimd_internal'].flatMap(n=>[CDN+'/wasm/'+n+'.js',CDN+'/wasm/'+n+'.wasm']),
'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true,ignoreVary:true}).then(r=>r||fetch(e.request)));
