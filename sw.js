/* Service worker Be Nomads — uniquement pour les notifications push.
   Aucune mise en cache : le site continue de se charger normalement. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Be Nomads', {
    body: d.body || '',
    tag: d.tag || undefined,
    icon: 'https://iduognfftslrcresthuu.supabase.co/storage/v1/object/public/livret-images/brand/icon-192.png',
    badge: 'https://iduognfftslrcresthuu.supabase.co/storage/v1/object/public/livret-images/brand/icon-192.png',
    data: { url: d.url || '/' }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    for (const w of ws) {
      if ('focus' in w) { w.focus(); if ('navigate' in w) { try { w.navigate(url); } catch (err) {} } return; }
    }
    return self.clients.openWindow(url);
  }));
});
