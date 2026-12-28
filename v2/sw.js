// Mon Budget v2 — fonctionnement hors connexion (limité au dossier /v2/)
const CACHE = 'mon-budget-v2-131';
const FILES = ['./', './index.html', './app.js', './views.js', './sync.js', './courses.js', './help.js', './look.js', './debts.js', './impots-calcul.js', './impots.js', './outils.js', './recap.js', './factures.js', './extraire.js', './tickets.js', './manifest.webmanifest', '../config.js',
  '../icons/icon-192.png', '../icons/icon-512.png', '../icons/maskable-512.png', '../icons/apple-touch-icon.png', '../icons/favicon-32.png', '../icons/colibri.png', '../icons/colibri-branche.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('mon-budget-v2-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Bibliothèques PDF (lourdes, ~2 Mo) : gardées dans un cache à part, rempli au premier usage d'un outil, gardé d'une version à l'autre */
const LIB_CACHE = 'mon-budget-lib-pdfjs-6.2.108';
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/v2/lib/')) {
    e.respondWith(caches.open(LIB_CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  const key = e.request.mode === 'navigate' ? new URL('./index.html', self.registration.scope).href : e.request;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; })
    .catch(() => caches.match(key, { ignoreSearch: true })));
});
