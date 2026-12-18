const V = 'ek-v12';
const CORE = [
  "./", "index.html", "pronunciation.html", "vocab.html", "grammar.html", "listening.html", "speaking.html", "roadmap.html",
  "manifest.webmanifest", "assets/style.css", "assets/common.js", "assets/icon-192.png", "assets/icon-512.png",
  "data/roadmap.js", "data/pronunciation.js", "data/speak.js", "data/vocab.js", "data/grammar.js", "data/listen.js", "data/listen2.js", "data/audiolist.js"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'ek-audio').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function toRange(r, range){
  const b = await r.blob();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const st = +m[1] || 0;
  const en = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  return new Response(b.slice(st, en + 1), {
    status: 206,
    headers: {
      'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + st + '-' + en + '/' + b.size,
      'Content-Length': String(en - st + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

async function handle(req){
  const u = new URL(req.url);
  const isAudio = u.pathname.includes('/audio/');
  const range = req.headers.get('range');
  const key = u.origin + u.pathname;
  if (!isAudio) {
    try {
      const res = await fetch(req);
      if (res.ok && res.status === 200) {
        const cl = res.clone();
        caches.open(V).then(c => c.put(key, cl));
      }
      return res;
    } catch (e) {
      const h = await caches.match(key);
      if (h) return h;
      if (req.mode === 'navigate') {
        const idx = await caches.match(new URL('index.html', self.registration.scope).href);
        if (idx) return idx;
      }
      throw e;
    }
  }
  const hit = await caches.match(key);
  if (hit) return range ? toRange(hit, range) : hit;
  const res = await fetch(key);
  if (res.ok && res.status === 200) {
    const cl = res.clone();
    caches.open('ek-audio').then(c => c.put(key, cl));
    if (range) return toRange(res, range);
  }
  return res;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(handle(e.request).catch(() => caches.match(u.origin + u.pathname)));
});
