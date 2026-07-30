// ============================================================================
// SERVICE WORKER - BTL_IOT PWA (Nền tảng Giám sát Vi khí hậu & AI Nấm Vân Chi Đỏ)
// Quản lý Offline Caching, Background Sync và Push Notifications
// ============================================================================

const CACHE_NAME = 'btl-iot-v1.0.0';
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/styles/globals.css',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

// 1. Sự kiện Lắp đặt (Install Event): Lưu đệm tài nguyên tĩnh (Static Caching)
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Đang khởi tạo và caching static assets...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// 2. Sự kiện Kích hoạt (Activate Event): Dọn dẹp cache cũ khi nâng cấp version
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Đã kích hoạt Service Worker phiên bản mới.');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('[Service Worker] Xóa cache cũ:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. Sự kiện Đánh bắt Request (Fetch Event): Chiến lược Network First, Fallback to Cache
self.addEventListener('fetch', (event) => {
  // Chỉ xử lý các HTTP/HTTPS request, bỏ qua Chrome Extension hoặc Firebase Realtime WebSockets
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Nếu lấy thành công từ server, cập nhật lại cache
        if (networkResponse && networkResponse.status === 200 && event.request.method === 'GET') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // Nếu mất mạng (Offline), trả về từ cache local
        console.log('[Service Worker] Mất kết nối internet. Trả về từ Cache:', event.request.url);
        return caches.match(event.request);
      })
  );
});

// 4. Lắng nghe Thông báo Đẩy (Push Notifications Event) từ Backend/Firebase
self.addEventListener('push', (event) => {
  let data = { title: '⚠️ CẢNH BÁO VI KHÍ HẬU VƯỜN NẤM', body: 'Thông số vượt ngưỡng an toàn!' };
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-192x192.png',
    vibrate: [200, 100, 200, 100, 200],
    data: {
      url: data.url || '/dashboard'
    },
    actions: [
      { action: 'open', title: '🔍 Xem chi tiết' },
      { action: 'close', title: '✖ Tắt' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// 5. Sự kiện Click vào Thông báo Đẩy (Notification Click)
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'open' || !event.action) {
    const targetUrl = event.notification.data.url || '/dashboard';
    event.waitUntil(
      clients.matchAll({ type: 'window' }).then((clientList) => {
        for (const client of clientList) {
          if (client.url.includes(targetUrl) && 'focus' in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) {
          return clients.openWindow(targetUrl);
        }
      })
    );
  }
});
