self.addEventListener('push', function(event) {
  event.waitUntil(
    self.registration.showNotification('Time to save', {
      body: 'Open 365 Savings and log today\'s amount.',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: 'daily-savings-reminder',
      renotify: true
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) return list[i].focus();
      }
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});
