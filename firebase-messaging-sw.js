importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCF7wzo0pniWjyXCYOhoeipMqiGJatFfbs",
  authDomain: "manish-doorstep.firebaseapp.com",
  projectId: "manish-doorstep",
  storageBucket: "manish-doorstep.firebasestorage.app",
  messagingSenderId: "529141367663",
  appId: "1:529141367663:web:e82fa7c2210bd7abea9e9a",
  measurementId: "G-R0FEVRJF0K"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Manish Photocopy & Stationery';
  const options = {
    body: payload.notification?.body || 'नया अपडेट आया है!',
    vibrate: [200, 100, 200]
  };
  self.registration.showNotification(title, options);
});
