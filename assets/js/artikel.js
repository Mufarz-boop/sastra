/* Artikel asli dari Wikipedia bahasa Indonesia (CC BY-SA 4.0) + pembahasannya.
   Artikel diunduh otomatis saat online, lalu disimpan agar bisa dibaca offline.
   Untuk mengganti artikel: ubah judulnya (harus sama dengan judul di Wikipedia)
   dan sesuaikan pembahasannya. */
(function () {
  'use strict';

  // [judul artikel Wikipedia, kata Devanagari, gambar (path SVG), pembahasan: [pertanyaan, jawaban]]
  var TOPIK = {
    'M-001': ['Alam', 'प्रकृति', 'M5 80L35 35L52 60L66 42L95 80ZM72 14a9 9 0 1 0 .1 0', [
      ['Apakah manusia bagian dari alam?', 'Artikel memasukkan manusia sebagai bagian dari alam, tetapi mencatat bahwa kegiatan manusia sering dipisahkan dari fenomena alam lain. Pembedaan alami dan buatan lahir dari cara pandang itu.'],
      ['Mengapa air dan atmosfer disorot?', 'Keduanya penopang kehidupan: sebagian besar permukaan Bumi tertutup air, sedangkan atmosfer menjaga panas dan lapisan ozonnya menahan sinar UV.'],
      ['Apa pesan utamanya?', 'Dampak manusia lewat polusi, penggundulan hutan, dan eksploitasi sangat besar. Memahami ekosistem adalah langkah awal untuk menjaganya.']]],
    'M-002': ['Organisme', 'जीव', 'M50 85C20 75 10 55 12 42C30 42 45 55 50 85C55 55 70 42 88 42C90 55 80 75 50 85ZM50 70C35 50 38 30 50 15C62 30 65 50 50 70Z', [
      ['Apa yang membuat sesuatu disebut organisme?', 'Menurut artikel, ia individu yang menjalankan fungsi kehidupan dan tersusun atas sel.'],
      ['Mengapa virus diperdebatkan?', 'Virus tidak dapat bereproduksi atau bermetabolisme sendiri, sehingga biasanya tidak dianggap organisme.'],
      ['Apa arti kesamaan kode genetik?', 'Itu mendukung gagasan bahwa makhluk hidup berasal dari nenek moyang bersama.']]],
    'M-003': ['Anatomi', 'शरीर', 'M50 12a11 11 0 1 0 .1 0M50 34V65M22 45L50 38L78 45M32 90L50 65L68 90', [
      ['Apa beda anatomi dan fisiologi?', 'Anatomi menitikberatkan susunan atau struktur tubuh, sedangkan fisiologi pada cara kerjanya.'],
      ['Bagaimana tubuh bisa dipelajari?', 'Dahulu terutama lewat diseksi; kini juga lewat endoskopi dan pencitraan seperti sinar-X dan MRI.'],
      ['Apa pelajaran dari sejarahnya?', 'Pengetahuan tubuh dibangun banyak peradaban dan terus dikoreksi, dari Yunani, ilmuwan Muslim, hingga Vesalius.']]],
    'M-004': ['Pikiran', 'मनस्', 'M50 12C28 12 18 28 20 44C10 52 16 70 30 70C32 84 48 88 50 78C52 88 68 84 70 70C84 70 90 52 80 44C82 28 72 12 50 12ZM50 12V78', [
      ['Apa saja yang termasuk berpikir?', 'Dalam arti sempit: menilai, menyimpulkan, dan memecahkan masalah secara sadar. Dalam arti luas: semua proses mental, termasuk yang tak disadari.'],
      ['Apa hubungan pikiran dan bahasa?', 'Keduanya saling terkait; lewat diskusi, pikiran diuji dan diperkaya.'],
      ['Perlu dibaca kritis', 'Angka pembagian pikiran sadar dan bawah sadar (bila masih tercantum) tidak punya dasar ilmiah yang kuat.']]],
    'M-005': ['Emosi', 'रस', 'M50 85C10 58 8 30 28 20C40 15 48 22 50 32C52 22 60 15 72 20C92 30 90 58 50 85Z', [
      ['Apa beda emosi dan suasana hati?', 'Emosi adalah perasaan kuat yang tertuju pada sesuatu; suasana hati bertahan lebih lama.'],
      ['Apakah emosi mengganggu nalar?', 'Tidak selalu. Artikel menyebut emosi memberi informasi penting bagi pemikiran rasional.'],
      ['Mengapa pengaturan emosi penting?', 'Menampilkan perasaan yang tidak sesuai dengan yang dirasakan, misalnya dalam pekerjaan, dapat melelahkan.']]],
    'M-006': ['Masyarakat', 'समाज', 'M30 22a10 10 0 1 0 .1 0M70 22a10 10 0 1 0 .1 0M50 40a11 11 0 1 0 .1 0M10 70C12 44 40 44 40 52M90 70C88 44 60 44 60 52M28 90C28 58 72 58 72 90', [
      ['Apakah kerumunan termasuk masyarakat?', 'Bukan. Masyarakat memerlukan interaksi berkesinambungan, adat, dan rasa identitas bersama.'],
      ['Apa yang membuat masyarakat bertahan?', 'Di antaranya kemampuan berlanjut lintas generasi, kepemimpinan, dan kebudayaan.'],
      ['Apa yang mengubah masyarakat?', 'Informasi, modal, teknologi, ideologi atau agama, kebijakan, dan prakarsa individu.']]],
    'M-007': ['Keluarga', 'कुल', 'M50 90V45M50 62L28 48M50 55L74 38M50 10a18 18 0 1 0 .1 0M24 28a12 12 0 1 0 .1 0M78 18a12 12 0 1 0 .1 0M30 90H70', [
      ['Apa yang mengikat sebuah keluarga?', 'Hubungan darah, perkawinan, atau pengangkatan.'],
      ['Apa saja fungsinya?', 'Antara lain pendidikan, sosialisasi, agama, ekonomi, rekreasi, biologis, dan kasih sayang.'],
      ['Perlu direnungkan', 'Pembagian peran ayah dan ibu yang disebut artikel adalah satu pola. Banyak keluarga kini berbagi peran secara berbeda.']]],
    'M-008': ['Identitas', 'आत्मन्', 'M50 14C26 14 24 46 30 62C36 80 44 88 50 88C56 88 64 80 70 62C76 46 74 14 50 14ZM36 44H45M55 44H64M41 68Q50 74 59 68', [
      ['Dari mana identitas terbentuk?', 'Dari keluarga, budaya, gender, etnis, dan sosialisasi.'],
      ['Apa beda identitas pribadi dan kelompok?', 'Yang pribadi menonjolkan ciri unik seseorang; yang kelompok menonjolkan keanggotaan. Budaya berbeda memberi tekanan berbeda.'],
      ['Apakah identitas tetap?', 'Tidak selalu. Kebangsaan, misalnya, dapat diperoleh lewat naturalisasi.']]],
    'M-009': ['Agama', 'धर्म', 'M50 10a40 40 0 1 0 .1 0M50 40a10 10 0 1 0 .1 0M50 10V40M50 60V90M10 50H40M60 50H90M22 22L43 43M57 57L78 78M78 22L57 43M43 57L22 78', [
      ['Mengapa agama sulit didefinisikan?', 'Bentuk dan pengalamannya sangat beragam, sehingga para ahli memakai pendekatan berbeda.'],
      ['Dari mana kata "agama"?', 'Dari bahasa Sanskerta, sedangkan "religi" dari bahasa Latin.'],
      ['Bagaimana hidup dalam keberagaman?', 'Artikel menyinggung dialog antaragama: saling memahami tanpa harus menyeragamkan keyakinan.']]],
    'M-010': ['Pengetahuan', 'विद्या', 'M50 30C38 20 22 20 10 24V78C22 74 38 74 50 84C62 74 78 74 90 78V24C78 20 62 20 50 30ZM50 30V84', [
      ['Apa beda pengetahuan dan informasi?', 'Pengetahuan sudah dipahami sehingga dapat mengarahkan tindakan; informasi belum tentu.'],
      ['Apa itu pengetahuan implisit?', 'Pengetahuan yang melekat pada pengalaman dan sulit dijelaskan, misalnya cara bersepeda.'],
      ['Dari mana kita tahu sesuatu?', 'Dari tradisi, pancaindra, akal, dan intuisi. Masing-masing perlu diuji dengan cara berbeda.']]],
    'M-011': ['Budaya', 'कला', 'M38 76a10 8 0 1 0 .1 0M48 82V20L82 12V66M72 60a10 8 0 1 0 .1 0M48 34L82 26', [
      ['Apa saja wujud kebudayaan?', 'Gagasan, aktivitas, dan benda hasil karya.'],
      ['Di mana letak kesenian?', 'Kesenian adalah salah satu unsur kebudayaan, bersama bahasa, teknologi, religi, dan lainnya.'],
      ['Bagaimana budaya berubah?', 'Lewat lingkungan, penemuan, dan kontak antarbudaya, yang bisa melahirkan akulturasi atau asimilasi.']]],
    'M-012': ['Bahasa', 'भाषा', 'M12 18H70V56H38L22 70V56H12ZM78 36H90V74H80V86L66 74H46V64', [
      ['Apa keistimewaan bahasa manusia?', 'Ia produktif, rekursif, dan dapat membicarakan hal yang tidak hadir.'],
      ['Apakah bahasa harus bersuara?', 'Tidak. Bahasa isyarat adalah bahasa alami; bahasa juga bisa disandikan menjadi tulisan atau braille.'],
      ['Mengapa kepunahan bahasa penting?', 'Banyak bahasa terancam punah, padahal bahasa menandai identitas penuturnya.']]],
    'M-013': ['Waktu', 'काल', 'M28 12H72M28 88H72M32 12C32 36 50 42 50 50C50 58 32 64 32 88M68 12C68 36 50 42 50 50C50 58 68 64 68 88M40 80H60', [
      ['Apa dasar penghitungan waktu?', 'Gejala alam: rotasi Bumi, peredarannya mengelilingi Matahari, dan siklus Bulan.'],
      ['Apakah semua budaya memandang waktu sama?', 'Tidak. Artikel membandingkan pandangan garis lurus dengan pandangan siklus.'],
      ['Mengapa kalender berubah-ubah?', 'Kalender adalah buatan manusia yang diperbaiki agar lebih cocok dengan peredaran alam atau kebutuhan masyarakat.']]],
    'M-014': ['Geografi', 'देश', 'M50 90C36 70 22 56 22 40a28 28 0 0 1 56 0C78 56 64 70 50 90ZM50 30a10 10 0 1 0 .1 0', [
      ['Apakah geografi hanya soal peta?', 'Tidak. Pusat kajiannya hubungan manusia dengan lingkungannya.'],
      ['Apa dua cabang besarnya?', 'Geografi fisik dan geografi manusia.'],
      ['Bagaimana teknologi membantu?', 'Citra satelit dan Sistem Informasi Geografis membuat analisis ruang lebih teliti.']]],
    'M-015': ['Materi', 'वस्तु', 'M36 14H64M40 14V28C20 36 16 56 24 72C32 90 68 90 76 72C84 56 80 36 60 28V14M22 52H78', [
      ['Apa itu materi?', 'Segala sesuatu yang bermassa dan menempati ruang.'],
      ['Apakah cahaya termasuk materi?', 'Tidak, menurut artikel foton dan energi tidak digolongkan sebagai materi.'],
      ['Apakah definisinya sudah final?', 'Belum. Dalam fisika modern istilah ini tidak punya satu makna yang berlaku umum.']]],
    'M-016': ['Perilaku', 'कर्म', 'M62 10a9 9 0 1 0 .1 0M56 34L42 58L60 70L54 92M42 58L30 82L14 86M56 34L36 34L26 48M56 34L68 48L84 46', [
      ['Apa pemicu perilaku?', 'Rangsangan dari dalam maupun dari luar.'],
      ['Bawaan atau dipelajari?', 'Bisa keduanya.'],
      ['Apakah hanya manusia yang berperilaku?', 'Tidak. Hewan, bahkan tumbuhan dalam definisi yang lebih luas, juga dibahas.']]],
    'M-017': ['Bilangan', 'संख्या', 'M14 20H86M14 50H86M14 80H86M28 12a8 8 0 1 0 .1 0M52 12a8 8 0 1 0 .1 0M64 42a8 8 0 1 0 .1 0M36 72a8 8 0 1 0 .1 0M60 72a8 8 0 1 0 .1 0M76 72a8 8 0 1 0 .1 0', [
      ['Apa beda bilangan, angka, dan nomor?', 'Bilangan adalah konsepnya, angka lambangnya, dan nomor penanda urutan atau label.'],
      ['Mengapa bilangan muncul?', 'Untuk kebutuhan nyata seperti perdagangan, penanggalan, dan pengukuran.'],
      ['Sistem apa yang kita pakai?', 'Sistem Hindu-Arab, yang menghubungkan sejarah angka kita dengan India.']]],
    'M-018': ['Kepribadian', 'गुण', 'M30 12L48 46H12ZM72 14a18 18 0 1 0 .1 0M32 58H68V90H32Z', [
      ['Apa yang membentuk sifat seseorang?', 'Keturunan dan lingkungan, termasuk keluarga, teman, dan budaya.'],
      ['Apakah kepribadian bisa berubah?', 'Gordon Allport memandangnya sebagai susunan yang dinamis, jadi dapat berkembang.'],
      ['Bolehkah percaya penuh pada tes tipe?', 'Hati-hati. Tes seperti MBTI adalah alat bantu dengan keterbatasan, bukan cap tetap bagi seseorang.']]],
    'M-019': ['Kausalitas', 'सम्बन्ध', 'M36 30a22 22 0 1 0 .1 0M64 30a22 22 0 1 0 .1 0', [
      ['Apa beda sebab perlu dan sebab cukup?', 'Sebab perlu harus ada agar akibat terjadi, seperti oksigen untuk pembakaran. Sebab cukup sudah memadai untuk menimbulkan akibat.'],
      ['Apa kritik Hume?', 'Keyakinan akan sebab-akibat lahir dari kebiasaan melihat peristiwa yang berulang.'],
      ['Apa kekeliruan post hoc?', 'Menganggap sesuatu sebagai penyebab hanya karena terjadi lebih dulu.']]],
    'M-020': ['Filsafat', 'तत्त्व', 'M50 50C58 50 58 62 48 62C34 62 34 38 52 38C74 38 74 74 48 74C18 74 18 26 54 26C90 26 90 86 48 86', [
      ['Apa arti kata filsafat?', 'Dari bahasa Yunani: cinta akan kebijaksanaan.'],
      ['Apa cabang utamanya?', 'Antara lain metafisika, epistemologi, etika, estetika, dan logika.'],
      ['Apakah filsafat hanya dari Barat?', 'Tidak. Artikel juga membahas tradisi Islam, India, Buddha, Tiongkok, dan Afrika.']]]
  };

  // ---- Artikel per upavarga (dikerjakan satu per satu) ----
    TOPIK['M-001-U01'] = ['Langit', 'आकाश', 'M24 74a16 16 0 0 1 4-31a22 22 0 0 1 42-4a18 18 0 0 1 8 35ZM80 6l3 9l9 3l-9 3l-3 9l-3-9l-9-3l9-3Z',
        [
            [
                'Mengapa langit siang tampak biru?',
                'Udara menghamburkan cahaya biru dari Matahari lebih banyak daripada cahaya merah. Saat senja, warna yang sampai ke mata bergeser ke kemerahan.'
            ],
            [
                'Apa yang bisa dibaca dari langit?',
                'Perubahan cuaca: awan yang menebal dapat menjadi pertanda hujan, sedangkan langit cerah sering menunjukkan kondisi atmosfer yang lebih stabil.'
            ],
            [
                'Mengapa banyak budaya memuliakan langit?',
                'Berbagai kebudayaan memiliki mitologi dan kepercayaan yang menempatkan langit sebagai sesuatu yang agung. Contohnya adalah dewi Nut dalam mitologi Mesir dan gagasan tentang tujuh langit dalam sejumlah tradisi keagamaan.'
            ],
            [
                'Apa yang dimaksud dengan puisi alam?',
                'Puisi alam merupakan bentuk puisi yang menjadikan alam, lingkungan, dan berbagai fenomena alam sebagai pusat penggambaran atau perenungan. Alam tidak hanya dilukiskan sebagai pemandangan, tetapi juga dapat menjadi sarana untuk menyampaikan perasaan, pemikiran, dan pengalaman manusia.'
            ],
            [
                'Apa karakteristik puisi alam?',
                'Puisi alam umumnya memanfaatkan citraan indrawi, penggambaran suasana, simbolisme, dan majas untuk menghadirkan keindahan maupun makna dari lingkungan. Unsur seperti langit, awan, cahaya, hujan, angin, dan bintang dapat menjadi objek pengamatan sekaligus sumber metafora.'
            ],
            [
                'Bagaimana langit menjadi inspirasi dalam puisi?',
                'Langit memiliki beragam karakter visual dan suasana. Langit biru dapat menggambarkan ketenangan dan keluasan, senja dapat melambangkan peralihan atau perpisahan, sedangkan malam berbintang dapat menghadirkan kesan keheningan dan perenungan. Makna tersebut bergantung pada konteks dan interpretasi penyair.'
            ],
            [
                'Bagaimana menciptakan puisi berdasarkan pengamatan langit?',
                'Mulailah dengan mengamati warna, bentuk awan, cahaya, perubahan suasana, dan keadaan langit. Pilih satu kesan yang paling kuat, kemudian ungkapkan melalui citraan, pilihan diksi, perbandingan, dan metafora. Dengan demikian, puisi tidak hanya menggambarkan apa yang terlihat, tetapi juga menyampaikan pengalaman batin penyair.'
            ]
        ]
    ];

  var GENRE = {
    'M-001-U01': 'Rumpun Ilmu Alam'
  };

  // Karya sesuai genre. Isi HANYA dengan karya milikmu sendiri, berlisensi bebas,
  // atau yang sudah menjadi domain publik. Contoh:
  // 'M-001-U01': { judul: '...', pengarang: '...', teks: `baris pertama
  // baris kedua` }
  var KARYA = {};

  var SIMPAN = 'artikel-wiki'; // tidak ikut terhapus saat versi sw.js dinaikkan
  var LEWATI = /^(referensi|pranala luar|lihat (pula|juga)|daftar pustaka|catatan( kaki)?|bacaan lanjutan|rujukan|sumber)$/i;

  var $ = function (id) { return document.getElementById(id); };
  var tombol = $('btn-artikel'), kotak = $('artikel'), status = $('status-artikel');
  var aktif = null, kunci = '', warna = '', giliran = 0, sedangMengunduh = false;

  function el(tag, teks, induk) {
    var n = document.createElement(tag);
    n.textContent = teks;
    induk.appendChild(n);
    return n;
  }

  function alamat(judul) {
    return 'https://id.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1' +
      '&prop=extracts%7Cpageimages&explaintext=1&piprop=thumbnail%7Cname&pithumbsize=800&titles=' +
      encodeURIComponent(judul);
  }

  function gudang() {
    return window.caches ? caches.open(SIMPAN) : Promise.resolve(null);
  }

  function unduh(judul) {
    return fetch(alamat(judul)).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    }).then(function (json) {
      var h = Object.values(json.query.pages)[0];
      if (!h.extract) throw new Error('artikel kosong');
      var data = { judul: h.title, teks: h.extract, gambar: h.thumbnail && h.thumbnail.source,
        berkas: h.pageimage, tanggal: new Date().toISOString() };
      return gudang().then(function (g) {
        if (!g) return data;
        var foto = data.gambar ? g.add(data.gambar).catch(function () {}) : Promise.resolve();
        return foto.then(function () {
          return g.put(alamat(judul), new Response(JSON.stringify(data)));
        }).then(function () { return data; });
      });
    });
  }

  function tersimpan(judul) {
    return gudang().then(function (g) {
      return g ? g.match(alamat(judul)) : null;
    }).then(function (res) { return res ? res.json() : null; });
  }

  // Unduh di latar belakang semua artikel yang belum tersimpan.
  function unduhSemua() {
    if (sedangMengunduh || !window.caches) return;
    sedangMengunduh = true;
    var judul = Object.keys(TOPIK).map(function (k) { return TOPIK[k][0]; });
    var siap = 0;
    judul.reduce(function (antre, j) {
      return antre.then(function () {
        return tersimpan(j).then(function (ada) {
          var lama = ada && Date.now() - Date.parse(ada.tanggal) > 7 * 864e5;
          if (ada && !(lama && navigator.onLine)) return ada;
          return unduh(j).catch(function () { return ada; });
        }).then(function (data) {
          if (data) siap++;
          status.textContent = 'Artikel tersimpan untuk offline: ' + siap + '/' + judul.length;
        });
      });
    }, Promise.resolve()).finally(function () { sedangMengunduh = false; });
  }

  function gambar(path, devanagari, induk) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    svg.setAttribute('viewBox', '-4 -4 108 108');
    svg.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', path);
    p.setAttribute('pathLength', '1');
    svg.appendChild(p);
    induk.appendChild(svg);
    el('span', devanagari, induk).lang = 'sa';
  }

  function tautan(teks, href, induk) {
    var a = el('a', teks, induk);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
  }

  function foto(data, induk, nomor) {
    if (!data.gambar) return;
    var bingkai = el('figure', '', induk);
    gudang().then(function (g) {
      return g ? g.match(data.gambar) : null;
    }).then(function (res) {
      return res ? res.blob().then(URL.createObjectURL) : data.gambar;
    }).then(function (src) {
      if (nomor !== giliran) return;
      var img = document.createElement('img');
      img.alt = 'Ilustrasi artikel ' + data.judul;
      img.onerror = function () { bingkai.remove(); };
      img.src = src;
      bingkai.appendChild(img);
      tautan('Sumber dan lisensi gambar', 'https://id.wikipedia.org/wiki/Berkas:' + encodeURIComponent(data.berkas),
        el('figcaption', '', bingkai));
    });
  }

  // Teks Wikipedia: pembuka tampil langsung, tiap "== Bagian ==" bisa dibuka-tutup.
  function tulis(teks, induk) {
    var wadah = induk, lewat = false;
    teks.split('\n').forEach(function (baris) {
      var judul = baris.match(/^(={2,})\s*(.+?)\s*=+$/);
      if (judul && judul[1].length === 2) {
        lewat = LEWATI.test(judul[2]);
        if (lewat) return;
        wadah = el('details', '', induk);
        el('summary', judul[2], wadah);
      } else if (lewat || /^\s|\\displaystyle/.test(baris) || !baris) {
        return; // lewati daftar rujukan dan sisa rumus
      } else if (judul) {
        el('h4', judul[2], wadah);
      } else {
        el('p', baris, wadah);
      }
    });
    Array.prototype.forEach.call(induk.querySelectorAll('details'), function (d) {
      if (d.children.length === 1) d.remove(); // bagian tanpa isi
    });
  }

  function tampilkan(t, data, induk, nomor) {
    induk.textContent = '';
    foto(data, induk, nomor);
    tulis(data.teks, induk);
    var s = el('p', 'Sumber: ', induk);
    s.className = 'sumber';
    tautan('“' + data.judul + '”, Wikipedia bahasa Indonesia', 'https://id.wikipedia.org/wiki/' + encodeURIComponent(data.judul), s);
    s.appendChild(document.createTextNode(', lisensi '));
    tautan('CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/deed.id', s);
    s.appendChild(document.createTextNode('. Disimpan ' + new Date(data.tanggal).toLocaleDateString('id', { dateStyle: 'long' }) + '.'));
  }

  // Tombol mengikuti buku dan upavarga yang sedang dibuka.
  function sinkron() {
    var buku = $('rak').querySelector('[aria-pressed="true"]');
    var upa = buku && $('upa').querySelector('[aria-pressed="true"]');
    var khusus = !!(upa && TOPIK[upa.dataset.k]); // upavarga tanpa artikel memakai artikel mahavarga
    aktif = khusus ? upa : buku;
    kunci = aktif ? aktif.dataset.k : '';
    warna = buku ? buku.style.backgroundColor : '';
    tombol.hidden = !TOPIK[kunci];
    if (TOPIK[kunci]) tombol.textContent = 'Artikel & pembahasan: ' + aktif.textContent;
  }

  tombol.onclick = function () {
    var t = TOPIK[kunci], karya = KARYA[kunci], isi = $('a-isi'), nomor = ++giliran;
    $('a-topik').textContent = aktif.textContent + (GENRE[kunci] ? ' · Genre: ' + GENRE[kunci] : '');
    $('a-judul').textContent = t[0];
    $('a-gambar').textContent = '';
    $('a-gambar').style.backgroundColor = warna;
    gambar(t[2], t[1], $('a-gambar'));
    isi.textContent = '';
    var artikel = el('article', 'Memuat artikel…', isi);
    if (karya) {
      el('h3', karya.judul, isi);
      el('small', karya.pengarang, isi);
      el('p', karya.teks, isi).className = 'karya';
    }
    el('h3', 'Pembahasan', isi);
    el('small', 'Catatan SASTRA atas artikel di atas, bukan bagian dari Wikipedia.', isi);
    t[3].forEach(function (p) {
      var d = el('details', '', isi);
      el('summary', p[0], d);
      el('p', p[1], d);
    });
    kotak.showModal();
    kotak.scrollTop = 0;

    tersimpan(t[0]).then(function (ada) {
      return ada || unduh(t[0]);
    }).then(function (data) {
      if (nomor === giliran) tampilkan(t, data, artikel, nomor);
    }).catch(function () {
      if (nomor === giliran) artikel.textContent = 'Artikel belum tersimpan. Sambungkan internet sekali, lalu buka lagi.';
    });
  };

  $('rak').addEventListener('click', sinkron);
  $('upa').addEventListener('click', sinkron);
  window.addEventListener('online', unduhSemua);
  sinkron();
  unduhSemua();
})();