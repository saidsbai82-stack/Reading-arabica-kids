const CACHE_NAME = 'baraem-offline-audio-v2';
const APP_SHELL_CACHE = 'baraem-app-shell-v2';

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(APP_SHELL_CACHE).then((cache) =>
      cache.addAll([
        '/',
        '/index.html',
        '/all_reading_sounds_script.txt',
      ]).catch(() => {})
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== APP_SHELL_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // Never cache backend API routes
  if (url.pathname.startsWith('/api/')) {
    return;
  }

  // Manifest: network first, fallback to cache for offline
  if (url.pathname === '/assets/audio/elevenlabs/manifest.json') {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Approved ElevenLabs MP3 audio files: cache first for zero-latency offline playback
  if (url.pathname.startsWith('/assets/audio/elevenlabs/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        const networkRes = await fetch(event.request);
        if (networkRes.ok) {
          cache.put(event.request, networkRes.clone());
        }
        return networkRes;
      })
    );
    return;
  }

  // App shell / assets: network first, fallback to cache when offline
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok && (url.pathname === '/' || url.pathname.startsWith('/assets/') || url.pathname.endsWith('.js') || url.pathname.endsWith('.css'))) {
          const copy = res.clone();
          caches.open(APP_SHELL_CACHE).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});

// Pre-cache all approved audio files on request from Voice Studio
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'CACHE_AUDIO_URLS') return;
  const urls = Array.isArray(event.data.urls) ? event.data.urls : [];
  const source = event.source;

  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const manifestReq = new Request('/assets/audio/elevenlabs/manifest.json', { cache: 'reload' });
      try {
        const manifestRes = await fetch(manifestReq);
        if (manifestRes.ok) {
          await cache.put('/assets/audio/elevenlabs/manifest.json', manifestRes.clone());
        }
      } catch {
        // Ignore if offline
      }

      let cachedCount = 0;
      const chunkSize = 10;
      for (let i = 0; i < urls.length; i += chunkSize) {
        const batch = urls.slice(i, i + chunkSize);
        await Promise.all(
          batch.map(async (audioUrl) => {
            try {
              const existing = await cache.match(audioUrl);
              if (!existing) {
                const res = await fetch(audioUrl);
                if (res.ok) {
                  await cache.put(audioUrl, res);
                }
              }
              cachedCount++;
            } catch {
              // Skip failed file
            }
          })
        );
        if (source) {
          source.postMessage({
            type: 'CACHE_AUDIO_PROGRESS',
            cachedCount,
            totalCount: urls.length,
          });
        }
      }

      if (source) {
        source.postMessage({
          type: 'CACHE_AUDIO_DONE',
          cachedCount,
          totalCount: urls.length,
        });
      }
    })()
  );
});
