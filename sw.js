// Shows Under the Tree notifications. It doesn't store or cache any pages.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || "Under the Tree 🎄", {
    body: d.body || "Something new is under your tree.",
    icon: "icon.png",
    tag: d.tag || "under-the-tree",
    renotify: true,
    data: { url: d.url }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil((async () => {
    const open = await clients.matchAll({ type:"window", includeUncontrolled:true });
    const same = open.find(c => c.url.split("#")[0].split("?")[0] === url.split("#")[0]);
    if (same){
      try { await same.focus(); await same.navigate(url); return; } catch {}
    }
    await clients.openWindow(url);
  })());
});
