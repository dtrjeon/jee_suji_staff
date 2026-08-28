// 전도폭발 수주반 스텝현황 - 서비스워커 (앱 셸 오프라인 캐시)
const CACHE_NAME = 'jee-staffstatus-v1';
const APP_SHELL = [
  './index_staffstatus.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  // GAS 웹앱 API 호출(데이터)은 항상 네트워크 우선 - 캐시하지 않음
  if (e.request.url.includes('script.google.com')) {
    return;
  }
  // 앱 셸(정적 파일)은 캐시 우선, 실패 시 네트워크
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
