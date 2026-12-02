// 어휘 테스트 패드 저장 (판 3f5aac82) — 화면은 새것 먼저(안 되면 저장본), 문제 파일·그림은 저장본으로 바로
const C = 'qz-3f5aac82';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./bank_all.js?v=3f5aac82', '../img/logo.png']).catch(() => {}))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/bank_all\.js$|\.png$/.test(u.pathname)) { e.respondWith(caches.open(C).then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; })))); return; }
  if (/\/quiz\/(induk\/)?(index\.html)?$/.test(u.pathname)) e.respondWith(fetch(e.request).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); return res; }).catch(() => caches.match(e.request)));
});
