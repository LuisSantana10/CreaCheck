self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data.json(); } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.titulo || 'CreaCheck', {
    body: d.corpo || 'Ainda não marcou a creatina de hoje.',
    icon: 'icon-192.png',
    tag: 'creatina-lembrete',
    data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) { if ('focus' in lista[i]) return lista[i].focus(); }
    return clients.openWindow(e.notification.data.url);
  }));
});
