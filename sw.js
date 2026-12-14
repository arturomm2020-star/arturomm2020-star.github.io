const CACHE = 'dialo-v138';
const EXT = 'dialo-ext';
const APPJS = '/app.js?v=18f20e6a08';
const IAJS = '/ia.js?v=03becbf9c7';
const BASE = ['/', APPJS, IAJS, '/manifest.webmanifest', '/icons/icon-192.png', '/icons/apple-touch-icon.png', '/icons/amb.jpg', '/vendor/supabase-2.45.4.js'];
// librería de la cuenta y letra: llevan versión en la dirección, se guardan para siempre
const FUERA = /^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(BASE.map((u) => fetch(new Request(u, { cache: 'reload' })).then((r) => (r.ok ? c.put(u, r) : null)).catch(() => null)))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== EXT).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// La app abre al instante con lo guardado y se actualiza por detrás.
// Cuando hay versión nueva, el aviso de la app recarga sola.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (FUERA.test(req.url)) {
    e.respondWith(caches.open(EXT).then((c) => c.match(req).then((m) => m || fetch(req).then((r) => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }))));
    return;
  }
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  const app = req.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html');
  if (req.mode === 'navigate' && !app) return;
  const key = app ? '/' : req;
  const red = fetch(req);
  // la página nueva solo se guarda cuando su código ya está guardado, así nunca abre a medias sin conexión
  const guarda = red.then((r) => {
    if (!r.ok || r.redirected) return null;
    const c = r.clone();
    if (!app) return caches.open(CACHE).then((x) => x.put(key, c));
    return r.clone().text().then(async (h) => {
      const x = await caches.open(CACHE), m = h.match(/\/app\.js\?v=\w+/);
      if (m && !(await x.match(m[0]))) { const j = await fetch(m[0], { cache: 'reload' }).catch(() => null); if (!j || !j.ok) return null; await x.put(m[0], j); }
      await x.put(key, c);
    });
  });
  e.waitUntil(guarda.then(() => null, () => null));
  // La página principal va primero por internet (máx. 3 s) para que un arreglo llegue al momento; sin conexión, la guardada.
  if (app) {
    const tarde = new Promise((ok) => setTimeout(ok, 3000));
    const otra = () => fetch('/', { cache: 'reload', credentials: 'same-origin' }).catch(() => new Response('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><body style="background:#000;color:#fff;font:16px -apple-system,system-ui,sans-serif;display:grid;place-items:center;height:100vh;margin:0;text-align:center"><div><p style="font-size:20px;font-weight:600">No se ha podido abrir díalo</p><p style="color:#999">Revisa tu conexión</p><button onclick="location.reload()" style="margin-top:12px;height:46px;padding:0 26px;border-radius:23px;border:0;background:#fff;color:#000;font-weight:600;font-size:16px">Reintentar</button></div>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
    e.respondWith(Promise.race([red.then((r) => (r.ok ? r.clone() : null)).catch(() => null), tarde.then(() => null)]).then((r) => r || caches.match(key).then((m) => m || red.then((x) => (x.ok ? x.clone() : otra())).catch(otra))).catch(otra));
    return;
  }
  e.respondWith(caches.match(key).then((m) => m || red).catch(() => red));
});
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: 'díalo', body: e.data ? e.data.text() : '' }; }
  const acts = Array.isArray(d.acts) ? d.acts : [];
  e.waitUntil(self.registration.showNotification(d.title || 'díalo', { body: d.body || '', icon: '/icons/icon-192.png', badge: '/icons/icon-96.png', tag: d.tag || undefined, actions: acts.map((x) => ({ action: x.a, title: x.t })), data: { url: d.url || '/', acts: acts } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const dt = e.notification.data || {}, act = (dt.acts || []).find((x) => x.a === e.action), url = (act && act.u) || dt.url || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => { for (const c of cs) { if ('navigate' in c && 'focus' in c) return c.navigate(url).then((w) => (w || c).focus()).catch(() => c.focus()); } return self.clients.openWindow(url); }));
});
