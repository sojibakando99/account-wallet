importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyBOjq7yHlaJ-IRxRmebB9gPdWK5KeeugS4',
  authDomain: 'account-wallet-66ad3.firebaseapp.com',
  projectId: 'account-wallet-66ad3',
  storageBucket: 'account-wallet-66ad3.firebasestorage.app',
  messagingSenderId: '894859700569',
  appId: '1:894859700569:web:c775e3c1c11574da4c8448'
});

// অ্যাপ বন্ধ থাকলে এখান থেকে নোটিফিকেশন দেখানো হয়
firebase.messaging().onBackgroundMessage(payload => {
  const data = payload.data || {};
  return self.registration.showNotification(data.title || 'নতুন মেসেজ', {
    body: data.body || 'আপনার একটি নতুন মেসেজ এসেছে',
    icon: 'icon-192.png',
    tag: 'amar-hisab-message',
    renotify: true
  });
});

// নোটিফিকেশনে চাপ দিলে অ্যাপ খুলবে
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : clients.openWindow(self.registration.scope);
  }));
});

self.addEventListener('fetch', () => {});
