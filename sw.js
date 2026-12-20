/* Cache per l'uso offline. Aumentare VERSIONE a ogni aggiornamento dei file. */
const VERSIONE='gv-v9';
const FILE=['./','index.html','manifest.webmanifest','schemi.js','dati/catalogo.js','dati/schede-01.js','dati/schede-02.js','dati/schede-03.js','dati/schede-04.js','dati/schede-05.js','dati/schede-06.js','dati/schede-07.js','dati/regole.js','fonts/fonts.css','fonts/kalam-latin-400-normal.woff2','fonts/kalam-latin-700-normal.woff2','fonts/source-sans-3-latin-400-normal.woff2','fonts/source-sans-3-latin-600-normal.woff2','fonts/source-sans-3-latin-700-normal.woff2','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIONE).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSIONE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(VERSIONE).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
