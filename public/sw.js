// Service Worker para PWA - Versão Melhorada
const CACHE_NAME = 'casmaravilha-v1.0.0';
const RUNTIME_CACHE = 'runtime-cache';
const IMAGE_CACHE = 'image-cache';

// Estratégias de cache diferentes por tipo
const CACHE_STRATEGIES = {
  static: [
    '/',
    '/offline',
    '/manifest.json',
  ],
  images: {
    maxEntries: 50,
    maxAgeSeconds: 30 * 24 * 60 * 60, // 30 dias
  },
  api: {
    maxAgeSeconds: 5 * 60, // 5 minutos
  }
};

// Install event - cache recursos estáticos
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Caching static assets');
      return cache.addAll(CACHE_STRATEGIES.static.map(url => new Request(url, { cache: 'reload' })));
    })
  );
  // Força a ativação imediata do novo service worker
  self.skipWaiting();
});

// Função auxiliar para limpar cache de imagens antigas
async function cleanImageCache() {
  const cache = await caches.open(IMAGE_CACHE);
  const keys = await cache.keys();
  const now = Date.now();
  
  for (const request of keys) {
    const response = await cache.match(request);
    if (response) {
      const cachedDate = response.headers.get('sw-cached-date');
      if (cachedDate) {
        const age = (now - parseInt(cachedDate)) / 1000;
        if (age > CACHE_STRATEGIES.images.maxAgeSeconds) {
          await cache.delete(request);
        }
      }
    }
  }
  
  // Limitar número de entradas
  if (keys.length > CACHE_STRATEGIES.images.maxEntries) {
    const sortedKeys = keys.slice().sort((a, b) => {
      // Ordenar por data de cache (mais antigas primeiro)
      return 0; // Simplificado - pode ser melhorado
    });
    const toDelete = sortedKeys.slice(0, keys.length - CACHE_STRATEGIES.images.maxEntries);
    for (const key of toDelete) {
      await cache.delete(key);
    }
  }
}

// Activate event - limpar caches antigos e assumir controle
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker...');
  event.waitUntil(
    Promise.all([
      // Limpar caches antigos
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME && 
                cacheName !== RUNTIME_CACHE && 
                cacheName !== IMAGE_CACHE) {
              console.log('[SW] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      }),
      // Limpar cache de imagens antigas
      cleanImageCache(),
      // Assumir controle de todas as páginas imediatamente
      self.clients.claim()
    ])
  );
});

// Network First para API
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const responseClone = response.clone();
      const cache = await caches.open(RUNTIME_CACHE);
      // Adicionar timestamp para controle de expiração
      const headers = new Headers(responseClone.headers);
      headers.set('sw-cached-date', Date.now().toString());
      const cachedResponse = new Response(responseClone.body, {
        status: responseClone.status,
        statusText: responseClone.statusText,
        headers: headers
      });
      await cache.put(request, cachedResponse);
      return response;
    }
    // Se a resposta não for OK, tentar cache
    return await caches.match(request);
  } catch (error) {
    console.log('[SW] Network failed, trying cache:', error);
    const cached = await caches.match(request);
    if (cached) {
      // Verificar se o cache não expirou
      const cachedDate = cached.headers.get('sw-cached-date');
      if (cachedDate) {
        const age = (Date.now() - parseInt(cachedDate)) / 1000;
        if (age < CACHE_STRATEGIES.api.maxAgeSeconds) {
          return cached;
        }
      } else {
        return cached;
      }
    }
    // Se não houver cache, retornar página offline para navegação
    if (request.mode === 'navigate') {
      return await caches.match('/offline');
    }
    throw error;
  }
}

// Cache First para assets estáticos
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(RUNTIME_CACHE);
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.log('[SW] Fetch failed:', error);
    // Para imagens, retornar placeholder se disponível
    if (request.destination === 'image') {
      return new Response('', { status: 404 });
    }
    throw error;
  }
}

// Cache First com expiração para imagens
async function cacheFirstImages(request) {
  const cached = await caches.match(request);
  if (cached) {
    const cachedDate = cached.headers.get('sw-cached-date');
    if (cachedDate) {
      const age = (Date.now() - parseInt(cachedDate)) / 1000;
      if (age < CACHE_STRATEGIES.images.maxAgeSeconds) {
        return cached;
      }
    } else {
      return cached;
    }
  }
  
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(IMAGE_CACHE);
      const headers = new Headers(response.headers);
      headers.set('sw-cached-date', Date.now().toString());
      const cachedResponse = new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: headers
      });
      await cache.put(request, cachedResponse);
      return response;
    }
    return response;
  } catch (error) {
    console.log('[SW] Image fetch failed:', error);
    return cached || new Response('', { status: 404 });
  }
}

// Fetch event - aplicar estratégias de cache
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignorar requisições que não são GET
  if (request.method !== 'GET') {
    return;
  }

  // Ignorar requisições de extensões do navegador
  if (url.protocol === 'chrome-extension:' || url.protocol === 'moz-extension:') {
    return;
  }

  // API requests - Network First
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Imagens - Cache First com expiração
  if (request.destination === 'image' || 
      url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg|ico)$/i)) {
    event.respondWith(cacheFirstImages(request));
    return;
  }

  // Assets estáticos (CSS, JS, fonts) - Cache First
  if (request.destination === 'style' || 
      request.destination === 'script' || 
      request.destination === 'font' ||
      url.pathname.match(/\.(css|js|woff|woff2|ttf|eot)$/i)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Páginas HTML - Network First com fallback para cache
  if (request.mode === 'navigate') {
    event.respondWith(
      networkFirst(request).catch(() => {
        return caches.match('/offline');
      })
    );
    return;
  }

  // Default - Cache First
  event.respondWith(cacheFirst(request));
});

