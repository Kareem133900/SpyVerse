/* ============================================================
   عامل الخدمة — لعبة "كشف المستور"
   يخزن التطبيق محليًا ليعمل بدون إنترنت 100% بعد أول زيارة
   ============================================================ */
const CACHE_NAME = 'kashf-almostawar-v1';

/* التثبيت: تخزين الملفات الأساسية */
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(['./', './index.html', './logo.png', './manifest.webmanifest']))
      .catch(() => {})
  );
});

/* التفعيل: حذف النسخ القديمة */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

/* الجلب: التخزين أولًا مع تحديث من الشبكة عند توفرها */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  /* طلبات التنقل (الصفحات): قدّم النسخة المخزنة فورًا */
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then((cached) => {
        const network = fetch(request)
          .then((response) => {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  /* بقية الطلبات (خطوط، صور، ملفات): خزّن كل ما يصل */
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && (response.ok || response.type === 'opaque')) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(
          () =>
            cached ||
            new Response('', { status: 504, statusText: 'offline' })
        );
      return cached || network;
    })
  );
});
