/**
 * Notification delivery inside the service worker. Imported into the
 * Workbox-generated SW via `workbox.importScripts` in vite.config.js.
 *
 * The page (src/core/notifications.js) writes the day's notification plan
 * into IndexedDB; here we deliver whatever is due when Chrome fires a
 * Periodic Background Sync (only for installed PWAs, at a frequency the
 * browser chooses), and focus/open the app when a notification is tapped.
 * DB/store/key names and the `sent` map format must match notifications.js.
 */

const DB_NAME = 'eaoa-notify';
const STORE = 'kv';
const SYNC_TAG = 'eaoa-notify';
// Relative to the SW's scope, so it works under a sub-path (GitHub Pages).
const APP_URL = self.registration.scope;
const ICON = new URL('icons/icon-192.png', APP_URL).href;
const SENT_RETENTION_MS = 3 * 24 * 60 * 60 * 1000;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idb(mode, fn) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(req && req.result);
    tx.onerror = () => reject(tx.error);
  });
}

async function deliverDue() {
  const now = Date.now();
  const plan = (await idb('readonly', (s) => s.get('plan'))) || [];
  const sent = (await idb('readonly', (s) => s.get('sent'))) || {};
  for (const item of plan) {
    if (sent[item.id] || item.at > now || item.expires <= now) continue;
    await self.registration.showNotification(item.title, {
      body: item.body,
      tag: item.id,
      icon: ICON,
      badge: ICON,
      data: { url: APP_URL }
    });
    sent[item.id] = now;
  }
  for (const id of Object.keys(sent)) {
    if (now - sent[id] > SENT_RETENTION_MS) delete sent[id];
  }
  await idb('readwrite', (s) => s.put(sent, 'sent'));
}

self.addEventListener('periodicsync', (event) => {
  if (event.tag === SYNC_TAG) event.waitUntil(deliverDue());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      for (const client of windows) {
        if ('focus' in client) return client.focus();
      }
      return self.clients.openWindow((event.notification.data && event.notification.data.url) || APP_URL);
    })
  );
});
