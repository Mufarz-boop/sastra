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

];