/* Service worker SASTRA — membuat situs bisa dibuka tanpa internet.
   Harus berada di folder paling atas (sejajar dengan index.html). */
// Daftar PDF diambil dari karya.js, jadi tidak perlu ditulis ulang di sini.
importScripts('assets/js/karya.js');

const CACHE = 'sastra-v15';

/* Semua berkas yang disimpan sejak kunjungan pertama.
   Tambahkan di sini setiap kali membuat halaman/berkas baru. */
const BERKAS = [
  './',
  'index.html',
  'pages/landing_page/beranda.html',
  'pages/landing_page/ensiklopedia.html',
  'pages/landing_page/ruang_sastra.html',
  'pages/ensiklopedia/aula_perpustakaan.html',
  'pages/ensiklopedia/kosakata.html',
  'assets/css/tokens.css',
  'assets/css/index.css',
  'assets/css/beranda.css',
  'assets/css/ensiklopedia.css',
  'assets/css/ruang_sastra.css',
  'assets/css/aula_perpustakaan.css',
  'assets/css/kosakata.css',
  'assets/js/offline.js',
  'assets/js/index.js',
  'assets/js/handoff.js',
  'assets/js/beranda.js',
  'assets/js/ensiklopedia.js',
  'assets/js/karya.js',
  'assets/vendor/pdf.min.mjs',
  'assets/vendor/mammoth.browser.min.js',
  'assets/vendor/pdf.worker.min.mjs',
  'assets/js/ruang_sastra.js',
  'assets/js/aula_perpustakaan.js',
  'assets/js/kosakata.js',
  'assets/js/artikel.js',
  'assets/icon/favicon.svg',
  'assets/image/gateway_background.png',
  'assets/image/lanskap-malam.svg'
];

const FONT_HOST = ['fonts.googleapis.com', 'fonts.gstatic.com'];

/* Simpan juga Google Fonts: baca tautan font di tiap halaman,
   lalu unduh CSS dan berkas fontnya. */
async function simpanFont(cache) {
  const css = new Set();
  for (const b of BERKAS.filter(b => b.endsWith('.html'))) {
    const res = await cache.match(b);
    const html = await res.text();
    (html.match(/https:\/\/fonts\.googleapis\.com\/css2[^"']+/g) || [])
      .forEach(u => css.add(u.replace(/&amp;/g, '&')));
  }
  for (const u of css) {
    const res = await fetch(u);
    if (!res.ok) continue;
    await cache.put(u, res.clone());
    const font = (await res.text()).match(/https:\/\/fonts\.gstatic\.com[^)]+/g) || [];
    await Promise.all(font.map(f => cache.add(f)));
  }
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(BERKAS.map(b => new Request(b, { cache: 'reload' })));
    // PDF yang salah nama tidak boleh menggagalkan mode offline.
    const tambahan = DAFTAR_KARYA.flatMap(k => [
      ...[].concat(k.file).map(f => 'assets/karya/' + encodeURIComponent(f)),
      ...(k.sampul ? ['assets/sampul/' + encodeURIComponent(k.sampul)] : [])
    ]);
    await Promise.all(tambahan.map(f => cache.add(f).catch(() => {})));
    await simpanFont(cache).catch(() => {}); // font gagal tidak membatalkan pemasangan
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k.startsWith('sastra-') && k !== CACHE) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Font jarang berubah: ambil dari simpanan dulu.
  if (FONT_HOST.includes(url.hostname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const ada = await cache.match(req, { ignoreVary: true });
      if (ada) return ada;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  if (url.origin !== location.origin) return;

  // Berkas situs: internet dulu (agar selalu terbaru), simpanan bila offline.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res.ok) cache.put(url.origin + url.pathname, res.clone());
      return res;
    } catch (err) {
      // ignoreSearch: kosakata.html?mahavarga=M-001 tetap ditemukan
      const ada = await cache.match(req, { ignoreSearch: true, ignoreVary: true });
      if (ada) return ada;
      throw err;
    }
  })());
});