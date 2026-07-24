const CACHE_PREFIX = "passport-dash-";
const CACHE_NAME = `${CACHE_PREFIX}v2`;
const CORE_ASSETS = [
  "/",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/offline-flags.json",
  "/world-map.svg",
];

async function cacheInBatches(cache, assets) {
  const uniqueAssets = [...new Set(assets)];

  for (let index = 0; index < uniqueAssets.length; index += 24) {
    const batch = uniqueAssets.slice(index, index + 24);
    await Promise.all(
      batch.map(async (asset) => {
        const response = await fetch(asset, { cache: "reload" });
        if (!response.ok) {
          throw new Error(`Could not cache ${asset}: ${response.status}`);
        }
        await cache.put(asset, response);
      }),
    );
  }
}

async function discoverPageAssets(pageResponse) {
  const html = await pageResponse.text();
  const discovered = [];

  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const assetUrl = new URL(match[1], self.location.origin);
    if (assetUrl.origin === self.location.origin) {
      discovered.push(`${assetUrl.pathname}${assetUrl.search}`);
    }
  }

  return discovered;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const pageResponse = await fetch("/", { cache: "reload" });
      const pageAssets = await discoverPageAssets(pageResponse.clone());
      const flagsResponse = await fetch("/offline-flags.json", {
        cache: "reload",
      });

      if (!flagsResponse.ok) {
        throw new Error("Could not load the offline flag list.");
      }

      const flagAssets = await flagsResponse.clone().json();
      await cache.put("/", pageResponse);
      await cache.put("/offline-flags.json", flagsResponse);
      await cacheInBatches(cache, [
        ...CORE_ASSETS.filter((asset) => asset !== "/"),
        ...pageAssets,
        ...flagAssets,
      ]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(
            (cacheName) =>
              cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME,
          )
          .map((cacheName) => caches.delete(cacheName)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const requestUrl = new URL(request.url);

  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put("/", response.clone());
          }
          return response;
        } catch {
          return (await caches.match("/")) || Response.error();
        }
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;

      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        return Response.error();
      }
    })(),
  );
});