// Background Sync para formulários
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync triggered:', event.tag);
  if (event.tag === 'sync-forms') {
    event.waitUntil(syncForms());
  }
});

// Função para sincronizar formulários pendentes
async function syncForms() {
  try {
    // Buscar formulários pendentes do IndexedDB
    const pendingForms = await getPendingForms();
    
    if (pendingForms.length === 0) {
      console.log('[SW] No pending forms to sync');
      return;
    }

    console.log(`[SW] Syncing ${pendingForms.length} pending forms`);
    
    for (const formData of pendingForms) {
      try {
        // Verificar limite de tentativas
        const maxRetries = formData.maxRetries || 5;
        if (formData.retries >= maxRetries) {
          console.log('[SW] Form exceeded max retries, removing:', formData.id);
          await removePendingForm(formData.id);
          continue;
        }

        const response = await fetch(formData.url, {
          method: formData.method || 'POST',
          headers: formData.headers || { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData.data),
        });

        if (response.ok) {
          // Remover do IndexedDB após sucesso
          await removePendingForm(formData.id);
          console.log('[SW] Form synced successfully:', formData.id);
          
          // Notificar cliente sobre sucesso
          await notifyFormSyncSuccess(formData.id);
        } else {
          // Incrementar tentativas em caso de erro HTTP
          await incrementRetries(formData.id);
          console.log('[SW] Form sync failed:', formData.id, response.status);
        }
      } catch (error) {
        // Incrementar tentativas em caso de erro de rede
        await incrementRetries(formData.id);
        console.error('[SW] Error syncing form:', formData.id, error);
        // Manter no IndexedDB para tentar novamente depois
      }
    }
  } catch (error) {
    console.error('[SW] Error in syncForms:', error);
  }
}

// Funções auxiliares para IndexedDB no Service Worker
const DB_NAME = 'casmaravilha-offline-forms';
const DB_VERSION = 1;
const STORE_NAME = 'pendingForms';

async function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(new Error('Erro ao abrir IndexedDB'));
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
          autoIncrement: false,
        });
        objectStore.createIndex('timestamp', 'timestamp', { unique: false });
        objectStore.createIndex('retries', 'retries', { unique: false });
      }
    };
  });
}

async function getPendingForms() {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(new Error('Erro ao buscar formulários'));
    });
  } catch (error) {
    console.error('[SW] Error getting pending forms:', error);
    return [];
  }
}

async function removePendingForm(formId) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(formId);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(new Error('Erro ao remover formulário'));
    });
  } catch (error) {
    console.error('[SW] Error removing form:', error);
  }
}

async function incrementRetries(formId) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const getRequest = store.get(formId);

      getRequest.onsuccess = () => {
        const form = getRequest.result;
        if (form) {
          form.retries = (form.retries || 0) + 1;
          const putRequest = store.put(form);
          putRequest.onsuccess = () => resolve();
          putRequest.onerror = () => reject(new Error('Erro ao atualizar tentativas'));
        } else {
          resolve();
        }
      };

      getRequest.onerror = () => reject(new Error('Erro ao buscar formulário'));
    });
  } catch (error) {
    console.error('[SW] Error incrementing retries:', error);
  }
}

// Limpar cache de imagens periodicamente (via mensagem)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CLEAN_IMAGE_CACHE') {
    event.waitUntil(cleanImageCache());
  }
  
  // Mensagem para notificação de sincronização
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    event.waitUntil(
      self.registration.showNotification(event.data.title, event.data.options)
    );
  }
});

// Push Notifications
self.addEventListener('push', (event) => {
  console.log('[SW] Push notification received');
  
  let notificationData = {
    title: 'CASMARAVILHA',
    body: 'Você tem uma nova notificação',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-96x96.png',
    tag: 'default',
    requireInteraction: false,
    data: {
      url: '/',
    },
  };

  // Se houver dados no push event, usar eles
  if (event.data) {
    try {
      const data = event.data.json();
      notificationData = {
        ...notificationData,
        ...data,
      };
    } catch (e) {
      notificationData.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(notificationData.title, {
      body: notificationData.body,
      icon: notificationData.icon,
      badge: notificationData.badge,
      tag: notificationData.tag,
      requireInteraction: notificationData.requireInteraction,
      data: notificationData.data,
      actions: notificationData.actions || [],
      vibrate: notificationData.vibrate || [200, 100, 200],
    })
  );
});

// Click em notificações push
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification clicked');
  event.notification.close();

  const urlToOpen = event.notification.data?.url || '/';

  event.waitUntil(
    self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true,
    }).then((clientList) => {
      // Se já existe uma janela aberta, focar nela
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if (client.url === urlToOpen && 'focus' in client) {
          return client.focus();
        }
      }
      // Se não, abrir nova janela
      if (self.clients.openWindow) {
        return self.clients.openWindow(urlToOpen);
      }
    })
  );
});

// Notificação quando formulário é sincronizado com sucesso
async function notifyFormSyncSuccess(formId) {
  const clients = await self.clients.matchAll();
  
  // Enviar mensagem para clientes
  clients.forEach(client => {
    client.postMessage({
      type: 'FORM_SYNC_SUCCESS',
      formId: formId
    });
  });

  // Mostrar notificação se permitido
  if (self.registration.showNotification) {
    try {
      await self.registration.showNotification('Formulário Enviado! ✅', {
        body: 'Seu formulário foi enviado com sucesso.',
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-96x96.png',
        tag: 'form-sync',
        requireInteraction: false,
        data: {
          url: '/',
        },
      });
    } catch (error) {
      console.log('[SW] Notification permission not granted:', error);
    }
  }
}
