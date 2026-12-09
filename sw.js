const CACHE_NAME = "assetflow-invest-v340";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./ark.js",
  "./logic.js",
  "./logic-init.js",
  "./vendor/fflate-0.8.2.min.js",
  "./manifest.json",
  "./icon.svg",
];

self.addEventListener("install", (event) => {
  // 用 no-store 預載，避免從瀏覽器 HTTP 快取（GitHub Pages max-age=600）抓到舊殼層檔
  event.waitUntil(caches.open(CACHE_NAME).then((cache) =>
    Promise.all(ASSETS.map((url) =>
      fetch(url, { cache: "no-store" })
        .then((res) => res.ok ? cache.put(url, res) : null)
        .catch(() => null)
    ))
  ));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  // 跨網域（Google API、Sheets、報價 proxy、OCR CDN）不攔截、不存快取，由瀏覽器直接連（v0.59.5）：
  // 12/08 Safari 的 service worker 一被關（Service Worker context closed），經過它的請求全部 Load failed，
  // 讀 Sheet、抓報價、恢復登入一起壞；不經過它就不受 service worker 起落影響，也不再把 API 回應塞進快取。
  if (url.origin !== self.location.origin) return;
  // 自家殼層檔（導覽 / html / js / css）繞過 HTTP 快取，確保每次連線都拿最新版本
  const isAppShell = url.origin === self.location.origin
    && (event.request.mode === "navigate" || /\.(?:html|js|css)$/.test(url.pathname) || url.pathname.endsWith("/"));
  event.respondWith(networkFirst(event.request, isAppShell));
});

async function networkFirst(request, bypassHttpCache) {
  const cache = await caches.open(CACHE_NAME);
  try {
    // 殼層檔加時間參數：GitHub Pages CDN 也會快取 10 分鐘，no-store 只管得到瀏覽器快取（v0.52.8）
    const bust = (u) => `${u}${u.includes("?") ? "&" : "?"}_=${Date.now()}`;
    const response = bypassHttpCache
      ? await fetch(bust(request.url), { cache: "no-store" })
      : await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request) || await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    throw error;
  }
}
