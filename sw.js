// Éduplateforme fonctionne uniquement en ligne : ce service worker remplace l'ancien (mode hors ligne).
// Il vide les caches, se désinscrit et recharge les pages ouvertes pour qu'elles passent par le réseau.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((cs) => cs.forEach((c) => c.navigate(c.url)))
  );
});
