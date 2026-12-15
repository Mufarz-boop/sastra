/* ==========================================================
   SASTRA — Data karya Ruang Sastra
   Tambah karya baru dengan menyalin satu blok { ... } ke dalam daftar,
   lalu naikkan versi di sw.js (sastra-vN) agar pembaca mendapat yang baru.

   Kolom:
     id        slug unik huruf kecil tanpa spasi (dipakai di tautan: ruang_sastra.html#baca-<id>)
     judul     judul karya
     penulis   nama penulis
     kategori  salah satu: puisi | prosa | cerpen | esai | monolog | catatan
     tanggal   'TAHUN-BULAN-TANGGAL', mis. '2026-12-15' (karya terbaru tampil paling atas)
     kutipan   (opsional) kalimat pengantar; kosong = diambil dari awal isi
     tag       (opsional) kata kunci, mis. ['hujan', 'rindu']
     sumber    (opsional, WAJIB untuk karya orang lain) tautan/rujukan asal teks
     lisensi   (opsional, WAJIB untuk karya orang lain) mis. 'Domain publik (UU No. 28/2014)'
     wikisumber (opsional) judul halaman di id.wikisource.org; bila diisi dan `isi` kosong,
               teks diambil dari Wikisumber saat karya dibuka (perlu internet)
     isi       teks lengkap, ditulis di antara tanda ` `.
               Satu baris kosong = pergantian paragraf atau bait.
               Pada puisi, pergantian baris biasa dipertahankan.

   Contoh (hapus tanda komentar untuk mencoba):

   {
     id: 'hujan-di-bulan-desember',
     judul: 'Hujan di Bulan Desember',
     penulis: 'Nama Penulis',
     kategori: 'puisi',
     tanggal: '2026-12-15',
     kutipan: 'Tentang rindu yang jatuh bersama gerimis.',
     tag: ['hujan', 'rindu'],
     isi: `baris pertama bait satu
baris kedua bait satu

baris pertama bait dua
baris kedua bait dua`
   }
   ========================================================== */
window.KARYA = [
  {
    id: 'cintaku-jauh-di-pulau',
    judul: 'Cintaku Jauh di Pulau',
    penulis: 'Chairil Anwar',
    kategori: 'puisi',
    kutipan: 'Sajak Chairil Anwar tahun 1946 tentang cinta, jarak, dan laut.',
    tag: ['chairil anwar', 'angkatan 45', '1946'],
    wikisumber: 'Cintaku_Jauh_di_Pulau',
    sumber: 'https://id.wikisource.org/wiki/Cintaku_Jauh_di_Pulau',
    lisensi: 'Domain publik di Indonesia (UU No. 28/2014); penulis wafat 1949'
  },
  {
    id: 'kepada-kawan',
    judul: 'Kepada Kawan',
    penulis: 'Chairil Anwar',
    kategori: 'puisi',
    kutipan: 'Sajak Chairil Anwar bertanggal 30 November 1946 (menurut Wikisumber, tanda tanya pada tanggal).',
    tag: ['chairil anwar', 'angkatan 45', '1946'],
    wikisumber: 'Kepada_Kawan',
    sumber: 'https://id.wikisource.org/wiki/Kepada_Kawan',
    lisensi: 'Domain publik di Indonesia (UU No. 28/2014); penulis wafat 1949'
  }
];