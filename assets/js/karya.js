/* ==========================================================
   DAFTAR KARYA
   Menambah karya: 1) taruh PDF di assets/karya/
                   2) salin satu blok { ... }, di bawah ini
   ========================================================== */
var DAFTAR_KARYA = [
  {
    judul: 'Contoh Karya',
    penulis: 'Nama Penulis',
    kategori: 'Puisi', // Puisi, Prosa, Cerpen, Esai, Monolog, Catatan
    kutipan: 'Ganti blok ini dengan karya pertamamu.',
    file: 'contoh.pdf'
  },
];

(function () {
  'use strict';
  if (typeof document === 'undefined') return; // file ini juga dibaca sw.js

  var skrip = document.currentScript.src;
  var rak = document.getElementById('daftar-karya');
  if (!rak || !DAFTAR_KARYA.length) return;

  function buat(tag, kelas, teks, induk) {
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks) e.textContent = teks;
    if (induk) induk.appendChild(e);
    return e;
  }

  var dialog = buat('dialog', 'pembaca', '', document.body);
  dialog.setAttribute('aria-labelledby', 'pembaca-judul');
  var kepala = buat('div', 'pembaca__kepala', '', dialog);
  var teks = buat('div', 'pembaca__teks', '', kepala);
  var judul = buat('h2', 'pembaca__judul', '', teks);
  judul.id = 'pembaca-judul';
  var info = buat('p', 'pembaca__info', '', teks);
  info.setAttribute('aria-live', 'polite');
  var tutup = buat('button', 'pembaca__tutup', 'Tutup', kepala);
  tutup.type = 'button';
  var isi = buat('div', 'pembaca__isi', '', dialog);
  isi.tabIndex = 0;

  var giliran = 0, tugas = null, pengamat = null;

  tutup.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('close', function () {
    if (!dialog.open) bersihkan();
    document.documentElement.style.overflow = '';
  });

  function bersihkan() {
    giliran++;
    if (pengamat) pengamat.disconnect();
    if (tugas) tugas.destroy();
    pengamat = tugas = null;
    isi.textContent = '';
  }

  function gagal(url) {
    info.textContent = '';
    isi.textContent = '';
    var p = buat('p', 'pembaca__pesan', 'Karya belum bisa ditampilkan. ', isi);
    var a = buat('a', '', 'Buka file PDF', p);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  }

  // Setiap halaman PDF digambar sebagai lembar kertas, tanpa toolbar browser.
  async function baca(url) {
    var nomor = giliran;
    try {
      var pdfjs = await import(new URL('../vendor/pdf.min.mjs', skrip).href);
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', skrip).href;
      if (nomor !== giliran) return;
      tugas = pdfjs.getDocument({ url: url, isEvalSupported: false });
      var pdf = await tugas.promise;
      var pertama = await pdf.getPage(1);
      if (nomor !== giliran) return;
      var ukuran = pertama.getViewport({ scale: 1 });
      isi.textContent = '';

      pengamat = new IntersectionObserver(function (entri) {
        entri.forEach(function (e) {
          if (e.isIntersecting && !e.target.firstChild) gambar(pdf, e.target, nomor, url);
        });
      }, { root: isi, rootMargin: '600px 0px' });

      for (var i = 1; i <= pdf.numPages; i++) {
        var lembar = buat('div', 'lembar', '', isi);
        lembar.dataset.hal = i;
        lembar.style.aspectRatio = ukuran.width + ' / ' + ukuran.height;
        pengamat.observe(lembar);
      }
      posisi();
    } catch (e) {
      if (nomor === giliran) gagal(url);
    }
  }

  async function gambar(pdf, lembar, nomor, url) {
    var kanvas = buat('canvas', '', '', lembar);
    try {
      var hal = await pdf.getPage(Number(lembar.dataset.hal));
      var dasar = hal.getViewport({ scale: 1 });
      var tajam = Math.min(window.devicePixelRatio || 1, 2);
      var vp = hal.getViewport({ scale: lembar.clientWidth * tajam / dasar.width });
      lembar.style.aspectRatio = dasar.width + ' / ' + dasar.height;
      kanvas.width = vp.width;
      kanvas.height = vp.height;
      kanvas.setAttribute('role', 'img');
      kanvas.setAttribute('aria-label', 'Halaman ' + lembar.dataset.hal);
      await hal.render({ canvasContext: kanvas.getContext('2d'), viewport: vp }).promise;
    } catch (e) {
      if (nomor === giliran) gagal(url);
    }
  }

  function posisi() {
    var semua = isi.querySelectorAll('.lembar');
    if (!semua.length) return;
    var tengah = isi.getBoundingClientRect().top + isi.clientHeight / 2, kini = 1;
    semua.forEach(function (l) {
      if (l.getBoundingClientRect().top < tengah) kini = l.dataset.hal;
    });
    var tulisan = 'Halaman ' + kini + ' dari ' + semua.length;
    if (info.textContent !== tulisan) info.textContent = tulisan;
  }
  isi.addEventListener('scroll', posisi, { passive: true });

  var IKON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-2-1.6-5-2-9-1v14c4-1 7-.6 9 1 2-1.6 5-2 9-1V5c-4-1-7-.6-9 1zm0 0v14"/></svg>';

  DAFTAR_KARYA.forEach(function (k) {
    var url = '../../assets/karya/' + encodeURIComponent(k.file);
    var kartu = buat('li', 'karya', '', rak);
    var a = buat('a', 'karya__tautan', '', kartu);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';

    var sampul = buat('span', 'karya__sampul karya__sampul--' + k.kategori.toLowerCase(), '', a);
    buat('span', 'karya__kategori', k.kategori, sampul);
    buat('span', 'karya__judul', k.judul, sampul);
    buat('span', 'karya__penulis', k.penulis, sampul);
    buat('span', 'karya__kutipan', k.kutipan, a);
    var tombol = buat('span', 'karya__baca', '', a);
    tombol.innerHTML = IKON;
    buat('span', '', 'Baca karya', tombol);

    a.addEventListener('click', function (e) {
      if (!dialog.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      bersihkan();
      judul.textContent = k.judul;
      info.textContent = '';
      buat('p', 'pembaca__pesan', 'Membuka karya…', isi);
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
      isi.scrollTop = 0;
      baca(url);
    });
  });

  var kosong = document.querySelector('#karya .naskah');
  if (kosong) kosong.hidden = true;
})();