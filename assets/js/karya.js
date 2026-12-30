const DAFTAR_KARYA = [
  {
    id: "KRY-001",
    judul: "Antologi Puisi",
    penulis: "Nama Penulis",
    kategori: "Puisi",
    format: "pdf",
    deskripsi: "Kumpulan puisi.",
    isi: null,
    file: "assets/karya/antologi-puisi.pdf",
    sampul: null,
    tanggal: "2026-12-30"
  }
];

// ==============================================
// FUNGSI PENCARIAN DATA KARYA
// ==============================================
function cariKarya(id) {
    return DAFTAR_KARYA.find(karya => karya.id === id);
}

// ==============================================
// FUNGSI FILTER KATEGORI
// ==============================================
function filterKarya(kategori) {
    if (kategori === "Semua") {
        return DAFTAR_KARYA;
    }
    return DAFTAR_KARYA.filter(
        karya => karya.kategori === kategori
    );
}

// ==============================================
// FUNGSI PENCARIAN BERDASARKAN JUDUL/PENULIS
// ==============================================
function cariKaryaBerdasarkanKataKunci(kataKunci) {
    const kata = kataKunci.toLowerCase().trim();
    return DAFTAR_KARYA.filter(karya =>
        karya.judul.toLowerCase().includes(kata) ||
        karya.penulis.toLowerCase().includes(kata)
    );
}