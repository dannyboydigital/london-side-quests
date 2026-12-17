const CACHE_PREFIX = "london-side-quests-";
const CACHE = CACHE_PREFIX + "v5";
const APP_SHELL = [
  "./", "./index.html", "./styles.css", "./app.js", "./map.js",
  "./venues.js", "./categories.js", "./quest.js", "./config.js", "./live.js",
  "./venues-culture.js", "./venues-food-night.js", "./venues-north.js",
  "./venues-hampstead.js", "./venues-islington.js",
  "./venues-east-culture.js", "./venues-east-food.js", "./venues-east-music.js",
  "./manifest.webmanifest", "./icon.svg", "./icons/apple-touch-icon.png",
  "./icons/icon-192.png", "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const asset = APP_SHELL.some(path => new URL(path, self.registration.scope).href === url.href);
  if (!asset && request.mode !== "navigate") return;

  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    return cached ?? (request.mode === "navigate" ? cache.match("./index.html") : Response.error());
  }));
});
