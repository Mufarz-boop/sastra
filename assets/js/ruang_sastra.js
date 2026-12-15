/* ==========================================================
   SASTRA — Ruang Sastra (logika halaman)
   Pola sama dengan Tentang dan Ensiklopedia: handoff.js menangani
   transisi dari Gateway (bila ada); di sini hanya reveal hero,
   reveal saat gulir, navbar, dan smooth scroll untuk tautan jangkar.
   Tidak ada pencarian, filter, atau data karya (belum ada sumber data).
   ========================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Reveal awal (hero & navbar) ---------- */
  root.dataset.phase = 'RUANG_SASTRA_REVEAL';

  function startReveal() {
    root.classList.add('is-revealing');
    requestAnimationFrame(function () {
      var anims = (document.getAnimations ? document.getAnimations() : []).map(function (a) {
        return a.finished.catch(function () {});
      });
      Promise.all(anims).then(function () {
        root.classList.add('is-revealed');
        root.classList.remove('is-revealing');
        root.dataset.phase = 'COMPLETED';
      });
    });
  }

  if (window.SastraHandoff && typeof window.SastraHandoff.arrive === 'function') {
    window.SastraHandoff.arrive({ onReveal: startReveal });
  } else {
    root.classList.add('is-revealed');
  }

  /* ---------- Reveal saat gulir ---------- */
  var items = document.querySelectorAll('.sr');
  if (!reduceMotion && 'IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    // jeda berjenjang untuk saudara sekelompok
    document.querySelectorAll('.isi, .paper__body, .hening__inner').forEach(function (group) {
      group.querySelectorAll(':scope > .sr').forEach(function (el, i) {
        el.style.setProperty('--d', (i * 100) + 'ms');
      });
    });

    root.classList.add('sr-ready');
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Navbar ---------- */
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    menu.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 820) setMenu(false); });

  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Smooth scroll untuk tautan jangkar (#karya, #tentang) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.getElementById(a.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
    });
  });

  /* ==========================================================
     Karya: daftar, filter, pencarian, dan pembaca.
     Data ada di karya.js (window.KARYA).
     ========================================================== */
  var KATEGORI = [
    ['puisi', 'Puisi'], ['prosa', 'Prosa'], ['cerpen', 'Cerpen'],
    ['esai', 'Esai'], ['monolog', 'Monolog'], ['catatan', 'Catatan']
  ];
  var NAMA = {};
  KATEGORI.forEach(function (k) { NAMA[k[0]] = k[1]; });

  var karya = (window.KARYA || []).filter(function (k) {
    var ok = k && k.id && k.judul && k.isi && NAMA[k.kategori];
    if (!ok && window.console) console.warn('Karya dilewati (kolom id, judul, isi, atau kategori tidak valid):', k);
    return ok;
  }).sort(function (a, b) { return String(b.tanggal || '').localeCompare(String(a.tanggal || '')); });

  var daftar = document.getElementById('karya-daftar');
  var alat = document.getElementById('karya-alat');
  var filterBox = document.getElementById('karya-filter');
  var cari = document.getElementById('karya-cari');
  var kosong = document.getElementById('karya-kosong');
  var baca = document.getElementById('baca');
  var kategoriAktif = 'semua', kataCari = '', terlihat = [], aktifId = null, pemicu = null;

  function el(tag, teks, kelas, induk) {
    var n = document.createElement(tag);
    if (teks) n.textContent = teks;
    if (kelas) n.className = kelas;
    if (induk) induk.appendChild(n);
    return n;
  }
  function tanggalIndo(t) {
    var d = new Date(t + 'T00:00:00');
    return isNaN(d) ? '' : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function menitBaca(teks) {
    return Math.max(1, Math.round(teks.split(/\s+/).filter(Boolean).length / 200));
  }
  function kutipan(k) {
    if (k.kutipan) return k.kutipan;
    var t = k.isi.replace(/\s+/g, ' ').trim();
    return t.length > 140 ? t.slice(0, 140).replace(/\s+\S*$/, '') + '…' : t;
  }
  function cocok(k) {
    if (kategoriAktif !== 'semua' && k.kategori !== kategoriAktif) return false;
    if (!kataCari) return true;
    var gudang = [k.judul, k.penulis, kutipan(k)].concat(k.tag || []).join(' ').toLowerCase();
    return kataCari.split(/\s+/).every(function (w) { return gudang.indexOf(w) > -1; });
  }

  function hitungKategori() {
    KATEGORI.forEach(function (k) {
      var n = karya.filter(function (x) { return x.kategori === k[0]; }).length;
      document.querySelectorAll('[data-hitung="' + k[0] + '"]').forEach(function (s) {
        s.textContent = n ? n + ' karya' : 'Belum ada karya';
      });
    });
  }

  function buatFilter() {
    filterBox.textContent = '';
    [['semua', 'Semua']].concat(KATEGORI).forEach(function (k) {
      var n = k[0] === 'semua' ? karya.length : karya.filter(function (x) { return x.kategori === k[0]; }).length;
      if (k[0] !== 'semua' && !n) return; // kategori tanpa karya tidak ditampilkan
      var b = el('button', k[1] + ' ', 'karya-chip', filterBox);
      b.type = 'button';
      b.dataset.kat = k[0];
      b.setAttribute('aria-pressed', String(kategoriAktif === k[0]));
      el('span', String(n), '', b);
      b.onclick = function () { pilihKategori(k[0]); };
    });
  }

  function pilihKategori(k) {
    kategoriAktif = k;
    buatFilter();
    gambarDaftar();
  }

  function gambarDaftar() {
    terlihat = karya.filter(cocok);
    daftar.textContent = '';
    if (!karya.length) return;
    if (!terlihat.length) {
      el('p', 'Tidak ada karya yang cocok. Coba kata kunci atau kategori lain.', 'karya-kosong-cari', daftar);
      return;
    }
    terlihat.forEach(function (k) {
      var kartu = el('article', '', 'karya-kartu', daftar);
      var meta = el('p', '', 'karya-kartu__meta', kartu);
      el('span', NAMA[k.kategori], '', meta);
      el('span', menitBaca(k.isi) + ' menit baca', '', meta);
      var h = el('h3', '', 'karya-kartu__judul', kartu);
      var a = el('a', k.judul, '', h);
      a.href = '#baca-' + k.id;
      el('p', k.penulis || '', 'karya-kartu__penulis', kartu);
      el('p', kutipan(k), 'karya-kartu__kutipan', kartu);
      var l = el('a', 'Baca karya', 'link-quiet', kartu);
      l.href = '#baca-' + k.id;
    });
  }

  /* ---------- Pembaca ---------- */
  var ukuran = 1.15;
  try { ukuran = parseFloat(localStorage.getItem('sastra-huruf')) || ukuran; } catch (e) {}
  function setUkuran(v) {
    ukuran = Math.min(1.9, Math.max(0.95, v));
    baca.style.setProperty('--huruf', ukuran + 'rem');
    try { localStorage.setItem('sastra-huruf', String(ukuran)); } catch (e) {}
  }

  function isiTeks(k, induk) {
    induk.textContent = '';
    induk.className = 'baca__isi' + (k.kategori === 'puisi' ? ' baca__isi--puisi' : '');
    k.isi.replace(/\r/g, '').trim().split(/\n\s*\n/).forEach(function (blok) {
      el('p', blok.trim(), '', induk);
    });
  }

  function bukaKarya(id, dariTautan) {
    var i = karya.findIndex(function (k) { return k.id === id; });
    if (i < 0) return;
    var k = karya[i];
    aktifId = id;
    if (!terlihat.some(function (x) { return x.id === id; })) terlihat = karya.slice();
    document.getElementById('baca-meta').textContent =
      NAMA[k.kategori] + (k.tanggal ? ' · ' + tanggalIndo(k.tanggal) : '') + ' · ' + menitBaca(k.isi) + ' menit baca';
    document.getElementById('baca-judul').textContent = k.judul;
    document.getElementById('baca-penulis').textContent = k.penulis ? 'oleh ' + k.penulis : '';
    isiTeks(k, document.getElementById('baca-isi'));
    var p = terlihat.findIndex(function (x) { return x.id === id; });
    document.getElementById('baca-sebelum').disabled = p <= 0;
    document.getElementById('baca-sesudah').disabled = p < 0 || p >= terlihat.length - 1;
    document.getElementById('baca-salin').textContent = 'Salin tautan';
    if (!baca.open) { pemicu = document.activeElement; baca.showModal(); }
    baca.scrollTop = 0;
    document.title = k.judul + ' · Ruang Sastra';
    if (!dariTautan && history.replaceState) history.replaceState(null, '', '#baca-' + id);
  }

  function tutupBaca() {
    if (baca.open) baca.close();
  }
  baca.addEventListener('close', function () {
    document.title = 'Ruang Sastra';
    aktifId = null;
    if (/^#baca-/.test(location.hash) && history.replaceState) history.replaceState(null, '', '#karya');
    if (pemicu && pemicu.focus) pemicu.focus();
  });
  baca.addEventListener('click', function (e) { if (e.target === baca) tutupBaca(); });

  function tetangga(arah) {
    var p = terlihat.findIndex(function (x) { return x.id === aktifId; });
    var t = terlihat[p + arah];
    if (t) bukaKarya(t.id);
  }

  function dariHash() {
    var m = location.hash.match(/^#baca-(.+)$/);
    if (m) bukaKarya(decodeURIComponent(m[1]), true);
  }

  if (baca && daftar) {
    setUkuran(ukuran);
    document.getElementById('baca-kecil').onclick = function () { setUkuran(ukuran - 0.1); };
    document.getElementById('baca-besar').onclick = function () { setUkuran(ukuran + 0.1); };
    document.getElementById('baca-tutup').onclick = tutupBaca;
    document.getElementById('baca-sebelum').onclick = function () { tetangga(-1); };
    document.getElementById('baca-sesudah').onclick = function () { tetangga(1); };
    document.getElementById('baca-salin').onclick = function () {
      var tombol = this, url = location.href.split('#')[0] + '#baca-' + aktifId;
      function selesai(ok) { tombol.textContent = ok ? 'Tautan disalin' : 'Salin manual: ' + url; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { selesai(true); }, function () { selesai(false); });
      else selesai(false);
    };
    baca.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') tetangga(-1);
      if (e.key === 'ArrowRight') tetangga(1);
    });

    hitungKategori();
    if (karya.length) {
      kosong.hidden = true;
      alat.hidden = false;
      buatFilter();
      gambarDaftar();
      cari.addEventListener('input', function () { kataCari = cari.value.toLowerCase().trim(); gambarDaftar(); });
      document.querySelectorAll('.isi__lihat').forEach(function (a) {
        a.addEventListener('click', function () {
          if (karya.some(function (k) { return k.kategori === a.dataset.kat; })) pilihKategori(a.dataset.kat);
        });
      });
      daftar.addEventListener('click', function (e) {
        var a = e.target.closest('a[href^="#baca-"]');
        if (!a) return;
        e.preventDefault();
        bukaKarya(a.getAttribute('href').slice(6));
      });
      window.addEventListener('hashchange', dariHash);
      dariHash();
    }
  }
})();