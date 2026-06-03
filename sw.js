/* ═══════════════════════════════════════════════════════
   台股智能選股系統 — Service Worker
   策略：Cache-First for static assets, Network-First for API calls
═══════════════════════════════════════════════════════ */

const CACHE_NAME = 'taiwan-stock-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192x192.png',
  './icon-512x512.png',
  'https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;600;700;900&family=JetBrains+Mono:wght@400;500;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js'
];

/* ── Install：預快取靜態資源 ── */
self.addEventListener('install', function(event) {
  console.log('[SW] Install');
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      // 逐一嘗試快取，失敗不中斷
      return Promise.allSettled(
        STATIC_ASSETS.map(function(url) {
          return cache.add(url).catch(function(err) {
            console.warn('[SW] Cache add failed:', url, err.message);
          });
        })
      );
    }).then(function() {
      return self.skipWaiting();
    })
  );
});

/* ── Activate：清除舊版快取 ── */
self.addEventListener('activate', function(event) {
  console.log('[SW] Activate');
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; })
            .map(function(k) {
              console.log('[SW] Delete old cache:', k);
              return caches.delete(k);
            })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

/* ── Fetch：路由策略 ── */
self.addEventListener('fetch', function(event) {
  var url = event.request.url;

  // API 呼叫：跳過 SW，直接走網路
  if (
    url.includes('generativelanguage.googleapis.com') ||
    url.includes('finmindtrade.com') ||
    url.includes('openapi.twse.com.tw') ||
    url.includes('www.twse.com.tw') ||
    url.includes('corsproxy.io') ||
    url.includes('api.mops.twse.com.tw') ||
    url.includes('tpex.org.tw')
  ) {
    event.respondWith(
      fetch(event.request).catch(function(err) {
        console.warn('[SW] API fetch failed (offline?):', url);
        return new Response(JSON.stringify({ error: 'offline', message: '目前離線，無法取得即時資料' }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' }
        });
      })
    );
    return;
  }

  // 靜態資源：Cache-First
  event.respondWith(
    caches.match(event.request).then(function(cached) {
      if (cached) return cached;
      return fetch(event.request).then(function(response) {
        if (!response || response.status !== 200 || response.type === 'opaque') {
          return response;
        }
        var toCache = response.clone();
        caches.open(CACHE_NAME).then(function(cache) {
          cache.put(event.request, toCache);
        });
        return response;
      }).catch(function() {
        // 離線且無快取：回傳離線頁面
        return caches.match('./index.html');
      });
    })
  );
});
