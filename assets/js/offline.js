/* Daftarkan service worker, periksa pembaruan, dan muat ulang
   halaman yang sedang terbuka begitu versi baru siap. */
(function () {
  if (!('serviceWorker' in navigator)) return;

  var sw = new URL('../../sw.js', document.currentScript.src);
  var sudahAda = !!navigator.serviceWorker.controller; // false = kunjungan pertama
  var memuatUlang = false;

  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!sudahAda) { sudahAda = true; return; }
    if (memuatUlang) return;
    memuatUlang = true;
    location.reload();
  });

  navigator.serviceWorker.register(sw).then(function (reg) {
    function periksa() {
      if (navigator.onLine) reg.update().catch(function () {});
    }
    periksa();
    setInterval(periksa, 60 * 1000);            // tiap 1 menit
    window.addEventListener('online', periksa); // begitu internet kembali
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) periksa();          // saat kembali ke tab/aplikasi
    });
  });
})();