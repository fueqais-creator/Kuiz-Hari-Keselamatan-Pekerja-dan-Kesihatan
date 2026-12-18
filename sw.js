/* Service worker: simpan semua fail supaya app berjalan TANPA internet.
   Tukar VERSI setiap kali fail dikemas kini supaya kiosk memuat turun versi baharu. */
var VERSI = "kkp-v3";
var FAIL = [
  "./", "./index.html", "./manifest.webmanifest",
  "./css/style.css",
  "./js/app.js", "./js/data-soalan.js", "./js/data-soalan-kanak.js", "./js/data-hazard.js", "./js/data-hadiah.js",
  "./assets/logo.png", "./assets/icon-192.png", "./assets/icon-512.png",
  "./assets/fonts/fredoka-latin-500-normal.woff2", "./assets/fonts/fredoka-latin-600-normal.woff2", "./assets/fonts/fredoka-latin-700-normal.woff2",
  "./assets/hazard/pejabat.svg", "./assets/hazard/stor.svg",
  "./assets/hadiah/hadiah-1.svg", "./assets/hadiah/hadiah-2.svg", "./assets/hadiah/hadiah-3.svg", "./assets/hadiah/hadiah-4.svg", "./assets/hadiah/hadiah-5.svg", "./assets/hadiah/hadiah-6.svg", "./assets/hadiah/hadiah-7.svg", "./assets/hadiah/hadiah-8.svg", "./assets/hadiah/hadiah-9.svg", "./assets/hadiah/hadiah-10.svg", "./assets/hadiah/hadiah-11.svg",
  "./assets/hadiah/botol-air.svg", "./assets/hadiah/bekas-makanan.svg", "./assets/hadiah/payung.svg",
  "./assets/hadiah/mug.svg", "./assets/hadiah/beg-kain.svg", "./assets/hadiah/topi.svg",
  "./assets/hadiah/pen.svg", "./assets/hadiah/rantai-kunci.svg", "./assets/hadiah/pelekat.svg",
  "./assets/hadiah/kereta-bomba.svg", "./assets/hadiah/topi-bomba.svg", "./assets/hadiah/buku-mewarna.svg",
  "./assets/hadiah/pensel-warna.svg", "./assets/hadiah/belon.svg", "./assets/hadiah/lencana.svg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(FAIL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // cth. Google Sheets: terus ke rangkaian
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        if (res && res.ok) { var salinan = res.clone(); caches.open(VERSI).then(function (c) { c.put(e.request, salinan); }); }
        return res;
      });
    })
  );
});
