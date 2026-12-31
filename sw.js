// Keeps the page on the phone, so that every visit after the first opens from the phone itself.
const C='wm-v5',F=['./','mediabunny.js','disk.js','nast.woff2','inter700.woff2','grotesk.woff2','poster.jpg','poppins.woff2','playfair.woff2','bebas.woff2','pacifico.woff2','gulzar.woff2','naskh.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.mp4'))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key),net=fetch(e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
