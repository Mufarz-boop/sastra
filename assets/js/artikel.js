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

  // Tampilan tiap topik: [kata Devanagari, gambar (path SVG 100x100), 4 kartu kata 'kata=arti']
  var VISUAL = {
    'M-001': ['प्रकृति', 'M5 80L35 35L52 60L66 42L95 80ZM72 14a9 9 0 1 0 .1 0', 'sūrya=matahari|megha=awan|nadī=sungai|vāyu=angin'],
    'M-002': ['जीव', 'M50 85C20 75 10 55 12 42C30 42 45 55 50 85C55 55 70 42 88 42C90 55 80 75 50 85ZM50 70C35 50 38 30 50 15C62 30 65 50 50 70Z', 'siṃha=singa|gaja=gajah|mayūra=merak|padma=teratai'],
    'M-003': ['शरीर', 'M50 12a11 11 0 1 0 .1 0M50 34V65M22 45L50 38L78 45M32 90L50 65L68 90', 'śiras=kepala|netra=mata|hasta=tangan|pāda=kaki'],
    'M-004': ['मनस्', 'M50 12C28 12 18 28 20 44C10 52 16 70 30 70C32 84 48 88 50 78C52 88 68 84 70 70C84 70 90 52 80 44C82 28 72 12 50 12ZM50 12V78', 'manas=pikiran|buddhi=budi; intelek|smṛti=ingatan|kalpanā=imajinasi'],
    'M-005': ['रस', 'M50 85C10 58 8 30 28 20C40 15 48 22 50 32C52 22 60 15 72 20C92 30 90 58 50 85Z', 'sukha=kebahagiaan|śoka=kesedihan|krodha=kemarahan|bhaya=ketakutan'],
    'M-006': ['समाज', 'M30 22a10 10 0 1 0 .1 0M70 22a10 10 0 1 0 .1 0M50 40a11 11 0 1 0 .1 0M10 70C12 44 40 44 40 52M90 70C88 44 60 44 60 52M28 90C28 58 72 58 72 90', 'grāma=desa|nagara=kota|sabhā=majelis|mitra=teman'],
    'M-007': ['कुल', 'M50 90V45M50 62L28 48M50 55L74 38M50 10a18 18 0 1 0 .1 0M24 28a12 12 0 1 0 .1 0M78 18a12 12 0 1 0 .1 0M30 90H70', 'pitṛ=ayah|mātṛ=ibu|bhrātṛ=saudara laki-laki|svasṛ=saudara perempuan'],
    'M-008': ['आत्मन्', 'M50 14C26 14 24 46 30 62C36 80 44 88 50 88C56 88 64 80 70 62C76 46 74 14 50 14ZM36 44H45M55 44H64M41 68Q50 74 59 68', 'nara=manusia laki-laki|nārī=perempuan|nāman=nama|vayas=usia'],
    'M-009': ['धर्म', 'M50 10a40 40 0 1 0 .1 0M50 40a10 10 0 1 0 .1 0M50 10V40M50 60V90M10 50H40M60 50H90M22 22L43 43M57 57L78 78M78 22L57 43M43 57L22 78', 'dharma=kewajiban; ajaran|karma=perbuatan|pūjā=pemujaan|śraddhā=iman'],
    'M-010': ['विद्या', 'M50 30C38 20 22 20 10 24V78C22 74 38 74 50 84C62 74 78 74 90 78V24C78 20 62 20 50 30ZM50 30V84', 'vidyā=pengetahuan|guru=guru|śiṣya=murid|pustaka=buku'],
    'M-011': ['कला', 'M38 76a10 8 0 1 0 .1 0M48 82V20L82 12V66M72 60a10 8 0 1 0 .1 0M48 34L82 26', 'saṅgīta=musik|nṛtya=tarian|kāvya=puisi|citra=gambar'],
    'M-012': ['भाषा', 'M12 18H70V56H38L22 70V56H12ZM78 36H90V74H80V86L66 74H46V64', 'bhāṣā=bahasa|akṣara=huruf; suku kata|vākya=kalimat|anuvāda=terjemahan'],
    'M-013': ['काल', 'M28 12H72M28 88H72M32 12C32 36 50 42 50 50C50 58 32 64 32 88M68 12C68 36 50 42 50 50C50 58 68 64 68 88M40 80H60', 'divasa=hari|rātri=malam|māsa=bulan|ṛtu=musim'],
    'M-014': ['देश', 'M50 90C36 70 22 56 22 40a28 28 0 0 1 56 0C78 56 64 70 50 90ZM50 30a10 10 0 1 0 .1 0', 'vana=hutan|parvata=gunung|sāgara=lautan|dvīpa=pulau'],
    'M-015': ['वस्तु', 'M36 14H64M40 14V28C20 36 16 56 24 72C32 90 68 90 76 72C84 56 80 36 60 28V14M22 52H78', 'ghaṭa=periuk|vastra=kain|suvarṇa=emas|darpaṇa=cermin'],
    'M-016': ['कर्म', 'M62 10a9 9 0 1 0 .1 0M56 34L42 58L60 70L54 92M42 58L30 82L14 86M56 34L36 34L26 48M56 34L68 48L84 46', 'gacchati=pergi|paṭhati=membaca|likhati=menulis|paśyati=melihat'],
    'M-017': ['संख्या', 'M14 20H86M14 50H86M14 80H86M28 12a8 8 0 1 0 .1 0M52 12a8 8 0 1 0 .1 0M64 42a8 8 0 1 0 .1 0M36 72a8 8 0 1 0 .1 0M60 72a8 8 0 1 0 .1 0M76 72a8 8 0 1 0 .1 0', 'eka=satu|dvi=dua|tri=tiga|ardha=setengah'],
    'M-018': ['गुण', 'M30 12L48 46H12ZM72 14a18 18 0 1 0 .1 0M32 58H68V90H32Z', 'śubha=baik; berkat|sundara=indah|mahat=besar|mṛdu=lembut'],
    'M-019': ['सम्बन्ध', 'M36 30a22 22 0 1 0 .1 0M64 30a22 22 0 1 0 .1 0', 'hetu=sebab|phala=akibat; buah|aṃśa=bagian|mūla=akar; sumber'],
    'M-020': ['तत्त्व', 'M50 50C58 50 58 62 48 62C34 62 34 38 52 38C74 38 74 74 48 74C18 74 18 26 54 26C90 26 90 86 48 86', 'sat=keberadaan; kebenaran|ātman=diri sejati|māyā=ilusi|śūnyatā=kekosongan']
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

  function acak(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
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

  // Kartu yang dibalik untuk melihat arti.
  function kartu(kata, induk) {
    el('h3', 'Kenali katanya (ketuk kartu)', induk);
    var wadah = el('div', '', induk);
    wadah.className = 'kartu';
    kata.forEach(function (k) {
      var b = el('button', k[0], wadah);
      b.type = 'button';
      b.onclick = function () {
        var buka = b.classList.toggle('terbuka');
        b.textContent = buka ? k[1] : k[0];
      };
    });
  }

  function kuis(kata, induk) {
    el('h3', 'Uji ingatanmu', induk);
    var soal = el('p', '', induk), pilihan = el('div', '', induk);
    var hasil = el('p', '', induk), lagi = el('button', 'Soal berikutnya', induk);
    var urutan = acak(kata), n = 0;
    pilihan.className = 'kuis';
    hasil.setAttribute('aria-live', 'polite');
    lagi.type = 'button';
    lagi.className = 'lagi';
    function tanya() {
      var benar = urutan[n % urutan.length];
      soal.textContent = 'Apa arti “' + benar[0] + '”?';
      pilihan.textContent = hasil.textContent = '';
      lagi.hidden = true;
      acak(kata).forEach(function (k) {
        var b = el('button', k[1], pilihan);
        b.type = 'button';
        b.onclick = function () {
          Array.prototype.forEach.call(pilihan.children, function (x) {
            x.disabled = true;
            if (x.textContent === benar[1]) x.classList.add('benar');
          });
          if (k !== benar) b.classList.add('salah');
          hasil.textContent = k === benar ? 'Tepat!' : 'Belum tepat. Jawabannya: ' + benar[1] + '.';
          lagi.hidden = false;
        };
      });
    }
    lagi.onclick = function () { n++; tanya(); };
    tanya();
  }

  tombol.onclick = function () {
    var id = aktif.dataset.k, a = ARTIKEL[id], v = VISUAL[id], isi = $('a-isi');
    var kata = v[2].split('|').map(function (x) { return x.split('='); });
    $('a-topik').textContent = aktif.title;
    $('a-judul').textContent = a[0];
    $('a-gambar').textContent = '';
    $('a-gambar').style.backgroundColor = aktif.style.backgroundColor;
    gambar(v[1], v[0], $('a-gambar'));
    isi.textContent = '';
    el('p', a[1][0], isi);
    kartu(kata, isi);
    a[1].slice(1).forEach(function (p) { el('p', p, isi).className = 'sorot'; });
    el('h3', 'Pembahasan', isi);
    a[2].forEach(function (t) {
      var d = el('details', '', isi);
      el('summary', t[0], d);
      el('p', t[1], d);
    });
    kuis(kata, isi);
    kotak.showModal();
    kotak.scrollTop = 0;
  };

  $('rak').addEventListener('click', sinkron);
  sinkron();
})();