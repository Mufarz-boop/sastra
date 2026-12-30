
/* ==========================================================
   SASTRA — Ruang Sastra
   Logika halaman, katalog karya, dan pembaca karya.

   karya.js         : sumber data karya
   ruang_sastra.js  : interaksi dan tampilan karya

   Mendukung:
   - Karya berformat teks
   - Karya berformat PDF
   - Katalog karya
   - Detail karya
   - Navigasi kembali ke katalog

   Handoff, reveal, navbar, dan smooth scroll
   tetap dipertahankan.
   ========================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;


  /* ==========================================================
     A. REVEAL AWAL (HERO & NAVBAR)
     ========================================================== */

  root.dataset.phase = 'RUANG_SASTRA_REVEAL';

  function startReveal() {
    root.classList.add('is-revealing');

    requestAnimationFrame(function () {
      var anims = (
        document.getAnimations ? document.getAnimations() : []
      ).map(function (a) {
        return a.finished.catch(function () {});
      });

      Promise.all(anims).then(function () {
        root.classList.add('is-revealed');
        root.classList.remove('is-revealing');
        root.dataset.phase = 'COMPLETED';
      });
    });
  }

  if (
    window.SastraHandoff &&
    typeof window.SastraHandoff.arrive === 'function'
  ) {
    window.SastraHandoff.arrive({
      onReveal: startReveal
    });
  } else {
    root.classList.add('is-revealed');
  }


  /* ==========================================================
     B. REVEAL SAAT GULIR
     ========================================================== */

  var items = document.querySelectorAll('.sr');

  if (
    !reduceMotion &&
    'IntersectionObserver' in window &&
    items.length
  ) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -6% 0px'
    });

    // Jeda berjenjang untuk saudara sekelompok.
    document.querySelectorAll(
      '.isi, .paper__body, .hening__inner'
    ).forEach(function (group) {
      group.querySelectorAll(':scope > .sr').forEach(function (el, i) {
        el.style.setProperty('--d', (i * 100) + 'ms');
      });
    });

    root.classList.add('sr-ready');

    items.forEach(function (el) {
      io.observe(el);
    });
  }


  /* ==========================================================
     C. NAVBAR
     ========================================================== */

  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));

    toggle.setAttribute(
      'aria-label',
      open ? 'Tutup menu' : 'Buka menu'
    );

    menu.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setMenu(
      toggle.getAttribute('aria-expanded') !== 'true'
    );
  });

  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (
      e.key === 'Escape' &&
      toggle.getAttribute('aria-expanded') === 'true'
    ) {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 820) {
      setMenu(false);
    }
  });

  function onScroll() {
    nav.classList.toggle(
      'is-scrolled',
      window.scrollY > 12
    );
  }

  window.addEventListener('scroll', onScroll, {
    passive: true
  });

  onScroll();


  /* ==========================================================
     D. KATALOG KARYA
     ========================================================== */

  var daftarKarya = document.getElementById('daftar-karya');
  var karyaKosong = document.getElementById('karya-kosong');

  var detailKarya = document.getElementById('detail-karya');
  var isiDetailKarya = document.getElementById('isi-detail-karya');

  var tombolKembali = document.getElementById('kembali-karya');

  // Lokasi halaman pages/landing_page/ruang_sastra.html
  // menuju direktori utama proyek.
  var BASE_KARYA = '../../';

  // Membuat elemen HTML dengan aman.
  function buatElemen(tag, className, teks) {
    var el = document.createElement(tag);

    if (className) {
      el.className = className;
    }

    if (teks !== undefined && teks !== null) {
      el.textContent = teks;
    }

    return el;
  }

  // Memastikan data karya tersedia.
  function ambilDaftarKarya() {
    if (
      typeof DAFTAR_KARYA !== 'undefined' &&
      Array.isArray(DAFTAR_KARYA)
    ) {
      return DAFTAR_KARYA.filter(function (karya) {
        return karya &&
          karya.id &&
          karya.judul &&
          karya.penulis &&
          karya.kategori &&
          (karya.format === 'teks' || karya.format === 'pdf');
      });
    }

    return [];
  }

  // Membuat URL berdasarkan path relatif dari root proyek.
  function buatURL(path) {
    if (!path || typeof path !== 'string') {
      return '';
    }

    return BASE_KARYA + path.replace(/^\/+/, '');
  }


  /* ==========================================================
     E. MEMBUAT KARTU KARYA
     ========================================================== */

  function buatKartuKarya(karya) {
    var kartu = buatElemen('article', 'karya__kartu');

    var informasi = buatElemen('div', 'karya__informasi');

    var kategori = buatElemen(
      'span',
      'karya__kategori',
      karya.kategori
    );

    var judul = buatElemen(
      'h3',
      'karya__judul',
      karya.judul
    );

    var penulis = buatElemen(
      'p',
      'karya__penulis',
      karya.penulis
    );

    var deskripsi = buatElemen(
      'p',
      'karya__deskripsi',
      karya.deskripsi || ''
    );

    var format = buatElemen(
      'span',
      'karya__format',
      karya.format.toUpperCase()
    );

    var tombol = buatElemen(
      'button',
      'karya__baca',
      'Baca Karya'
    );

    tombol.type = 'button';

    tombol.addEventListener('click', function () {
      bukaKarya(karya.id);
    });

    informasi.appendChild(kategori);
    informasi.appendChild(judul);
    informasi.appendChild(penulis);

    if (karya.deskripsi) {
      informasi.appendChild(deskripsi);
    }

    informasi.appendChild(format);
    informasi.appendChild(tombol);

    kartu.appendChild(informasi);

    return kartu;
  }


  /* ==========================================================
     F. MENAMPILKAN KATALOG
     ========================================================== */

  function tampilkanKatalog() {
    if (!daftarKarya || !karyaKosong) {
      return;
    }

    var data = ambilDaftarKarya();

    daftarKarya.replaceChildren();

    if (data.length === 0) {
      daftarKarya.hidden = true;
      karyaKosong.hidden = false;
      return;
    }

    karyaKosong.hidden = true;
    daftarKarya.hidden = false;

    data.forEach(function (karya) {
      daftarKarya.appendChild(
        buatKartuKarya(karya)
      );
    });
  }


  /* ==========================================================
     G. MEMBUKA DETAIL KARYA
     ========================================================== */

  function bukaKarya(id) {
    if (!detailKarya || !isiDetailKarya) {
      return;
    }

    var data = ambilDaftarKarya();

    var karya = data.find(function (item) {
      return item.id === id;
    });

    if (!karya) {
      return;
    }

    isiDetailKarya.replaceChildren();

    // Informasi utama karya.
    var kategori = buatElemen(
      'p',
      'karya__kategori',
      karya.kategori
    );

    var judul = buatElemen(
      'h2',
      'karya__judul',
      karya.judul
    );

    var penulis = buatElemen(
      'p',
      'karya__penulis',
      karya.penulis
    );

    var deskripsi = buatElemen(
      'p',
      'karya__deskripsi',
      karya.deskripsi || ''
    );

    isiDetailKarya.appendChild(kategori);
    isiDetailKarya.appendChild(judul);
    isiDetailKarya.appendChild(penulis);

    if (karya.deskripsi) {
      isiDetailKarya.appendChild(deskripsi);
    }


    /* ---------- FORMAT TEKS ---------- */

    if (karya.format === 'teks') {
      var artikel = buatElemen(
        'article',
        'karya__isi'
      );

      var isi = buatElemen(
        'p',
        'karya__teks',
        karya.isi || ''
      );

      artikel.appendChild(isi);
      isiDetailKarya.appendChild(artikel);
    }


    /* ---------- FORMAT PDF ---------- */

    else if (karya.format === 'pdf') {
      if (!karya.file) {
        var pesan = buatElemen(
          'p',
          'karya__error',
          'Dokumen PDF belum tersedia.'
        );

        isiDetailKarya.appendChild(pesan);

      } else {
        var pembaca = buatElemen(
          'div',
          'karya__pdf'
        );

        var iframe = document.createElement('iframe');

        iframe.className = 'karya__pdf-frame';
        iframe.src = buatURL(karya.file);
        iframe.title = 'Dokumen PDF: ' + karya.judul;
        iframe.loading = 'lazy';

        var tautan = document.createElement('a');

        tautan.className = 'karya__pdf-link';
        tautan.href = buatURL(karya.file);
        tautan.target = '_blank';
        tautan.rel = 'noopener noreferrer';
        tautan.textContent = 'Buka PDF di tab baru';

        pembaca.appendChild(iframe);
        pembaca.appendChild(tautan);

        isiDetailKarya.appendChild(pembaca);
      }
    }


    /* ---------- TAMPILKAN DETAIL ---------- */

    daftarKarya.hidden = true;

    if (karyaKosong) {
      karyaKosong.hidden = true;
    }

    detailKarya.hidden = false;

    detailKarya.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }


  /* ==========================================================
     H. KEMBALI KE KATALOG
     ========================================================== */

  function kembaliKeKatalog() {
    if (!detailKarya || !daftarKarya) {
      return;
    }

    detailKarya.hidden = true;
    isiDetailKarya.replaceChildren();

    daftarKarya.hidden = false;

    daftarKarya.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  if (tombolKembali) {
    tombolKembali.addEventListener(
      'click',
      kembaliKeKatalog
    );
  }


  /* ==========================================================
     I. INISIALISASI KATALOG
     ========================================================== */

  tampilkanKatalog();


  /* ==========================================================
     J. SMOOTH SCROLL UNTUK TAUTAN JANGKAR
     (#karya, #tentang)
     ========================================================== */

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.getElementById(
        a.getAttribute('href').slice(1)
      );

      if (!target) {
        return;
      }

      e.preventDefault();

      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });

      if (history.replaceState) {
        history.replaceState(
          null,
          '',
          a.getAttribute('href')
        );
      }
    });
  });

})();
