const PREFIXO = 'tem-de-tudo-', CACHE = PREFIXO + '0.10.3'
const ARQUIVOS = ["./","./assets/baloo-2-latin-500-normal-CmLZ27r7.woff2","./assets/baloo-2-latin-600-normal-tIfxVoAe.woff2","./assets/baloo-2-latin-700-normal-CqTg7A15.woff2","./assets/baloo-2-latin-800-normal-BbF3Etk1.woff2","./assets/index-BUD72g-U.js","./assets/index-Bm5QpUQr.css","./icone-180.png","./icone-192.png","./icone-512.png","./icone-recorte-512.png","./icone.png","./index.html","./manifest.webmanifest"]
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS.map(a => new Request(a, { cache: 'no-cache' }))))))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())))
const guardado = r => caches.match(r, { ignoreSearch: true })
const pagina = async r => {
  const rede = fetch(r).then(x => { if (!x.ok) throw new Error(x.status); return x })
  rede.catch(() => {})
  const velha = await guardado('./index.html')
  if (!velha) return rede
  return Promise.race([rede, new Promise(ok => setTimeout(ok, 3000, velha))]).catch(() => velha)
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  e.respondWith(e.request.mode === 'navigate' ? pagina(e.request) : guardado(e.request).then(x => x ?? fetch(e.request)))
})
