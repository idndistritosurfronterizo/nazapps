// Nazapps - notificaciones push (Firebase Cloud Messaging)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDefoT18tEWUZm5elMlS9XoS8KULEMQW9o",
  authDomain: "videoconferencia-bf1a6.firebaseapp.com",
  projectId: "videoconferencia-bf1a6",
  storageBucket: "videoconferencia-bf1a6.firebasestorage.app",
  messagingSenderId: "449587586923",
  appId: "1:449587586923:web:e594c0bb281252b6084e2e",
  measurementId: "G-E6L78BXYDS"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const d = (payload && payload.data) || {};
  const title = d.title || 'Nazapps';
  self.registration.showNotification(title, {
    body: d.body || '',
    data: { url: d.url || './' }
  });
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list) {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});
