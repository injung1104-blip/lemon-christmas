/* 레몬의 크리스마스 선물 — Service Worker (오프라인 100% 동작)
   전략: 프리캐시(cache-first) + 백그라운드 갱신(stale-while-revalidate)
   앱을 새로 올렸을 때는 아래 CACHE_VERSION을 v2, v3 …으로 올려 주세요. */
'use strict';

var CACHE_PREFIX = 'lemon-xmas-';
var CACHE_VERSION = 'v1';
var CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

/* 배포 폴더 기준 상대 경로 — index.html·manifest·배경·상자·아이콘 전부 */
var PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './bg.jpg',
  './gift_box.png',
  './gift_open.png',
  './icon-192.png',
  './icon-512.png',
  './maskable-192.png',
  './maskable-512.png',
  './apple-touch-icon.png'
];

/* 1) 설치: 핵심 자산을 모두 캐시에 담고 바로 활성화 */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(PRECACHE_URLS.map(function (url) {
          return new Request(url, { cache: 'reload' });
        }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

/* 2) 활성화: 예전 버전 캐시 삭제 + 열린 페이지에 바로 적용 */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE_NAME) return caches.delete(key);
          return null;
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

/* 3) 요청 처리: 캐시에 있으면 즉시 응답(오프라인 100%) + 조용히 최신본으로 갱신 */
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;      /* 외부 도메인 요청은 건드리지 않음 */
  if (url.pathname.slice(-6) === '/sw.js') return;      /* 서비스워커 파일 자체는 항상 네트워크 */

  var isNav = req.mode === 'navigate';

  event.respondWith(
    caches.open(CACHE_NAME).then(function (cache) {
      /* 내비게이션(?to=&from=&msg= 포함)은 모두 index.html 한 장으로 대응 */
      var key = isNav ? './index.html' : req;

      var fromNetwork = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          cache.put(key, res.clone()).catch(function () {});
        }
        return res;
      }).catch(function () { return null; });

      return cache.match(key, { ignoreSearch: true }).then(function (cached) {
        if (cached) {
          event.waitUntil(fromNetwork.catch(function () { return null; }));
          return cached;
        }
        return fromNetwork.then(function (fresh) {
          if (fresh) return fresh;
          if (isNav) {
            return cache.match('./index.html').then(function (fallback) {
              return fallback || new Response(
                '<!doctype html><meta charset="utf-8"><title>오프라인</title><p style="font-family:sans-serif;padding:24px">인터넷에 연결한 뒤 다시 열어 주세요 🍋</p>',
                { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
              );
            });
          }
          return new Response('', { status: 504, statusText: 'Offline' });
        });
      });
    })
  );
});
