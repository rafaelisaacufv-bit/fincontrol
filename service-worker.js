// FinControl — Service Worker
// Versão do cache — incremente ao fazer atualizações no app
const CACHE_NAME = 'fincontrol-v3';

// Arquivos que serão cacheados para funcionar offline
const ARQUIVOS_CACHE = [
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js'
];

// Instalação — cacheia todos os arquivos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Cacheando arquivos do FinControl...');
      // Cacheia arquivos locais obrigatoriamente, CDNs opcionalmente
      return cache.addAll(['./index.html', './manifest.json']).then(() => {
        return Promise.allSettled(
          ['https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js',
           'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js']
          .map(url => cache.add(url).catch(() => console.warn('[SW] Não cacheou:', url)))
        );
      });
    })
  );
  self.skipWaiting();
});

// Ativação — remove caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => {
          console.log('[SW] Removendo cache antigo:', k);
          return caches.delete(k);
        })
      )
    )
  );
  self.clients.claim();
});

// Fetch — serve do cache primeiro, depois rede
self.addEventListener('fetch', event => {
  // Ignora requisições não-GET e extensões do browser
  if (event.request.method !== 'GET') return;
  if (event.request.url.startsWith('chrome-extension')) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      // Não está no cache — busca na rede e cacheia
      return fetch(event.request).then(response => {
        if (!response || response.status !== 200 || response.type === 'opaque') {
          return response;
        }
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        return response;
      }).catch(() => {
        // Offline e não cacheado — retorna o index.html como fallback
        if (event.request.destination === 'document') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
