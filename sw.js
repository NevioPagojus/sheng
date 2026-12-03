/* Shēng service worker – offline cache.
 * Release: bump SHELL (app code changed) and, only if audio changed, AUDIO.
 * Your progress lives in localStorage, not in these caches, so updates never touch it. */
const SHELL = 'sheng-shell-1.0.0';
const AUDIO = 'sheng-audio-1';
const SHELL_FILES = ['./', 'index.html', 'styles.css', 'app.js', 'content.js', 'manifest.webmanifest', 'icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
const AUDIO_FILES = ['audio/pack.json', 'audio/pack.bin'];

self.addEventListener('install', e => {
  e.waitUntil(Promise.all([
    caches.open(SHELL).then(c => c.addAll(SHELL_FILES.map(u => new Request(u, { cache: 'reload' })))),
    caches.open(AUDIO).then(async c => { for (const u of AUDIO_FILES) if (!(await c.match(u))) await c.add(new Request(u, { cache: 'reload' })); }),
  ]));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(req.url.includes('/audio/') ? AUDIO : SHELL).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
