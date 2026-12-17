self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("push", (event) => {
  let data = { title: "Push Experiment", body: "Hello from GitHub Actions" };
  try { if (event.data) data = { ...data, ...event.data.json() }; }
  catch { if (event.data) data.body = event.data.text(); }
  const options = {
    body: data.body,
    icon: data.icon || "icon.svg",
    badge: data.badge || "icon.svg",
    image: data.image,
    actions: data.actions,
    tag: data.tag,
    renotify: data.renotify,
    silent: data.silent,
    vibrate: data.vibrate,
    requireInteraction: data.requireInteraction,
    timestamp: data.timestamp,
    data: { url: data.url || "./", actionUrls: data.actionUrls || {} },
  };
  Object.keys(options).forEach((k) => options[k] === undefined && delete options[k]);
  event.waitUntil(self.registration.showNotification(data.title, options));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.actionUrls?.[event.action] || event.notification.data?.url || "./";
  event.waitUntil(clients.openWindow(url));
});
