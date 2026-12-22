// 온라인이면 최신 파일, 오프라인이면 저장해 둔 파일을 사용합니다.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return
  e.respondWith(caches.open('booth').then(async c => {
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r }
    catch { return (await c.match(e.request)) || Response.error() }
  }))
})
