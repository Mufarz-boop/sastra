/* ==========================================================
   DAFTAR KARYA
   Menambah karya: 1) taruh PDF di assets/karya/
                   2) salin satu blok { ... }, di bawah ini

   Pilihan untuk tiap karya (boleh dikosongkan):
     file  : pdf, docx, txt, jpg, jpeg, png, webp, gif, avif, atau bmp di assets/karya/
             beberapa gambar: ['hal1.jpg', 'hal2.jpg']
     sampul: nama gambar di assets/sampul/  (rasio 2:3, mis. 800x1200)
     warna : warna sampul bawaan, mis. '#1F4E5F'
     model : model sampul bawaan, 1 sampai 5
   ========================================================== */
var DAFTAR_KARYA = [
  /* ==========================================================
    {
        judul: 'Contoh Karya',
        penulis: 'Nama Penulis',
        kategori: 'Puisi',
        kutipan: 'Ganti blok ini dengan karya pertamamu.',
        file: 'contoh.pdf',
        sampul: '',
        warna: '',
        model: ''
    },
  ========================================================== */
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
    var a = buat('a', '', 'Buka file', p);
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

  function lihatGambar(daftar, namaKarya) {
    var nomor = giliran;
    isi.textContent = '';
    daftar.forEach(function (alamat, i) {
      var lembar = buat('div', 'lembar', '', isi);
      lembar.dataset.hal = i + 1;
      var img = buat('img', '', '', lembar);
      img.alt = namaKarya + ', halaman ' + (i + 1);
      img.onload = function () { if (nomor === giliran) posisi(); };
      img.onerror = function () { if (nomor === giliran) gagal(alamat); };
      img.src = alamat;
    });
  }

  async function ambil(url) {
    var res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    return res;
  }

  async function bacaTeks(url) {
    var nomor = giliran;
    try {
      var teksKarya = await (await ambil(url)).text();
      if (nomor !== giliran) return;
      isi.textContent = '';
      buat('article', 'naskah-baca naskah-baca--teks', teksKarya, isi);
    } catch (e) {
      if (nomor === giliran) gagal(url);
    }
  }

  var pemuatWord = null;
  function muatWord() {
    if (!pemuatWord) pemuatWord = new Promise(function (siap, batal) {
      var el = buat('script', '', '', document.head);
      el.onload = siap;
      el.onerror = function () { pemuatWord = null; el.remove(); batal(); };
      el.src = new URL('../vendor/mammoth.browser.min.js', skrip).href;
    });
    return pemuatWord;
  }

  async function bacaWord(url) {
    var nomor = giliran;
    try {
      await muatWord();
      var data = await (await ambil(url)).arrayBuffer();
      var hasil = await window.mammoth.convertToHtml({ arrayBuffer: data });
      if (nomor !== giliran) return;
      var dok = new DOMParser().parseFromString(hasil.value, 'text/html');
      dok.querySelectorAll('a[href]').forEach(function (a) {
        if (!/^(https?:|mailto:|#)/i.test(a.getAttribute('href'))) a.removeAttribute('href');
      });
      isi.textContent = '';
      var artikel = buat('article', 'naskah-baca', '', isi);
      artikel.append.apply(artikel, Array.from(dok.body.childNodes));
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

  var WARNA = ['#6E2F3A', '#27496D', '#7A4A1E', '#44553A', '#4B3560', '#2B2F33', '#8A3B2B', '#1F5C5A'];

  DAFTAR_KARYA.forEach(function (k, urutan) {
    var berkas = [].concat(k.file).map(function (f) { return '../../assets/karya/' + encodeURIComponent(f); });
    var url = berkas[0];
    var berupaGambar = /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(url);
    var kartu = buat('li', 'karya', '', rak);
    var a = buat('a', 'karya__tautan', '', kartu);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';

    // Sampul bawaan: warna dan model bergiliran supaya rak tidak monoton.
    var model = Number(k.model) >= 1 && Number(k.model) <= 5 ? Number(k.model) : urutan % 5 + 1;
    var sampul = buat('span', 'karya__sampul karya__sampul--m' + model, '', a);
    sampul.style.setProperty('--kain', k.warna || WARNA[urutan % WARNA.length]);
    buat('span', 'karya__kategori', k.kategori, sampul);
    buat('span', 'karya__judul', k.judul, sampul);
    buat('span', 'karya__penulis', k.penulis, sampul);

    if (k.sampul) {
      var gambarSampul = buat('img', 'karya__gambar', '', sampul);
      var keterangan = buat('span', 'karya__keterangan', k.judul + ', ' + k.penulis, a);
      gambarSampul.alt = 'Sampul ' + k.judul;
      gambarSampul.onload = function () { sampul.classList.add('karya__sampul--gambar'); };
      // Gambar tidak ditemukan: sampul bawaan tetap tampil.
      gambarSampul.onerror = function () { gambarSampul.remove(); keterangan.remove(); };
      gambarSampul.src = '../../assets/sampul/' + encodeURIComponent(k.sampul);
    }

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
      if (berupaGambar) lihatGambar(berkas, k.judul);
      else if (/\.docx$/i.test(url)) bacaWord(url);
      else if (/\.txt$/i.test(url)) bacaTeks(url);
      else baca(url);
    });
  });

  var kosong = document.querySelector('#karya .naskah');
  if (kosong) kosong.hidden = true;
})();