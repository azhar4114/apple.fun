const CACHE_NAME = 'aforapple-v3';
const CORE_ASSETS = [
  'manifest.webmanifest',
  'images/icon-192.png',
  'images/icon-512.png',
  'styles.css',
  'alphabet-test.css',
  'matra.css',
  'word-reading.css',
  'validate.js',
  'tts-helper.js',
  'alphabet-test.js',
  'matra.js',
  'word-reading.js'
];

const SKIP_HOSTS = [
  'script.google.com',
  'translate.google.com',
  'googletagmanager.com',
  'ipify.org'
];

function shouldSkipHost(hostname) {
  return SKIP_HOSTS.some(function(host) {
    return hostname === host || hostname.endsWith('.' + host);
  });
}

function isHtmlNavigation(request, url) {
  if (request.mode === 'navigate') {
    return true;
  }
  if (url.pathname.endsWith('.html')) {
    return true;
  }
  const accept = request.headers.get('accept') || '';
  return accept.indexOf('text/html') !== -1;
}

function isMediaOrImage(request, url) {
  if (request.destination === 'image') {
    return true;
  }
  return /\.(m4a|png|jpe?g|gif|webp|svg|ico|avif)$/i.test(url.pathname);
}

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(CORE_ASSETS);
    }).then(function() {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.map(function(key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(event) {
  if (event.request.method !== 'GET' || event.request.headers.get('range')) {
    return;
  }

  const url = new URL(event.request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return;
  }

  if (shouldSkipHost(url.hostname)) {
    return;
  }

  if (isHtmlNavigation(event.request, url)) {
    event.respondWith(
      fetch(event.request).then(function(response) {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(function() {
        return caches.match(event.request);
      })
    );
    return;
  }

  if (isMediaOrImage(event.request, url)) {
    event.respondWith(
      caches.match(event.request).then(function(cached) {
        if (cached) {
          return cached;
        }
        return fetch(event.request).then(function(response) {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(function(cache) {
              cache.put(event.request, copy);
            });
          }
          return response;
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function(cached) {
      return cached || fetch(event.request);
    })
  );
});
