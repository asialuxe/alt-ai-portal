const CACHE_NAME = 'analytics-ai-v1.2.0';
const OFFLINE_URL = '/offline.html';

// Files to cache for offline functionality
const STATIC_CACHE_URLS = [
  '/',
  '/offline.html',
  '/manifest.json',
  '/styles/globals.css',
  '/favicon.svg',
  '/favicon.png',
  '/favicon.ico',
  // Add core app files here
];

// Cache strategies
const CACHE_STRATEGIES = {
  // Images - Cache First
  images: /\.(png|jpg|jpeg|svg|gif|webp|ico)$/,
  // Fonts - Cache First  
  fonts: /\.(woff|woff2|ttf|eot)$/,
  // Static assets - Cache First
  static: /\.(css|js)$/,
  // API calls - Network First
  api: /\/api\//,
  // App shell - Stale While Revalidate
  shell: /\/(index\.html)?$/
};

// Install event - Cache static resources
self.addEventListener('install', (event) => {
  console.log('Analytics AI SW: Installing...');
  
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      
      try {
        await cache.addAll(STATIC_CACHE_URLS);
        console.log('Analytics AI SW: Static files cached');
      } catch (error) {
        console.error('Analytics AI SW: Failed to cache static files', error);
      }
      
      // Skip waiting to activate immediately
      self.skipWaiting();
    })()
  );
});

// Activate event - Clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Analytics AI SW: Activating...');
  
  event.waitUntil(
    (async () => {
      // Clean up old caches
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(cacheName => cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName))
      );
      
      // Take control of all clients immediately
      await self.clients.claim();
      console.log('Analytics AI SW: Activated and took control');
    })()
  );
});

// Fetch event - Handle requests with different strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') return;
  
  // Skip chrome-extension requests
  if (url.protocol === 'chrome-extension:') return;
  
  event.respondWith(
    (async () => {
      try {
        // Handle different types of requests
        if (CACHE_STRATEGIES.images.test(url.pathname) || 
            CACHE_STRATEGIES.fonts.test(url.pathname) ||
            CACHE_STRATEGIES.static.test(url.pathname)) {
          return await cacheFirstStrategy(request);
        }
        
        if (CACHE_STRATEGIES.api.test(url.pathname)) {
          return await networkFirstStrategy(request);
        }
        
        if (CACHE_STRATEGIES.shell.test(url.pathname)) {
          return await staleWhileRevalidateStrategy(request);
        }
        
        // Default to network first for everything else
        return await networkFirstStrategy(request);
        
      } catch (error) {
        console.error('Analytics AI SW: Fetch error', error);
        
        // Return offline page for navigation requests
        if (request.mode === 'navigate') {
          const cache = await caches.open(CACHE_NAME);
          return await cache.match(OFFLINE_URL) || new Response('Offline');
        }
        
        return new Response('Network error', { status: 503 });
      }
    })()
  );
});

// Cache First Strategy - Good for static assets
async function cacheFirstStrategy(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.status === 200) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    throw error;
  }
}

// Network First Strategy - Good for API calls
async function networkFirstStrategy(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.status === 200) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    throw error;
  }
}

// Stale While Revalidate Strategy - Good for app shell
async function staleWhileRevalidateStrategy(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);
  
  // Update cache in background
  const networkPromise = fetch(request).then(response => {
    if (response.status === 200) {
      cache.put(request, response.clone());
    }
    return response;
  }).catch(() => {
    // Silent fail for background updates
  });
  
  // Return cached version immediately if available
  return cachedResponse || networkPromise;
}

// Handle background sync for analytics
self.addEventListener('sync', (event) => {
  if (event.tag === 'analytics-sync') {
    event.waitUntil(syncAnalytics());
  }
});

// Sync analytics data when online
async function syncAnalytics() {
  try {
    // Get stored analytics data from IndexedDB
    const storedData = await getStoredAnalytics();
    
    if (storedData.length > 0) {
      await fetch('/api/analytics/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(storedData)
      });
      
      await clearStoredAnalytics();
      console.log('Analytics AI SW: Synced analytics data');
    }
  } catch (error) {
    console.error('Analytics AI SW: Failed to sync analytics', error);
  }
}

// Handle push notifications
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'Новые данные в Analytics AI',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    tag: 'analytics-ai-notification',
    data: {
      timestamp: Date.now(),
      url: '/'
    },
    actions: [
      {
        action: 'open',
        title: 'Открыть',
        icon: '/icons/action-open.png'
      },
      {
        action: 'dismiss',
        title: 'Закрыть',
        icon: '/icons/action-close.png'
      }
    ],
    requireInteraction: false,
    silent: false
  };

  event.waitUntil(
    self.registration.showNotification('Analytics AI', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.openWindow(event.notification.data?.url || '/')
    );
  }
});

// Handle message from main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});

// Utility functions for IndexedDB (simplified)
async function getStoredAnalytics() {
  // Implement IndexedDB read
  return [];
}

async function clearStoredAnalytics() {
  // Implement IndexedDB clear
}