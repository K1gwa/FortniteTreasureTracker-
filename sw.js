var C = 'checklist-v1';
self.addEventListener('install', function (e) {
  var files = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'icon.png'];
  for (var i = 1; i <= 26; i++) files.push('img/' + (i < 10 ? '0' : '') + i + '.jpg');
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(files); }));
});
self.addEventListener('fetch', function (e) {
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request); }));
});
