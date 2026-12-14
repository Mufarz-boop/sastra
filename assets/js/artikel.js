/* Artikel & pembahasan tiap Mahāvarga.
   Ubah isinya di sini. Urutan: judul, paragraf artikel, lalu [pertanyaan, pembahasan]. */
(function () {
  'use strict';
  var ARTIKEL = {
    'M-001': ['Alam dalam Lima Unsur', [
      'Pemikiran India klasik mengenal pañca mahābhūta, lima unsur besar penyusun alam: pṛthvī (tanah), jala atau ap (air), agni atau tejas (api), vāyu (angin), dan ākāśa (ruang). Kelimanya dipakai untuk menjelaskan dunia luar sekaligus tubuh manusia.',
      'Alam juga kaya nama. Langit bisa disebut ākāśa atau gagana. Banyaknya padanan memberi penyair keleluasaan memilih bunyi dan nuansa yang pas untuk satu bait.'], [
      ['Mengapa satu benda alam punya banyak nama?', 'Banyak nama lahir dari sifat yang disorot: cara bergerak, warna, atau fungsinya. Sebuah sinonim sering kali adalah gambaran kecil tentang bendanya.'],
      ['Apa relevansinya sekarang?', 'Melihat tanah, air, dan udara sebagai satu kesatuan dengan tubuh mengingatkan bahwa merusak lingkungan berarti juga merugikan diri sendiri.']]],
    'M-002': ['Satwa dan Tumbuhan sebagai Perlambang', [
      'Dalam sastra Sanskerta, makhluk hidup jarang sekadar latar. Siṃha (singa) melambangkan keberanian, gaja (gajah) kekuatan dan kebijaksanaan, mayūra (merak) keindahan.',
      'Padma (teratai) tumbuh dari lumpur tetapi bunganya bersih, sehingga menjadi lambang kemurnian dalam tradisi Hindu maupun Buddha. Salah satu namanya, paṅkaja, berarti "yang lahir dari lumpur".'], [
      ['Bagaimana fabel memakai satwa?', 'Pañcatantra menitipkan nasihat tentang persahabatan, kecerdikan, dan kepemimpinan lewat tingkah hewan. Kisahnya menyebar ke banyak bahasa, termasuk di Nusantara.'],
      ['Apa yang bisa dipelajari dari teratai?', 'Lingkungan yang keruh tidak harus menentukan mutu seseorang.']]],
    'M-003': ['Tubuh, Napas, dan Keseimbangan', [
      'Āyurveda, ilmu pengobatan tradisional India, memandang kesehatan sebagai keseimbangan tiga doṣa: vāta, pitta, dan kapha. Ini kerangka tradisional, bukan pengganti ilmu kedokteran modern.',
      'Tradisi yoga membedakan lima jenis napas atau daya hidup (prāṇa, apāna, vyāna, udāna, samāna), masing-masing dikaitkan dengan fungsi tubuh yang berbeda.'], [
      ['Mengapa hṛdaya berarti jantung sekaligus hati?', 'Organ itu dianggap pusat perasaan dan kesadaran. Bahasa Indonesia pun memakai "hati" untuk urusan batin.'],
      ['Apa beda netra dan cakṣus?', 'Keduanya berarti mata. Cakṣus juga dipakai untuk daya penglihatan, bukan hanya organnya.']]],
    'M-004': ['Peta Batin: Manas, Buddhi, dan Citta', [
      'Filsafat India membedakan beberapa fungsi batin. Manas mengolah kesan indra dan menimbang-nimbang, buddhi memutuskan, ahaṃkāra membentuk rasa "aku".',
      'Citta menunjuk pada kesadaran atau pikiran secara luas. Yoga Sūtra Patañjali merumuskan yoga sebagai penghentian gejolak citta.'], [
      ['Apakah ragu (saṃśaya) selalu buruk?', 'Tidak. Dalam logika Nyāya, keraguan justru menjadi titik awal penyelidikan.'],
      ['Bagaimana melatih ingatan dan perhatian?', 'Smṛti (ingatan) dan dhāraṇā (konsentrasi) saling menopang: yang diperhatikan sungguh-sungguh lebih mudah diingat.']]],
    'M-005': ['Rasa: Ketika Emosi Menjadi Seni', [
      'Nāṭyaśāstra memperkenalkan teori rasa, yaitu cita rasa emosi yang dinikmati penonton. Delapan rasa utamanya: asmara, jenaka, iba, murka, kepahlawanan, takut, muak, dan takjub. Tradisi sesudahnya menambahkan śānta (damai).',
      'Di luar panggung, banyak ajaran menempatkan krodha (marah), lobha (tamak), dan moha (kebingungan) sebagai gejolak yang perlu dikendalikan.'], [
      ['Apa beda kāma, sneha, dan prema?', 'Kāma condong pada hasrat, sneha pada kelekatan yang hangat (arti lainnya "minyak"), prema pada cinta yang dalam.'],
      ['Mengapa kisah sedih bisa dinikmati?', 'Menurut teori rasa, penonton mencicipi kesedihan yang sudah diolah seni, berjarak dari penderitaan pribadinya, sehingga tumbuh karuṇā (belas kasih).']]],
    'M-006': ['Dari Grāma hingga Rājya', [
      'Susunan hidup bersama digambarkan bertingkat: grāma (desa), nagara (kota), lalu rājya (kerajaan). Sabhā, majelis, menjadi tempat bermusyawarah.',
      'Teks klasik juga mengenal empat varṇa. Dalam sejarahnya pembagian ini menjadi dasar hierarki dan diskriminasi, sehingga perlu dibaca secara kritis, bukan sebagai ukuran martabat manusia.'], [
      ['Apa arti vasudhaiva kuṭumbakam?', '"Dunia ini satu keluarga", ungkapan dari Mahā Upaniṣad yang sering dikutip untuk mengajak melampaui sekat golongan.'],
      ['Mitra dan śatru: apakah selalu tetap?', 'Kitab tata negara seperti Arthaśāstra memandang kawan dan lawan dapat berubah mengikuti kepentingan.']]],
    'M-007': ['Kata Keluarga yang Berkerabat', [
      'Kata keluarga memperlihatkan hubungan Sanskerta dengan rumpun Indo-Eropa. Mātṛ sekerabat dengan mother dalam bahasa Inggris, bhrātṛ dengan brother, dan pitṛ dengan father.',
      'Selain keluarga inti, ada vaṃśa (garis keturunan, juga berarti bambu yang beruas-ruas) dan bandhu (kerabat atau sahabat).'], [
      ['Mengapa bambu menjadi lambang keturunan?', 'Ruasnya tumbuh sambung-menyambung, seperti generasi demi generasi.'],
      ['Siapa yang disebut keluarga?', 'Kata bandhu, dari akar yang berarti "mengikat", menunjukkan bahwa keluarga bisa dibangun oleh ikatan, bukan hanya darah.']]],
    'M-008': ['Siapakah "Aku"?', [
      'Identitas lahiriah sering diringkas sebagai nāma-rūpa, nama dan wujud. Banyak aliran menilai itu belum menyentuh diri yang sebenarnya.',
      'Perjalanan hidup secara tradisional dibagi menjadi empat āśrama: masa belajar, berumah tangga, mengundurkan diri, dan melepaskan keduniawian.'], [
      ['Apakah nama menentukan diri?', 'Nama membantu orang mengenal kita, tetapi watak tampak dari tindakan yang berulang.'],
      ['Apa bahaya ahaṃkāra?', 'Rasa "aku" diperlukan untuk bertanggung jawab, tetapi bila membesar ia menjadi keangkuhan.']]],
    'M-009': ['Dharma, Karma, dan Tujuan Hidup', [
      'Dharma memuat arti kewajiban, kebenaran, dan ajaran sekaligus, sehingga sulit diterjemahkan dengan satu kata. Karma berarti perbuatan, beserta keyakinan bahwa perbuatan membawa akibat.',
      'Tradisi Hindu mengenal empat tujuan hidup (puruṣārtha): dharma, artha, kāma, dan mokṣa. Hindu, Buddha, dan Jaina memakai banyak istilah yang sama dengan makna yang dapat berbeda.'], [
      ['Apakah karma sama dengan nasib?', 'Umumnya tidak. Karma menekankan bahwa tindakan sekarang ikut membentuk yang akan datang.'],
      ['Bagaimana etika diwujudkan sehari-hari?', 'Salah satu rumusan yang dikenal di Indonesia, Tri Kaya Parisudha, mengajak menjaga pikiran, ucapan, dan perbuatan.']]],
    'M-010': ['Jalan Mencari Vidyā', [
      'Belajar dalam tradisi Vedānta berlangsung tiga tahap: śravaṇa (menyimak), manana (merenungkan), dan nididhyāsana (menghayati). Hubungan guru dan śiṣya menjadi pusatnya.',
      'Nusantara ikut dalam jejaring ini. Pada abad ke-7, biksu Yijing menganjurkan peziarah dari Tiongkok mempelajari tata bahasa Sanskerta di Sriwijaya sebelum ke India.'], [
      ['Dari mana pengetahuan diperoleh?', 'Nyāya menyebut empat sumber: pengamatan, penalaran, perbandingan, dan kesaksian yang tepercaya.'],
      ['Apakah membaca saja cukup?', 'Tiga tahap belajar di atas menunjukkan bahwa informasi baru menjadi pengetahuan setelah dipikirkan dan dijalani.']]],
    'M-011': ['Keindahan yang Berlapis', [
      'Seni klasik India memandang musik, tari, dan drama saling terkait. Nāṭyaśāstra, yang dikaitkan dengan Bharata, membahas gerak, mudrā, abhinaya, hingga tata panggung.',
      'Pengaruhnya diolah dengan kreatif di Nusantara, misalnya dalam Kakawin Rāmāyaṇa berbahasa Jawa Kuno dan relief candi.'], [
      ['Apa itu alaṃkāra dalam sastra?', 'Arti dasarnya hiasan. Dalam puisi (kāvya) ia berarti gaya bahasa seperti perumpamaan dan permainan bunyi.'],
      ['Meniru atau mengolah?', 'Karya Nusantara menunjukkan bahwa menerima pengaruh tidak sama dengan menyalin; cerita disesuaikan dengan rasa setempat.']]],
    'M-012': ['Bahasa yang Dirumuskan dengan Teliti', [
      'Sekitar abad ke-4 SM, Pāṇini menyusun Aṣṭādhyāyī, hampir 4.000 sūtra ringkas yang memerikan tata bahasa Sanskerta. Karya itu masih dikagumi ahli bahasa.',
      'Jejak Sanskerta hidup dalam bahasa Indonesia: bahasa (bhāṣā), aksara (akṣara), dan wacana (vacana).'], [
      ['Mengapa sandhi penting?', 'Bunyi di perbatasan kata saling melebur, sehingga pembaca perlu mengurainya untuk menemukan kata asal.'],
      ['Apakah makna kata pinjaman selalu tetap?', 'Tidak. Vacana berarti perkataan, sedangkan "wacana" kini juga berarti satuan bahasa yang lengkap atau gagasan yang masih dibicarakan.']]],
    'M-013': ['Waktu yang Berputar', [
      'Kāla dipahami bergerak dalam siklus: siang-malam (ahorātra), dua paruh bulan (pakṣa), musim (ṛtu), hingga zaman (yuga).',
      'Kosmologi Hindu menyebut empat yuga: Kṛta (Satya), Tretā, Dvāpara, dan Kali, dengan kebajikan yang digambarkan kian merosot sebelum siklus dimulai lagi.'], [
      ['Apa beda kāla dan kṣaṇa?', 'Kāla adalah waktu secara umum; kṣaṇa adalah saat yang sangat singkat.'],
      ['Waktu melingkar atau lurus?', 'Pandangan melingkar menekankan pengulangan dan pembaruan; pandangan lurus menekankan bahwa setiap saat tak kembali. Keduanya bisa memengaruhi cara kita merencanakan hidup.']]],
    'M-014': ['Jejak Sanskerta di Peta Nusantara', [
      'Desa berasal dari deśa, negara dari nagara, dan akhiran -pura pada Jayapura berarti kota. Nama tempat menyimpan sejarah perjumpaan budaya.',
      'Gunung (giri, parvata) dipandang sebagai tempat suci, sedangkan sāgara (lautan) menghubungkan pulau (dvīpa) satu dengan lainnya.'], [
      ['Mengapa arah dianggap penting?', 'Tata kota dan bangunan suci sering diselaraskan dengan arah mata angin yang masing-masing punya penjaga.'],
      ['Apa yang bisa digali dari nama daerahmu?', 'Coba uraikan unsurnya. Periksa dengan sumber sejarah setempat, karena kemiripan bunyi belum tentu asal yang benar.']]],
    'M-015': ['Benda Sehari-hari dan Maknanya', [
      'Ghaṭa (periuk), vastra (kain), dan ratha (kereta) kerap muncul sebagai contoh dalam filsafat, karena akrab bagi siapa saja.',
      'Logam dan permata juga sarat nilai. Suvarṇa berarti emas, harfiahnya "berwarna elok", dan Suvarṇadvīpa (Pulau Emas) dikaitkan dengan Sumatra.'], [
      ['Apa pelajaran dari periuk tanah liat?', 'Filsuf memakainya untuk bertanya: apakah periuk itu benda baru, atau hanya tanah liat dalam bentuk lain?'],
      ['Apakah nilai benda ada pada bahannya?', 'Sebagian pada bahan, sebagian pada kegunaan dan kenangan yang melekat.']]],
    'M-016': ['Kata Kerja dan Laku', [
      'Kata kerja Sanskerta tumbuh dari akar yang disebut dhātu. Bentuk seperti gacchati, paṭhati, dan likhati berakhiran -ti, penanda orang ketiga tunggal waktu kini: ia pergi, ia membaca, ia menulis.',
      'Tindakan juga soal etika. Bhagavadgītā mengajarkan untuk mengerjakan kewajiban tanpa terikat pada hasilnya.'], [
      ['Apakah tidak terikat hasil berarti asal-asalan?', 'Justru sebaliknya: perhatian penuh pada mutu tindakan, tanpa dikuasai cemas akan imbalan.'],
      ['Di mana tempat istirahat?', 'Śayana dan nidrā (tidur) mengingatkan bahwa jeda adalah bagian dari daya untuk berbuat.']]],
    'M-017': ['Dari Eka hingga Śūnya', [
      'Sistem bilangan desimal nilai-tempat beserta nol (śūnya) berkembang di India, lalu menyebar ke dunia lewat para sarjana Arab.',
      'Bilangan Sanskerta akrab di Indonesia: eka, dwi, tri, catur, panca, misalnya pada Pancasila dan dwiwarna.'], [
      ['Mengapa nol begitu penting?', 'Nol membuat angka yang sama bernilai berbeda menurut tempatnya, sehingga hitungan besar menjadi ringkas.'],
      ['Apa beda saṅkhyā dan parimāṇa?', 'Saṅkhyā berkaitan dengan cacah atau bilangan; parimāṇa dengan ukuran atau besaran.']]],
    'M-018': ['Guṇa: Sifat yang Membentuk', [
      'Sāṃkhya menyebut tiga guṇa: sattva (jernih), rajas (bergelora), dan tamas (lamban, gelap). Semua hal dipandang sebagai campuran ketiganya.',
      'Dalam tata bahasa, kata sifat mengikuti jenis kelamin, jumlah, dan kasus kata benda yang diterangkannya.'], [
      ['Apakah satu guṇa lebih baik?', 'Sattva sering diutamakan, tetapi rajas memberi gerak dan tamas memberi diam. Yang dicari adalah keseimbangan yang sesuai keadaan.'],
      ['Apakah sifat bisa berubah?', 'Karena campurannya tidak tetap, kebiasaan dan lingkungan dapat menggeser watak.']]],
    'M-019': ['Segala Sesuatu Saling Terkait', [
      'Hubungan (sambandha) antara sebab (hetu) dan akibat (phala) menjadi bahan bahasan banyak aliran. Phala juga berarti buah: akibat ibarat buah dari benih.',
      'Buddhisme merumuskan pratītyasamutpāda, kemunculan yang saling bergantung: sesuatu ada karena ada syarat-syaratnya.'], [
      ['Apa beda bheda dan viṣama?', 'Bheda adalah perbedaan atau pemisahan; viṣama adalah ketidaksamaan atau ketidakseimbangan.'],
      ['Apa gunanya melihat keterkaitan?', 'Masalah jarang punya satu penyebab. Menelusuri syarat-syaratnya membantu menemukan titik yang bisa diubah.']]],
    'M-020': ['Bertanya tentang Hakikat', [
      'Filsafat India disebut darśana, "cara memandang". Enam aliran klasiknya: Nyāya, Vaiśeṣika, Sāṃkhya, Yoga, Mīmāṃsā, dan Vedānta.',
      'Jawabannya beragam. Advaita Vedānta menegaskan kesatuan ātman dengan Brahman, sedangkan Nāgārjuna dari tradisi Buddha menjelaskan śūnyatā: tak ada hal yang berdiri dengan hakikatnya sendiri.'], [
      ['Apakah māyā berarti dunia ini tidak ada?', 'Dalam Advaita, dunia dialami nyata tetapi bukan kenyataan tertinggi. Ia bukan sekadar kosong atau khayalan pribadi.'],
      ['Apakah śūnyatā berarti nihil?', 'Bukan. Maksudnya segala sesuatu bergantung pada sebab dan syarat, sehingga bisa berubah.']]]
  };

  var $ = function (id) { return document.getElementById(id); };
  var tombol = $('btn-artikel'), kotak = $('artikel');
  var aktif = null;

  function el(tag, teks, induk) {
    var n = document.createElement(tag);
    n.textContent = teks;
    induk.appendChild(n);
    return n;
  }

  // Tombol mengikuti buku yang sedang dibuka di rak.
  function sinkron() {
    var buku = $('rak').querySelector('[aria-pressed="true"]');
    aktif = buku && ARTIKEL[buku.dataset.k] ? buku : null;
    tombol.hidden = !aktif;
    if (aktif) tombol.textContent = 'Artikel & pembahasan: ' + aktif.title;
  }

  tombol.onclick = function () {
    var a = ARTIKEL[aktif.dataset.k], isi = $('a-isi');
    $('a-topik').textContent = aktif.title;
    $('a-judul').textContent = a[0];
    isi.textContent = '';
    a[1].forEach(function (p) { el('p', p, isi); });
    el('h3', 'Pembahasan', isi);
    a[2].forEach(function (t) { el('h4', t[0], isi); el('p', t[1], isi); });
    kotak.showModal();
    kotak.scrollTop = 0;
  };

  $('rak').addEventListener('click', sinkron);
  sinkron();
})();