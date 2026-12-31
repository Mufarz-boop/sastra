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

  // ---- Upavarga lain: [judul artikel Wikipedia, kata Sanskerta, ikon (kosong = ikon mahavarga), pembahasan]
  // Pembahasan ditulis dari pengetahuan umum tentang topiknya: cocokkan dengan artikel sebelum dipublikasikan.
  TOPIK['M-001-U02'] = ['Benda astronomi', 'ज्योतिस्', '', [
    ['Apa saja yang termasuk benda astronomi?', 'Artikel membahas objek alami di luar Bumi seperti bintang, planet, bulan, komet, dan galaksi. Pengelompokannya dibuat berdasarkan ukuran, susunan, dan cara terbentuknya.'],
    ['Bagaimana manusia mengamatinya?', 'Dari pengamatan dengan mata telanjang hingga teleskop dan wahana antariksa. Kemajuan alat membuat daftar benda yang dikenal terus bertambah.'],
    ['Mengapa benda langit sering menjadi mitos?', 'Pergerakannya yang teratur dan tak terjangkau mendorong banyak budaya menamai bintang dan merangkai kisah para dewa atau pahlawan di dalamnya.'],
    ['Apa itu mitos?', 'Kisah tradisional tentang asal-usul dunia, dewa, atau kekuatan alam yang dipercaya suatu masyarakat.'],
    ['Bagaimana menulis mitos tentang benda astronomi?', 'Mulailah dengan menelusuri kisah tradisi tentang topik itu, lalu menyajikannya sebagai kisah yang mengalir. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-001-U02'] = 'Mitos';
  TOPIK['M-001-U03'] = ['Cuaca', 'ऋतु', '', [
    ['Apa beda cuaca dan iklim?', 'Cuaca adalah keadaan atmosfer pada waktu dan tempat tertentu yang cepat berubah, sedangkan iklim adalah pola rata-rata cuaca dalam jangka panjang.'],
    ['Apa saja unsur cuaca?', 'Antara lain suhu, tekanan udara, kelembapan, angin, awan, dan curah hujan. Perubahan salah satunya memengaruhi yang lain.'],
    ['Mengapa cuaca penting dipahami?', 'Prakiraan cuaca membantu pertanian, pelayaran, penerbangan, dan kewaspadaan terhadap bencana.'],
    ['Apa itu sains populer?', 'Tulisan tentang ilmu pengetahuan yang dikemas dengan bahasa mudah dipahami orang awam.'],
    ['Bagaimana menulis sains populer tentang cuaca?', 'Mulailah dengan menjelaskan konsep dengan contoh sehari-hari dan menghindari istilah yang tak perlu. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-001-U03'] = 'Sains populer';
  TOPIK['M-001-U04'] = ['Air', 'जल', '', [
    ['Mengapa air begitu penting?', 'Air dibutuhkan semua makhluk hidup dan menutupi sebagian besar permukaan Bumi. Ia ada dalam tiga wujud: cair, padat (es), dan gas (uap).'],
    ['Apa yang istimewa dari sifat air?', 'Air adalah pelarut yang baik, dan es lebih ringan daripada air cair sehingga mengapung. Sifat ini menopang kehidupan di perairan beku.'],
    ['Bagaimana air dijaga?', 'Pencemaran dan pemakaian berlebihan mengancam ketersediaan air bersih, sehingga pengelolaannya menjadi perhatian dunia.'],
    ['Apa itu puisi alam?', 'Puisi yang menjadikan alam sebagai pusat penggambaran dan perenungan, bukan sekadar pemandangan.'],
    ['Bagaimana menulis puisi alam tentang air?', 'Mulailah dengan mengamati satu kesan paling kuat, lalu ungkapkan lewat citraan, diksi, dan perbandingan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-001-U04'] = 'Puisi alam';
  TOPIK['M-001-U05'] = ['Api', 'अग्नि', '', [
    ['Apa itu api?', 'Hasil reaksi pembakaran cepat antara bahan bakar dan oksigen yang menghasilkan panas, cahaya, dan gas.'],
    ['Apa syarat terjadinya api?', 'Dibutuhkan bahan bakar, oksigen, dan panas. Bila salah satunya dihilangkan, api padam.'],
    ['Mengapa api begitu bermakna bagi manusia?', 'Api memberi kehangatan, memasak makanan, dan menerangi malam, tetapi juga dapat menghancurkan. Dua sisi inilah yang kerap muncul dalam mitos.'],
    ['Apa itu mitos?', 'Kisah tradisional tentang asal-usul dunia, dewa, atau kekuatan alam yang dipercaya suatu masyarakat.'],
    ['Bagaimana menulis mitos tentang api?', 'Mulailah dengan menelusuri kisah tradisi tentang topik itu, lalu menyajikannya sebagai kisah yang mengalir. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-001-U05'] = 'Mitos';
  TOPIK['M-001-U06'] = ['Tanah', 'पृथ्वी', '', [
    ['Apa yang dimaksud tanah?', 'Lapisan teratas kulit Bumi hasil pelapukan batuan dan sisa makhluk hidup. Di dalamnya ada mineral, bahan organik, air, dan udara.'],
    ['Mengapa tanah disebut sumber daya penting?', 'Tanah menopang tumbuhan, sehingga menjadi dasar pertanian dan rantai makanan.'],
    ['Apa ancaman bagi tanah?', 'Erosi, pencemaran, dan alih fungsi lahan dapat menurunkan kesuburan. Tanah terbentuk sangat lambat, jadi kerusakannya sulit dipulihkan.'],
    ['Apa itu esai lingkungan?', 'Tulisan berpendapat tentang hubungan manusia dan lingkungannya dengan fakta dan renungan pribadi.'],
    ['Bagaimana menulis esai lingkungan tentang tanah?', 'Mulailah dengan memadukan fakta dengan pengamatan sendiri, lalu tutup dengan ajakan merenung. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-001-U06'] = 'Esai lingkungan';
  TOPIK['M-001-U07'] = ['Fenomena alam', 'घटना', '', [
    ['Apa yang disebut fenomena alam?', 'Peristiwa yang tidak dibuat manusia tetapi dapat memengaruhinya, misalnya cuaca, pembusukan, dan letusan gunung berapi.'],
    ['Apakah semuanya berbahaya?', 'Tidak. Hujan tidak berbahaya, sedangkan letusan gunung berapi, tsunami, dan tornado dapat mematikan.'],
    ['Catatan tentang artikelnya', 'Pada salinan yang saya baca artikel ini masih pendek, jadi penyebab dan penggolongannya belum dibahas rinci. Bacalah artikel terkait seperti Cuaca atau Bencana alam.'],
    ['Apa itu sains populer?', 'Tulisan tentang ilmu pengetahuan yang dikemas dengan bahasa mudah dipahami orang awam.'],
    ['Bagaimana menulis sains populer tentang fenomena alam?', 'Mulailah dengan menjelaskan konsep dengan contoh sehari-hari dan menghindari istilah yang tak perlu. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-001-U07'] = 'Sains populer';
  TOPIK['M-002-U01'] = ['Mamalia', 'पशु', '', [
    ['Apa ciri mamalia?', 'Berdarah panas, berambut, dan menyusui anaknya dengan air susu. Sebagian besar melahirkan, kecuali kelompok monotremata yang bertelur.'],
    ['Di mana mamalia hidup?', 'Di darat, air, dan udara, dari paus biru hingga kelelawar. Keanekaragaman bentuknya sangat besar.'],
    ['Mengapa mamalia sering jadi tokoh cerita?', 'Perilakunya mudah dibandingkan dengan sifat manusia, sehingga cocok dipakai sebagai perlambang dalam fabel.'],
    ['Apa itu fabel?', 'Cerita bertokoh hewan yang bersikap seperti manusia dan mengandung pesan moral.'],
    ['Bagaimana menulis fabel tentang mamalia?', 'Mulailah dengan memilih hewan dengan sifat yang mudah dikenali, lalu membangun konflik kecil dengan pelajaran. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U01'] = 'Fabel';
  TOPIK['M-002-U02'] = ['Burung', 'पक्षी', '', [
    ['Apa ciri burung?', 'Berbulu, bersayap, berparuh tanpa gigi, dan bertelur. Banyak yang bisa terbang, tetapi tidak semua.'],
    ['Bagaimana burung beradaptasi?', 'Tulang yang ringan dan bulu yang kuat membantu terbang. Ada pula yang beradaptasi untuk berlari atau berenang, seperti burung unta dan pinguin.'],
    ['Apa makna burung dalam budaya?', 'Burung kerap menjadi lambang kebebasan, pesan, dan keindahan. Garuda, merak, dan merpati contohnya.'],
    ['Apa itu fabel?', 'Cerita bertokoh hewan yang bersikap seperti manusia dan mengandung pesan moral.'],
    ['Bagaimana menulis fabel tentang burung?', 'Mulailah dengan memilih hewan dengan sifat yang mudah dikenali, lalu membangun konflik kecil dengan pelajaran. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U02'] = 'Fabel';
  TOPIK['M-002-U03'] = ['Reptilia', 'सरीसृप', '', [
    ['Apa ciri reptil?', 'Hewan bersisik, berdarah dingin, dan umumnya bertelur. Contohnya kadal, ular, penyu, dan buaya.'],
    ['Apa beda reptil dan amfibi?', 'Amfibi, seperti katak, berkulit lembap dan melewati tahap larva di air sebelum dewasa. Reptil berkulit bersisik dan menetas langsung berupa hewan kecil.'],
    ['Mengapa keduanya penting bagi lingkungan?', 'Keduanya berperan dalam rantai makanan, dan amfibi sering dipakai sebagai penanda kesehatan lingkungan.'],
    ['Apa itu fabel?', 'Cerita bertokoh hewan yang bersikap seperti manusia dan mengandung pesan moral.'],
    ['Bagaimana menulis fabel tentang reptilia?', 'Mulailah dengan memilih hewan dengan sifat yang mudah dikenali, lalu membangun konflik kecil dengan pelajaran. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U03'] = 'Fabel';
  TOPIK['M-002-U04'] = ['Ikan', 'मत्स्य', '', [
    ['Apa itu ikan?', 'Hewan bertulang belakang yang hidup di air, bernapas dengan insang, dan bergerak dengan sirip.'],
    ['Apa saja kelompoknya?', 'Antara lain ikan bertulang rawan seperti hiu, ikan bertulang keras, dan ikan tanpa rahang. Jumlah jenisnya sangat banyak.'],
    ['Mengapa ikan penting bagi manusia?', 'Ikan menjadi sumber pangan dan mata pencarian. Penangkapan berlebihan mengancam kelestariannya.'],
    ['Apa itu dongeng?', 'Cerita rekaan yang sering fantastis, biasanya untuk hiburan dan pelajaran.'],
    ['Bagaimana menulis dongeng tentang ikan?', 'Mulailah dengan membuka dengan latar sederhana, menghadirkan tantangan, lalu akhir yang berkesan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U04'] = 'Dongeng';
  TOPIK['M-002-U05'] = ['Serangga', 'कीट', '', [
    ['Apa ciri serangga?', 'Tubuhnya terbagi atas kepala, dada, dan perut, berkaki enam, dan umumnya bersayap.'],
    ['Bagaimana serangga tumbuh?', 'Banyak mengalami metamorfosis, misalnya ulat menjadi kepompong lalu kupu-kupu.'],
    ['Apa peran serangga?', 'Sebagai penyerbuk, pengurai, dan makanan hewan lain. Sebagian juga menjadi hama atau pembawa penyakit.'],
    ['Apa itu fabel?', 'Cerita bertokoh hewan yang bersikap seperti manusia dan mengandung pesan moral.'],
    ['Bagaimana menulis fabel tentang serangga?', 'Mulailah dengan memilih hewan dengan sifat yang mudah dikenali, lalu membangun konflik kecil dengan pelajaran. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U05'] = 'Fabel';
  TOPIK['M-002-U06'] = ['Tumbuhan', 'वृक्ष', '', [
    ['Apa yang membuat tumbuhan berbeda?', 'Tumbuhan membuat makanannya sendiri melalui fotosintesis dengan bantuan cahaya Matahari dan klorofil.'],
    ['Apa saja kelompok tumbuhan?', 'Antara lain lumut, paku, tumbuhan berbiji terbuka, dan tumbuhan berbunga.'],
    ['Mengapa tumbuhan penting?', 'Tumbuhan menghasilkan oksigen, menjadi makanan, dan menjaga tanah serta air.'],
    ['Apa itu esai alam?', 'Tulisan reflektif tentang makhluk hidup dan alam berdasarkan pengamatan.'],
    ['Bagaimana menulis esai alam tentang tumbuhan?', 'Mulailah dengan mengamati satu makhluk dengan cermat, lalu hubungkan dengan renungan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U06'] = 'Esai alam';
  TOPIK['M-002-U07'] = ['Mikroorganisme', 'सूक्ष्म', '', [
    ['Apa itu mikroorganisme?', 'Makhluk hidup berukuran sangat kecil yang hanya terlihat dengan mikroskop, seperti bakteri, arkea, jamur mikroskopis, dan protozoa.'],
    ['Apakah semuanya berbahaya?', 'Tidak. Banyak yang berguna untuk membuat tempe, yoghurt, dan pupuk, atau membantu pencernaan.'],
    ['Mengapa dipelajari?', 'Pemahaman tentangnya melahirkan antibiotik, vaksin, dan cara mengolah pangan yang aman.'],
    ['Apa itu sains populer?', 'Tulisan tentang ilmu pengetahuan yang dikemas dengan bahasa mudah dipahami orang awam.'],
    ['Bagaimana menulis sains populer tentang mikroorganisme?', 'Mulailah dengan menjelaskan konsep dengan contoh sehari-hari dan menghindari istilah yang tak perlu. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U07'] = 'Sains populer';
  TOPIK['M-002-U08'] = ['Pertumbuhan', 'वृद्धि', '', [
    ['Apa itu pertumbuhan?', 'Pertambahan ukuran atau jumlah sel suatu organisme yang sifatnya tak dapat kembali.'],
    ['Apa beda pertumbuhan dan perkembangan?', 'Pertumbuhan menyangkut pertambahan ukuran, sedangkan perkembangan menyangkut perubahan menuju kedewasaan dan fungsi yang lebih lengkap.'],
    ['Apa yang memengaruhinya?', 'Faktor dalam seperti gen dan hormon, serta faktor luar seperti nutrisi, cahaya, dan suhu.'],
    ['Apa itu sains populer?', 'Tulisan tentang ilmu pengetahuan yang dikemas dengan bahasa mudah dipahami orang awam.'],
    ['Bagaimana menulis sains populer tentang pertumbuhan?', 'Mulailah dengan menjelaskan konsep dengan contoh sehari-hari dan menghindari istilah yang tak perlu. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-002-U08'] = 'Sains populer';
  TOPIK['M-002-U09'] = ['Biologi', 'जीव', '', [
    ['Apa itu organisme?', 'Organisme adalah makhluk hidup yang mampu menjalankan proses kehidupan.'],
    ['Apa itu sel?', 'Sel merupakan unit struktural dan fungsional terkecil penyusun makhluk hidup.'],
    ['Apa perbedaan uniseluler dan multiseluler?', 'Uniseluler tersusun atas satu sel, sedangkan multiseluler tersusun atas banyak sel.'],
    ['Apa itu metabolisme?', 'Metabolisme adalah seluruh reaksi kimia dalam tubuh organisme untuk mempertahankan kehidupan.'],
    ['Apa itu homeostasis?', 'Homeostasis adalah kemampuan organisme mempertahankan kondisi internal tubuh agar relatif stabil.'],
    ['Apa itu reproduksi?', 'Reproduksi adalah proses biologis untuk menghasilkan keturunan, baik secara seksual maupun aseksual.'],
    ['Apa perbedaan pertumbuhan dan perkembangan?', 'Pertumbuhan adalah pertambahan ukuran atau jumlah sel, sedangkan perkembangan adalah proses menuju kematangan.'],
    ['Apa itu adaptasi?', 'Adaptasi adalah karakteristik yang membantu organisme bertahan hidup dan berkembang biak di lingkungannya.'],
    ['Apa itu respons terhadap rangsangan?', 'Respons adalah kemampuan organisme bereaksi terhadap perubahan lingkungan, seperti daun putri malu yang menutup saat disentuh.'],
    ['Apa perbedaan autotrof dan heterotrof?', 'Autotrof menghasilkan bahan organik sendiri, sedangkan heterotrof memperoleh bahan organik dari organisme lain.'],
    ['Apa itu habitat?', 'Habitat adalah tempat alami organisme hidup dan memenuhi kebutuhan hidupnya.'],
    ['Apa itu ekosistem?', 'Ekosistem adalah kesatuan antara makhluk hidup dan lingkungan tak hidup yang saling berinteraksi.'],
    ['Apa perbedaan biotik dan abiotik?', 'Biotik adalah komponen hidup, sedangkan abiotik adalah komponen tak hidup dalam lingkungan.'],
    ['Apa itu klasifikasi makhluk hidup?', 'Klasifikasi adalah pengelompokan organisme berdasarkan persamaan dan perbedaan karakteristiknya.'],
    ['Mengapa istilah biologi penting dipelajari?', 'Istilah biologi membantu memahami proses kehidupan, keanekaragaman organisme, dan hubungan makhluk hidup dengan lingkungannya.'],
    ['Bagaimana menulis sains populer tentang makhluk hidup?', 'Gunakan bahasa sederhana, contoh sehari-hari, dan fakta ilmiah dari sumber tepercaya agar tulisan mudah dipahami dan akurat.']]];
  GENRE['M-002-U09'] = 'Sains populer';
  TOPIK['M-003-U01'] = ['Kepala', 'शिरस्', '', [
    ['Apa saja bagian kepala?', 'Kepala memuat otak, mata, telinga, hidung, dan mulut. Wajah adalah bagian depannya.'],
    ['Mengapa kepala penting?', 'Banyak organ indra dan pusat kendali tubuh berada di sana, sehingga perlu dilindungi tengkorak.'],
    ['Mengapa wajah sering dipuisikan?', 'Wajah menampakkan perasaan dan identitas seseorang, sehingga sering menjadi sumber gambaran dalam puisi.'],
    ['Apa itu puisi deskriptif?', 'Puisi yang melukiskan sesuatu secara rinci agar pembaca dapat membayangkannya.'],
    ['Bagaimana menulis puisi deskriptif tentang kepala?', 'Mulailah dengan memilih detail yang paling khas, lalu susun dengan citraan indra. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-003-U01'] = 'Puisi deskriptif';
  TOPIK['M-003-U02'] = ['Anggota gerak', 'हस्त', '', [
    ['Apa yang dimaksud anggota gerak?', 'Bagian tubuh yang dipakai untuk bergerak dan bekerja, yaitu tangan dan kaki, termasuk sendi dan otot yang menggerakkannya.'],
    ['Bagaimana strukturnya?', 'Tersusun dari tulang, sendi, otot, dan saraf. Bahu, siku, dan pergelangan memungkinkan gerak yang beragam.'],
    ['Bagaimana merawatnya?', 'Aktivitas fisik, istirahat, dan posisi yang benar membantu mencegah cedera.'],
    ['Apa itu artikel kesehatan?', 'Tulisan informatif tentang tubuh dan cara menjaganya, berdasarkan sumber yang dapat dipercaya.'],
    ['Bagaimana menulis artikel kesehatan tentang anggota gerak?', 'Mulailah dengan memakai sumber tepercaya, lalu jelaskan dengan bahasa jernih dan tanpa menakut-nakuti. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-003-U02'] = 'Artikel kesehatan';
  TOPIK['M-003-U03'] = ['Organ (biologi)', 'हृदय', '', [
    ['Apa itu organ dalam?', 'Bagian tubuh di rongga dada dan perut yang menjalankan fungsi tertentu, seperti jantung, paru-paru, hati, ginjal, dan lambung.'],
    ['Apa peran jantung?', 'Jantung memompa darah ke seluruh tubuh agar oksigen dan zat gizi sampai ke sel.'],
    ['Bagaimana menjaga organ dalam?', 'Pola makan seimbang, olahraga, dan pemeriksaan kesehatan berkala. Untuk keluhan, bertanyalah kepada tenaga kesehatan.'],
    ['Apa itu sains populer?', 'Tulisan tentang ilmu pengetahuan yang dikemas dengan bahasa mudah dipahami orang awam.'],
    ['Bagaimana menulis sains populer tentang organ (biologi)?', 'Mulailah dengan menjelaskan konsep dengan contoh sehari-hari dan menghindari istilah yang tak perlu. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-003-U03'] = 'Sains populer';
  TOPIK['M-003-U04'] = ['Sistem organ', 'अङ्ग', '', [
    ['Apa itu sistem organ?', 'Kumpulan organ yang bekerja sama untuk satu fungsi besar, misalnya sistem pencernaan, peredaran darah, dan pernapasan.'],
    ['Bagaimana sistem saling terkait?', 'Pernapasan menyediakan oksigen, peredaran darah mengangkutnya, dan pencernaan menyediakan zat gizi. Gangguan satu sistem dapat memengaruhi yang lain.'],
    ['Mengapa dipelajari?', 'Pemahaman sistem tubuh menjadi dasar ilmu kedokteran dan kesehatan.'],
    ['Apa itu sains populer?', 'Tulisan tentang ilmu pengetahuan yang dikemas dengan bahasa mudah dipahami orang awam.'],
    ['Bagaimana menulis sains populer tentang sistem organ?', 'Mulailah dengan menjelaskan konsep dengan contoh sehari-hari dan menghindari istilah yang tak perlu. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-003-U04'] = 'Sains populer';
  TOPIK['M-003-U05'] = ['Tulang', 'अस्थि', '', [
    ['Apa fungsi tulang?', 'Menopang tubuh, melindungi organ, tempat melekatnya otot, dan menyimpan mineral seperti kalsium.'],
    ['Bagaimana tulang dan otot bekerja sama?', 'Otot yang berkontraksi menarik tulang melalui sendi sehingga tubuh bergerak.'],
    ['Bagaimana menjaganya?', 'Gizi yang cukup, terutama kalsium dan vitamin D, serta olahraga beban ringan membantu tulang tetap kuat.'],
    ['Apa itu sains populer?', 'Tulisan tentang ilmu pengetahuan yang dikemas dengan bahasa mudah dipahami orang awam.'],
    ['Bagaimana menulis sains populer tentang tulang?', 'Mulailah dengan menjelaskan konsep dengan contoh sehari-hari dan menghindari istilah yang tak perlu. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-003-U05'] = 'Sains populer';
  TOPIK['M-003-U06'] = ['Indra', 'इन्द्रिय', '', [
    ['Apa saja indra manusia?', 'Penglihatan, pendengaran, penciuman, pengecapan, dan peraba. Masing-masing memiliki reseptor khusus.'],
    ['Bagaimana indra bekerja?', 'Reseptor mengubah rangsangan menjadi sinyal saraf yang diolah otak menjadi persepsi.'],
    ['Apa kaitannya dengan puisi?', 'Penyair memakai citraan indra, seperti bunyi, warna, dan rasa, agar pembaca ikut merasakan yang digambarkan.'],
    ['Apa itu puisi deskriptif?', 'Puisi yang melukiskan sesuatu secara rinci agar pembaca dapat membayangkannya.'],
    ['Bagaimana menulis puisi deskriptif tentang indra?', 'Mulailah dengan memilih detail yang paling khas, lalu susun dengan citraan indra. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-003-U06'] = 'Puisi deskriptif';
  TOPIK['M-003-U07'] = ['Fisiologi', 'प्राण', '', [
    ['Apa itu fisiologi?', 'Ilmu tentang cara kerja tubuh makhluk hidup, dari tingkat sel hingga organ dan sistem.'],
    ['Apa itu homeostasis?', 'Kemampuan tubuh mempertahankan kondisi dalam yang stabil, misalnya suhu dan kadar gula darah.'],
    ['Mengapa penting untuk kesehatan?', 'Memahami fungsi normal membantu mengenali gangguan dan merancang pencegahan serta pengobatannya.'],
    ['Apa itu artikel kesehatan?', 'Tulisan informatif tentang tubuh dan cara menjaganya, berdasarkan sumber yang dapat dipercaya.'],
    ['Bagaimana menulis artikel kesehatan tentang fisiologi?', 'Mulailah dengan memakai sumber tepercaya, lalu jelaskan dengan bahasa jernih dan tanpa menakut-nakuti. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-003-U07'] = 'Artikel kesehatan';
  TOPIK['M-004-U01'] = ['Pikiran', 'मनस्', '', [
    ['Apa itu pikiran?', 'Kemampuan menimbang, menyimpulkan, mengingat, dan memecahkan masalah, baik yang disadari maupun tidak.'],
    ['Apa hubungan pikiran dan bahasa?', 'Keduanya saling terkait: bahasa membantu menyusun pikiran, dan pikiran diolah lewat bahasa.'],
    ['Mengapa pikiran dibahas filsafat dan psikologi?', 'Hakikat pikiran dan hubungannya dengan otak masih menjadi bahan perdebatan.'],
    ['Apa itu esai reflektif?', 'Esai yang mengajak pembaca merenungkan suatu gagasan berdasarkan pengalaman penulis.'],
    ['Bagaimana menulis esai reflektif tentang pikiran?', 'Mulailah dengan mengaitkan gagasan dengan pengalaman pribadi lalu menimbang maknanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-004-U01'] = 'Esai reflektif';
  TOPIK['M-004-U02'] = ['Memori', 'स्मृति', '', [
    ['Apa itu memori?', 'Kemampuan menyimpan, mempertahankan, dan memanggil kembali informasi atau pengalaman.'],
    ['Apa saja jenisnya?', 'Antara lain memori jangka pendek dan jangka panjang. Latihan dan pengulangan membantu memindahkan informasi ke memori jangka panjang.'],
    ['Mengapa memori tidak selalu akurat?', 'Ingatan bisa berubah atau terdistorsi seiring waktu, itulah sebabnya memoar bersifat tafsir pribadi atas masa lalu.'],
    ['Apa itu memoar?', 'Tulisan tentang kenangan pribadi penulis yang disusun sebagai kisah.'],
    ['Bagaimana menulis memoar tentang memori?', 'Mulailah dengan memilih satu kenangan yang kuat, lalu menceritakannya dengan jujur dan detail. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-004-U02'] = 'Memoar';
  TOPIK['M-004-U03'] = ['Logika', 'तर्क', '', [
    ['Apa itu logika?', 'Ilmu tentang aturan berpikir yang benar, yaitu bagaimana kesimpulan ditarik dari pernyataan yang diketahui.'],
    ['Apa beda deduksi dan induksi?', 'Deduksi menurunkan kesimpulan khusus dari premis umum, sedangkan induksi menyimpulkan secara umum dari banyak contoh.'],
    ['Mengapa logika penting?', 'Logika membantu menyusun argumen yang sahih dan mengenali kekeliruan penalaran.'],
    ['Apa itu kisah detektif?', 'Cerita yang berpusat pada pemecahan misteri lewat petunjuk dan penalaran.'],
    ['Bagaimana menulis kisah detektif tentang logika?', 'Mulailah dengan menyebar petunjuk dan membiarkan pembaca ikut menalar. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-004-U03'] = 'Kisah detektif';
  TOPIK['M-004-U04'] = ['Pemahaman', 'बोध', '', [
    ['Apa itu pemahaman?', 'Kemampuan menangkap makna sesuatu, bukan sekadar menghafal.'],
    ['Bagaimana pemahaman terbentuk?', 'Lewat pengalaman, penjelasan, dan menghubungkan hal baru dengan yang sudah diketahui.'],
    ['Apa bedanya dengan pengetahuan?', 'Pengetahuan bisa berupa informasi tersimpan, sedangkan pemahaman berarti mampu menjelaskan dan menerapkannya.'],
    ['Apa itu esai reflektif?', 'Esai yang mengajak pembaca merenungkan suatu gagasan berdasarkan pengalaman penulis.'],
    ['Bagaimana menulis esai reflektif tentang pemahaman?', 'Mulailah dengan mengaitkan gagasan dengan pengalaman pribadi lalu menimbang maknanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-004-U04'] = 'Esai reflektif';
  TOPIK['M-004-U05'] = ['Kesadaran', 'चेतना', '', [
    ['Apa itu kesadaran?', 'Keadaan menyadari diri dan lingkungan, termasuk pengalaman, pikiran, dan perasaan.'],
    ['Mengapa sulit dijelaskan?', 'Para ilmuwan dan filsuf masih memperdebatkan bagaimana pengalaman subjektif muncul dari kerja otak.'],
    ['Apa kaitannya dengan tidur dan mimpi?', 'Tingkat kesadaran berubah selama tidur dan di bawah pengaruh zat tertentu.'],
    ['Apa itu fiksi psikologis?', 'Fiksi yang menyoroti batin tokoh, pikiran, dan motif.'],
    ['Bagaimana menulis fiksi psikologis tentang kesadaran?', 'Mulailah dengan menulis dari sudut pandang batin tokoh dan memperlihatkan keraguannya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-004-U05'] = 'Fiksi psikologis';
  TOPIK['M-004-U06'] = ['Imajinasi', 'कल्पना', '', [
    ['Apa itu imajinasi?', 'Kemampuan membentuk gambaran atau gagasan yang tidak hadir di depan indra.'],
    ['Apa perannya?', 'Imajinasi mendasari kreativitas, perencanaan, dan pemecahan masalah, serta menjadi bahan seni dan sains.'],
    ['Bagaimana melatihnya?', 'Dengan membaca, bermain, menulis, dan mencoba melihat sesuatu dari sudut pandang berbeda.'],
    ['Apa itu fantasi?', 'Fiksi yang menghadirkan dunia atau kekuatan yang tak ada di kenyataan.'],
    ['Bagaimana menulis fantasi tentang imajinasi?', 'Mulailah dengan merancang aturan dunia yang konsisten lalu menceritakan tokohnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-004-U06'] = 'Fantasi';
  TOPIK['M-004-U07'] = ['Pengambilan keputusan', 'निश्चय', '', [
    ['Apa itu pengambilan keputusan?', 'Proses memilih satu tindakan dari beberapa pilihan setelah menimbang keadaan.'],
    ['Apa saja tahapnya?', 'Mengenali masalah, mengumpulkan informasi, menimbang pilihan, memutuskan, lalu menilai hasilnya.'],
    ['Apa yang memengaruhinya?', 'Nalar, emosi, kebiasaan, dan tekanan lingkungan. Karena itu keputusan tidak selalu sepenuhnya rasional.'],
    ['Apa itu fiksi psikologis?', 'Fiksi yang menyoroti batin tokoh, pikiran, dan motif.'],
    ['Bagaimana menulis fiksi psikologis tentang pengambilan keputusan?', 'Mulailah dengan menulis dari sudut pandang batin tokoh dan memperlihatkan keraguannya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-004-U07'] = 'Fiksi psikologis';
  TOPIK['M-005-U01'] = ['Kebahagiaan', 'सुख', '', [
    ['Apa itu kebahagiaan?', 'Keadaan batin yang menyenangkan, seperti rasa puas dan gembira.'],
    ['Apa pandangan tentang sumbernya?', 'Dari hubungan baik, tujuan hidup, dan kesehatan, bukan hanya harta. Tiap budaya dan filsuf memaknainya berbeda.'],
    ['Bagaimana kebahagiaan dikaji?', 'Psikologi positif meneliti faktor yang menyumbang kesejahteraan seseorang.'],
    ['Apa itu komedi?', 'Karya yang bertujuan menghibur lewat humor dan situasi lucu.'],
    ['Bagaimana menulis komedi tentang kebahagiaan?', 'Mulailah dengan mencari ketidaksesuaian yang lucu, lalu mengatur waktu munculnya kejutan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-005-U01'] = 'Komedi';
  TOPIK['M-005-U02'] = ['Kesedihan', 'शोक', '', [
    ['Apa itu kesedihan?', 'Emosi yang timbul akibat kehilangan, kekecewaan, atau penderitaan.'],
    ['Apakah kesedihan selalu buruk?', 'Tidak. Ia wajar dan bisa membantu manusia memproses kehilangan, tetapi yang berkepanjangan perlu mendapat dukungan.'],
    ['Mengapa kesedihan sering menjadi bahan seni?', 'Karena pengalamannya universal, sehingga puisi dan musik tentangnya mudah menyentuh pembaca.'],
    ['Apa itu puisi lirik?', 'Puisi yang mengungkapkan perasaan pribadi penyair dengan musikalitas bahasa.'],
    ['Bagaimana menulis puisi lirik tentang kesedihan?', 'Mulailah dengan menamai perasaan yang paling jujur, lalu mengungkapkannya lewat bunyi dan citraan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-005-U02'] = 'Puisi lirik';
  TOPIK['M-005-U03'] = ['Kemarahan', 'क्रोध', '', [
    ['Apa itu kemarahan?', 'Emosi yang muncul saat merasa terancam, diperlakukan tidak adil, atau terhalang.'],
    ['Bagaimana ia memengaruhi tubuh?', 'Detak jantung dan tekanan darah dapat meningkat.'],
    ['Bagaimana mengelolanya?', 'Dengan mengenali pemicu, menarik napas, dan menyalurkannya dengan cara yang tidak merugikan, misalnya berbicara atau berolahraga.'],
    ['Apa itu tragedi?', 'Karya yang menggambarkan kejatuhan tokoh akibat konflik atau kekeliruan, sering berakhir pilu.'],
    ['Bagaimana menulis tragedi tentang kemarahan?', 'Mulailah dengan menumbuhkan simpati pada tokoh sebelum konflik memuncak. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-005-U03'] = 'Tragedi';
  TOPIK['M-005-U04'] = ['Ketakutan', 'भय', '', [
    ['Apa itu ketakutan?', 'Reaksi terhadap bahaya yang nyata atau dibayangkan, sering disertai respons tubuh berupa waspada atau menghindar.'],
    ['Apa beda takut dan cemas?', 'Takut tertuju pada ancaman yang jelas, sedangkan kecemasan lebih berupa kekhawatiran akan hal yang belum pasti.'],
    ['Kapan perlu bantuan?', 'Bila ketakutan atau kecemasan mengganggu kegiatan sehari-hari, berkonsultasilah dengan tenaga profesional.'],
    ['Apa itu cerita menegangkan?', 'Cerita yang membangun rasa cemas dan penasaran pembaca.'],
    ['Bagaimana menulis cerita menegangkan tentang ketakutan?', 'Mulailah dengan menaikkan ketegangan secara bertahap dan menahan jawaban. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-005-U04'] = 'Cerita menegangkan';
  TOPIK['M-005-U05'] = ['Cinta', 'प्रेम', '', [
    ['Apa itu cinta?', 'Perasaan kasih dan kelekatan yang kuat kepada seseorang atau sesuatu. Maknanya luas, dari cinta keluarga hingga cinta romantis.'],
    ['Apa jenis-jenisnya?', 'Para pemikir membedakannya, misalnya cinta romantis, persahabatan, kasih sayang keluarga, dan cinta kepada sesama.'],
    ['Mengapa cinta menjadi tema abadi?', 'Karena menyentuh pengalaman manusia yang paling mendasar, sehingga hadir di sastra setiap zaman.'],
    ['Apa itu roman?', 'Karya tentang hubungan percintaan antartokoh.'],
    ['Bagaimana menulis roman tentang cinta?', 'Mulailah dengan membangun daya tarik dua tokoh dan hambatan yang menguji mereka. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-005-U05'] = 'Roman';
  TOPIK['M-005-U06'] = ['Keberanian', 'शौर्य', '', [
    ['Apa itu keberanian?', 'Kesediaan menghadapi bahaya, kesulitan, atau rasa takut demi sesuatu yang dianggap penting.'],
    ['Apakah berani berarti tanpa takut?', 'Tidak. Orang berani tetap merasa takut tetapi memilih bertindak.'],
    ['Apa jenisnya?', 'Ada keberanian fisik, moral, dan batin, misalnya berani jujur atau mengakui kesalahan.'],
    ['Apa itu kisah kepahlawanan?', 'Cerita tentang tokoh yang menghadapi bahaya demi sesuatu yang luhur.'],
    ['Bagaimana menulis kisah kepahlawanan tentang keberanian?', 'Mulailah dengan menunjukkan tokoh yang takut tetapi tetap bertindak. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-005-U06'] = 'Kisah kepahlawanan';
  TOPIK['M-005-U07'] = ['Perdamaian', 'शान्ति', '', [
    ['Apa itu perdamaian?', 'Keadaan selaras tanpa permusuhan dan kekerasan. Dalam arti sempit, damai berarti tidak ada perang.'],
    ['Apa hubungannya dengan keadilan?', 'Damai bukan sekadar tidak ada pertikaian terbuka. Selama satu kelompok masih ditekan kelompok lain, kedamaian belum terwujud.'],
    ['Apa itu kedamaian batin?', 'Ketenangan di dalam diri, yang menurut sebagian orang dapat dirasakan bahkan di tengah keadaan yang bergejolak.'],
    ['Apa itu sastra kontemplatif?', 'Tulisan tenang yang mengajak merenung tentang makna hidup.'],
    ['Bagaimana menulis sastra kontemplatif tentang perdamaian?', 'Mulailah dari satu saat yang hening, tulis dengan kalimat pendek, lalu biarkan pembaca menyimpulkan sendiri. Kaitkan dengan fakta dari artikel di atas supaya tulisannya tidak mengada-ada.']]];
  GENRE['M-005-U07'] = 'Sastra kontemplatif';
  TOPIK['M-005-U08'] = ['Keinginan', 'इच्छा', '', [
    ['Apa itu keinginan?', 'Dorongan untuk memperoleh atau mencapai sesuatu.'],
    ['Apa kaitannya dengan kebutuhan?', 'Kebutuhan bersifat mendasar untuk bertahan hidup, sedangkan keinginan lebih luas dan dapat berubah.'],
    ['Mengapa kerinduan jadi tema sastra?', 'Karena rasa ingin bertemu atau kembali adalah perasaan yang akrab, sehingga mudah ditemukan dalam puisi dan lagu.'],
    ['Apa itu puisi lirik?', 'Puisi yang mengungkapkan perasaan pribadi penyair dengan musikalitas bahasa.'],
    ['Bagaimana menulis puisi lirik tentang keinginan?', 'Mulailah dengan menamai perasaan yang paling jujur, lalu mengungkapkannya lewat bunyi dan citraan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-005-U08'] = 'Puisi lirik';
  TOPIK['M-006-U01'] = ['Kelompok sosial', 'गण', '', [
    ['Apa itu kelompok sosial?', 'Kumpulan orang yang saling berinteraksi dan merasa menjadi bagian dari kesatuan.'],
    ['Apa jenisnya?', 'Ada kelompok primer yang akrab seperti keluarga, dan sekunder yang lebih formal seperti organisasi.'],
    ['Apa pengaruhnya?', 'Kelompok membentuk norma, kebiasaan, dan identitas anggotanya.'],
    ['Apa itu fiksi sosial?', 'Fiksi yang menyoroti kehidupan dan masalah masyarakat.'],
    ['Bagaimana menulis fiksi sosial tentang kelompok sosial?', 'Mulailah dengan mengamati peristiwa sosial, lalu hadirkan lewat tokoh yang manusiawi. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-006-U01'] = 'Fiksi sosial';
  TOPIK['M-006-U02'] = ['Organisasi', 'संघ', '', [
    ['Apa itu organisasi?', 'Wadah kerja sama sekelompok orang untuk mencapai tujuan bersama dengan pembagian peran.'],
    ['Apa unsur pentingnya?', 'Tujuan, struktur, aturan, dan anggota.'],
    ['Mengapa organisasi penting?', 'Pekerjaan besar yang tidak mungkin dilakukan seorang diri dapat diselesaikan lewat kerja sama.'],
    ['Apa itu feature jurnalistik?', 'Tulisan jurnalistik yang mendalam dan bernuansa kisah, bukan sekadar berita.'],
    ['Bagaimana menulis feature jurnalistik tentang organisasi?', 'Mulailah dengan mengumpulkan fakta dan wawancara, lalu menyusunnya seperti cerita. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-006-U02'] = 'Feature jurnalistik';
  TOPIK['M-006-U03'] = ['Stratifikasi sosial', 'वर्ग', '', [
    ['Apa itu stratifikasi sosial?', 'Pengelompokan masyarakat ke dalam lapisan bertingkat berdasarkan hal seperti kekayaan, kekuasaan, atau kehormatan.'],
    ['Apa bedanya sistem tertutup dan terbuka?', 'Pada sistem tertutup perpindahan lapisan sulit, sedangkan pada sistem terbuka lebih mungkin.'],
    ['Mengapa dikaji kritis?', 'Pelapisan dapat menimbulkan ketimpangan sehingga ilmu sosial mempelajari sebab dan dampaknya.'],
    ['Apa itu fiksi sosial?', 'Fiksi yang menyoroti kehidupan dan masalah masyarakat.'],
    ['Bagaimana menulis fiksi sosial tentang stratifikasi sosial?', 'Mulailah dengan mengamati peristiwa sosial, lalu hadirkan lewat tokoh yang manusiawi. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-006-U03'] = 'Fiksi sosial';
  TOPIK['M-006-U04'] = ['Masyarakat', 'समाज', '', [
    ['Apa itu masyarakat?', 'Kumpulan orang yang hidup bersama dalam interaksi berkelanjutan dengan adat dan rasa identitas bersama.'],
    ['Apa yang membuat masyarakat bertahan?', 'Kemampuan berlanjut lintas generasi, kepemimpinan, dan kebudayaan.'],
    ['Apa yang mengubahnya?', 'Teknologi, ekonomi, ideologi, kebijakan, dan prakarsa individu.'],
    ['Apa itu fiksi sosial?', 'Fiksi yang menyoroti kehidupan dan masalah masyarakat.'],
    ['Bagaimana menulis fiksi sosial tentang masyarakat?', 'Mulailah dengan mengamati peristiwa sosial, lalu hadirkan lewat tokoh yang manusiawi. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-006-U04'] = 'Fiksi sosial';
  TOPIK['M-006-U05'] = ['Norma sosial', 'आचार', '', [
    ['Apa itu norma sosial?', 'Aturan tak tertulis atau tertulis tentang perilaku yang dianggap pantas dalam masyarakat.'],
    ['Apa jenisnya?', 'Dari kebiasaan sehari-hari dan tata krama hingga adat serta hukum yang bersanksi lebih tegas.'],
    ['Mengapa norma berbeda tiap budaya?', 'Karena dibentuk oleh sejarah dan nilai setempat, sehingga yang sopan di satu tempat belum tentu di tempat lain.'],
    ['Apa itu cerita rakyat?', 'Kisah turun-temurun dalam suatu masyarakat yang diwariskan secara lisan.'],
    ['Bagaimana menulis cerita rakyat tentang norma sosial?', 'Mulailah dengan mengumpulkan versi lisan, mencatat sumbernya, dan menuturkannya dengan jujur. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-006-U05'] = 'Cerita rakyat';
  TOPIK['M-006-U06'] = ['Konflik sosial', 'विग्रह', '', [
    ['Apa itu konflik sosial?', 'Pertentangan antarindividu atau kelompok akibat perbedaan kepentingan, nilai, atau sumber daya.'],
    ['Apakah konflik selalu merusak?', 'Tidak selalu. Bila dikelola, ia dapat mendorong perubahan, tetapi konflik yang tak terselesaikan dapat merusak.'],
    ['Bagaimana menyelesaikannya?', 'Lewat dialog, mediasi, kompromi, dan aturan yang adil.'],
    ['Apa itu drama?', 'Karya yang ditulis untuk dipentaskan dengan dialog dan konflik antartokoh.'],
    ['Bagaimana menulis drama tentang konflik sosial?', 'Mulailah dengan menulis konflik lewat dialog yang singkat dan bernada. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-006-U06'] = 'Drama';
  TOPIK['M-006-U07'] = ['Pemerintahan', 'शासन', '', [
    ['Apa itu pemerintahan?', 'Kegiatan mengatur dan mengelola negara atau wilayah, termasuk membuat dan melaksanakan aturan.'],
    ['Apa bentuknya?', 'Antara lain monarki, republik, demokrasi, dan sistem lain dengan pembagian kekuasaan yang berbeda.'],
    ['Apa fungsinya?', 'Menjaga ketertiban, menyediakan layanan publik, dan melindungi warga.'],
    ['Apa itu fiksi politik?', 'Fiksi yang bertema kekuasaan, pemerintahan, dan kebijakan.'],
    ['Bagaimana menulis fiksi politik tentang pemerintahan?', 'Mulailah dengan menggambarkan kekuasaan lewat nasib tokoh sehari-hari. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-006-U07'] = 'Fiksi politik';
  TOPIK['M-007-U01'] = ['Orang tua', 'पितृ', '', [
    ['Siapa yang disebut orang tua?', 'Ayah dan ibu, yaitu orang yang melahirkan, mengasuh, atau membesarkan anak, termasuk orang tua angkat dan wali.'],
    ['Apa peran orang tua?', 'Memberi perawatan, pendidikan, nilai, dan teladan.'],
    ['Apakah pola pengasuhan sama di semua keluarga?', 'Tidak. Gaya dan pembagian peran bervariasi menurut budaya dan zaman.'],
    ['Apa itu drama keluarga?', 'Kisah tentang hubungan dan konflik dalam keluarga.'],
    ['Bagaimana menulis drama keluarga tentang orang tua?', 'Mulailah dengan menulis kebiasaan keluarga yang khas dan konflik yang akrab. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-007-U01'] = 'Drama keluarga';
  TOPIK['M-007-U02'] = ['Anak', 'पुत्र', '', [
    ['Siapa yang disebut anak?', 'Keturunan langsung seseorang, atau secara umum manusia yang belum dewasa.'],
    ['Apa tahap perkembangannya?', 'Dari bayi, balita, anak, hingga remaja, dengan kebutuhan berbeda di tiap tahap.'],
    ['Mengapa hak anak diperhatikan?', 'Anak rentan dan perlu dilindungi, sehingga ada konvensi dan hukum tentang hak anak.'],
    ['Apa itu cerita anak?', 'Cerita yang disusun agar menarik dan sesuai usia anak.'],
    ['Bagaimana menulis cerita anak tentang anak?', 'Mulailah dengan memakai kalimat sederhana, tokoh dekat anak, dan pesan lembut. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-007-U02'] = 'Cerita anak';
  TOPIK['M-007-U03'] = ['Saudara kandung', 'भ्रातृ', '', [
    ['Siapa saudara kandung?', 'Orang yang berasal dari orang tua yang sama, yaitu kakak atau adik.'],
    ['Apa pengaruh hubungan saudara?', 'Hubungan ini membentuk kemampuan berbagi, bersaing, dan bekerja sama sejak dini.'],
    ['Apakah selalu rukun?', 'Persaingan wajar terjadi, tetapi banyak saudara menjadi sahabat seumur hidup.'],
    ['Apa itu drama keluarga?', 'Kisah tentang hubungan dan konflik dalam keluarga.'],
    ['Bagaimana menulis drama keluarga tentang saudara kandung?', 'Mulailah dengan menulis kebiasaan keluarga yang khas dan konflik yang akrab. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-007-U03'] = 'Drama keluarga';
  TOPIK['M-007-U04'] = ['Kakek', 'पितामह', '', [
    ['Siapa kakek dan nenek?', 'Kakek adalah ayah dari orang tua kita, sedangkan nenek adalah ibu dari orang tua kita. Setiap orang punya dua kakek dan dua nenek kandung.'],
    ['Apa saja sebutan kakek di Indonesia?', 'Beragam menurut daerah, misalnya Engkong (Betawi), Mbah atau Eyang (Jawa), Aki (Sunda), dan Ompung (Batak).'],
    ['Apa peran kakek dan nenek?', 'Sering menjadi pengasuh, penyampai cerita, dan penghubung dengan tradisi keluarga.'],
    ['Apa itu cerita anak?', 'Cerita yang disusun agar menarik dan sesuai usia anak.'],
    ['Bagaimana menulis cerita anak tentang kakek dan nenek?', 'Mulailah dengan kalimat sederhana, tokoh yang dekat dengan anak, dan pesan lembut. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-007-U04'] = 'Cerita anak';
  TOPIK['M-007-U05'] = ['Kekerabatan', 'बन्धु', '', [
    ['Apa itu kekerabatan?', 'Hubungan antarorang yang berasal dari keturunan, perkawinan, atau pengangkatan.'],
    ['Apa jenisnya?', 'Kerabat sedarah, kerabat karena perkawinan, dan sebutan kekerabatan lain yang diatur adat.'],
    ['Apa fungsinya?', 'Mengatur pewarisan, hak dan kewajiban, dan saling membantu.'],
    ['Apa itu drama keluarga?', 'Kisah tentang hubungan dan konflik dalam keluarga.'],
    ['Bagaimana menulis drama keluarga tentang kekerabatan?', 'Mulailah dengan menulis kebiasaan keluarga yang khas dan konflik yang akrab. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-007-U05'] = 'Drama keluarga';
  TOPIK['M-007-U06'] = ['Perkawinan', 'विवाह', '', [
    ['Apa itu perkawinan?', 'Ikatan yang diakui secara hukum, adat, atau agama antara dua orang untuk membangun keluarga.'],
    ['Mengapa berbeda tiap budaya?', 'Syarat, upacara, dan hukum perkawinan beragam menurut agama dan adat.'],
    ['Mengapa jadi tema roman?', 'Karena menjadi titik penting dalam perjalanan hidup dan hubungan antarmanusia.'],
    ['Apa itu roman?', 'Karya tentang hubungan percintaan antartokoh.'],
    ['Bagaimana menulis roman tentang perkawinan?', 'Mulailah dengan membangun daya tarik dua tokoh dan hambatan yang menguji mereka. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-007-U06'] = 'Roman';
  TOPIK['M-007-U07'] = ['Silsilah', 'वंश', '', [
    ['Apa itu silsilah?', 'Catatan atau diagram keturunan dari leluhur ke generasi sekarang.'],
    ['Apa jenis garis keturunan?', 'Patrilineal (dari ayah), matrilineal (dari ibu), dan bilateral (dari keduanya).'],
    ['Mengapa dicatat?', 'Untuk pewarisan, identitas, dan penghormatan kepada leluhur.'],
    ['Apa itu saga keluarga?', 'Kisah panjang yang melintasi beberapa generasi satu keluarga.'],
    ['Bagaimana menulis saga keluarga tentang silsilah?', 'Mulailah dengan menyusun linimasa generasi dan benang merah yang menghubungkannya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-007-U07'] = 'Saga keluarga';
  TOPIK['M-008-U01'] = ['Individu', 'व्यक्ति', '', [
    ['Apa itu individu?', 'Satu orang sebagai makhluk utuh dengan ciri dan pengalaman khas, sekaligus bagian dari masyarakat.'],
    ['Apa hubungan individu dan masyarakat?', 'Keduanya saling membentuk: individu dibentuk lingkungannya dan sebaliknya.'],
    ['Mengapa biografi tentang individu menarik?', 'Karena memperlihatkan bagaimana pilihan pribadi bertemu dengan keadaan zaman.'],
    ['Apa itu biografi?', 'Riwayat hidup seseorang yang ditulis orang lain.'],
    ['Bagaimana menulis biografi tentang individu?', 'Mulailah dengan mengumpulkan sumber, memeriksa fakta, lalu menyusun alur hidup tokohnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-008-U01'] = 'Biografi';
  TOPIK['M-008-U02'] = ['Identitas', 'परिचय', '', [
    ['Apa itu identitas?', 'Pemahaman tentang siapa diri seseorang atau kelompok, dari nama, asal, hingga nilai yang dianut.'],
    ['Dari mana identitas terbentuk?', 'Dari keluarga, budaya, gender, etnis, dan pengalaman sosial.'],
    ['Apakah identitas tetap?', 'Tidak selalu; ia dapat berkembang sepanjang hidup.'],
    ['Apa itu autobiografi?', 'Riwayat hidup yang ditulis oleh tokohnya sendiri.'],
    ['Bagaimana menulis autobiografi tentang identitas?', 'Mulailah dengan memilih tonggak hidup yang bermakna, lalu menceritakannya jujur. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-008-U02'] = 'Autobiografi';
  TOPIK['M-008-U03'] = ['Nama', 'नामन्', '', [
    ['Apa fungsi nama?', 'Menandai dan membedakan seseorang, tempat, atau benda.'],
    ['Apa saja unsur nama?', 'Dapat terdiri atas nama pribadi, nama keluarga, atau gelar, dengan aturan yang berbeda tiap budaya.'],
    ['Mengapa nama sering punya asal-usul cerita?', 'Karena nama sering menyimpan harapan, sejarah, atau kejadian tertentu.'],
    ['Apa itu legenda asal-usul?', 'Cerita rakyat yang menjelaskan asal sebuah nama, tempat, atau benda.'],
    ['Bagaimana menulis legenda asal-usul tentang nama?', 'Mulailah dengan mengajukan pertanyaan tentang asal, lalu jawab lewat kisah yang membekas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-008-U03'] = 'Legenda asal-usul';
  TOPIK['M-008-U04'] = ['Kelompok etnik', 'जाति', '', [
    ['Apa itu kelompok etnik?', 'Sekelompok orang yang merasa sebangsa karena budaya, bahasa, dan keturunan yang sama.'],
    ['Apa beda etnis dan bangsa?', 'Etnis berkaitan dengan budaya dan asal, sedangkan bangsa lebih terkait dengan kesatuan politik.'],
    ['Mengapa perlu dibahas hati-hati?', 'Pengelompokan manusia dapat memicu prasangka bila dipakai untuk merendahkan.'],
    ['Apa itu esai antropologi?', 'Esai tentang manusia dan budaya berdasarkan pengamatan dan kajian.'],
    ['Bagaimana menulis esai antropologi tentang kelompok etnik?', 'Mulailah dengan mengamati kebiasaan dengan rendah hati dan menghindari prasangka. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-008-U04'] = 'Esai antropologi';
  TOPIK['M-008-U05'] = ['Siklus hidup', 'आश्रम', '', [
    ['Apa itu siklus hidup?', 'Tahap perjalanan hidup manusia dari lahir, anak, remaja, dewasa, hingga lanjut usia.'],
    ['Apa ciri tiap tahap?', 'Tiap tahap memiliki tugas perkembangan, kebutuhan, dan peran sosial yang berbeda.'],
    ['Bagaimana dengan tradisi lain?', 'Budaya memiliki upacara peralihan untuk menandai tahap kehidupan.'],
    ['Apa itu fiksi pendewasaan?', 'Fiksi tentang tokoh yang tumbuh dari satu tahap hidup ke tahap berikutnya.'],
    ['Bagaimana menulis fiksi pendewasaan tentang siklus hidup?', 'Mulailah dengan menunjukkan peristiwa yang mengubah cara tokoh melihat dunia. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-008-U05'] = 'Fiksi pendewasaan';
  TOPIK['M-008-U06'] = ['Status sosial', 'पद', '', [
    ['Apa itu status sosial?', 'Kedudukan seseorang dalam masyarakat dengan hak dan kewajibannya.'],
    ['Apa bedanya status bawaan dan diperoleh?', 'Status bawaan didapat sejak lahir, sedangkan status diperoleh lewat usaha atau prestasi.'],
    ['Mengapa status memengaruhi perilaku?', 'Karena orang menyesuaikan diri dengan peran yang diharapkan darinya.'],
    ['Apa itu biografi?', 'Riwayat hidup seseorang yang ditulis orang lain.'],
    ['Bagaimana menulis biografi tentang status sosial?', 'Mulailah dengan mengumpulkan sumber, memeriksa fakta, lalu menyusun alur hidup tokohnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-008-U06'] = 'Biografi';
  TOPIK['M-008-U07'] = ['Kepribadian', 'स्वभाव', '', [
    ['Apa itu kepribadian?', 'Pola sifat, pikiran, dan perilaku yang relatif tetap pada seseorang.'],
    ['Apa yang membentuknya?', 'Keturunan dan lingkungan, termasuk keluarga, teman, dan budaya.'],
    ['Bolehkah percaya penuh pada tes tipe kepribadian?', 'Berhati-hatilah. Tes adalah alat bantu dengan keterbatasan, bukan label tetap.'],
    ['Apa itu studi karakter?', 'Tulisan yang menelaah watak seseorang atau tokoh secara mendalam.'],
    ['Bagaimana menulis studi karakter tentang kepribadian?', 'Mulailah dengan memperlihatkan watak lewat tindakan, ucapan, dan kebiasaan kecil. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-008-U07'] = 'Studi karakter';
  TOPIK['M-009-U01'] = ['Tuhan', 'ईश्वर', '', [
    ['Apa itu Tuhan menurut artikel ini?', 'Dalam banyak agama, Tuhan dipahami sebagai Pencipta atau realitas tertinggi, dengan nama dan sifat yang berbeda-beda.'],
    ['Apa beda monoteisme dan politeisme?', 'Monoteisme meyakini satu Tuhan, sedangkan politeisme meyakini banyak dewa.'],
    ['Mengapa konsepnya beragam?', 'Karena dibentuk oleh ajaran, sejarah, dan pengalaman tiap tradisi.'],
    ['Apa itu himne dan puji-pujian?', 'Nyanyian atau puisi pujaan yang dipersembahkan kepada yang dianggap suci.'],
    ['Bagaimana menulis himne dan puji-pujian tentang tuhan?', 'Mulailah dengan memakai bahasa khidmat dan irama teratur. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U01'] = 'Himne dan puji-pujian';
  TOPIK['M-009-U02'] = ['Kepercayaan', 'श्रद्धा', '', [
    ['Apa itu kepercayaan?', 'Keyakinan bahwa sesuatu benar atau dapat diandalkan, termasuk yang bersifat religius.'],
    ['Apa bedanya dengan pengetahuan?', 'Kepercayaan tidak selalu dibuktikan lewat pengamatan, tetapi dapat membimbing sikap dan tindakan.'],
    ['Mengapa dibahas dalam mitos?', 'Karena mitos menyimpan kepercayaan suatu masyarakat tentang asal dan tatanan dunia.'],
    ['Apa itu mitos?', 'Kisah tradisional tentang asal-usul dunia, dewa, atau kekuatan alam yang dipercaya suatu masyarakat.'],
    ['Bagaimana menulis mitos tentang kepercayaan?', 'Mulailah dengan menelusuri kisah tradisi tentang topik itu, lalu menyajikannya sebagai kisah yang mengalir. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U02'] = 'Mitos';
  TOPIK['M-009-U03'] = ['Spiritualitas', 'अध्यात्म', '', [
    ['Apa itu spiritualitas?', 'Pencarian makna, kedamaian, dan hubungan dengan sesuatu yang melampaui diri, di dalam atau di luar agama.'],
    ['Apa jalannya?', 'Doa, meditasi, ibadah, perenungan, dan pelayanan kepada sesama.'],
    ['Apa bedanya dengan agama?', 'Agama berupa sistem ajaran dan lembaga, sedangkan spiritualitas lebih pada pengalaman batin.'],
    ['Apa itu sastra kontemplatif?', 'Tulisan tenang yang mengajak merenung tentang makna hidup.'],
    ['Bagaimana menulis sastra kontemplatif tentang spiritualitas?', 'Mulailah dengan menulis dengan kalimat pendek dan hening, lalu membiarkan pembaca menyimpulkan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U03'] = 'Sastra kontemplatif';
  TOPIK['M-009-U04'] = ['Ritual', 'यज्ञ', '', [
    ['Apa itu ritual?', 'Rangkaian tindakan simbolis yang dilakukan menurut tata cara tertentu, biasanya bermakna keagamaan atau sosial.'],
    ['Apa fungsinya?', 'Menandai peristiwa penting, mempererat komunitas, dan menyampaikan nilai.'],
    ['Apa contohnya?', 'Upacara kelahiran, pernikahan, kematian, dan peringatan hari suci.'],
    ['Apa itu artikel budaya?', 'Tulisan informatif tentang tradisi dan kebiasaan suatu masyarakat.'],
    ['Bagaimana menulis artikel budaya tentang ritual?', 'Mulailah dengan menjelaskan konteks dan makna dengan menghormati pelakunya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U04'] = 'Artikel budaya';
  TOPIK['M-009-U05'] = ['Kitab suci', 'शास्त्र', '', [
    ['Apa itu kitab suci?', 'Tulisan yang dianggap suci dan menjadi sumber ajaran suatu agama.'],
    ['Bagaimana kitab dipelajari?', 'Lewat pembacaan, penafsiran, dan penjelasan oleh para ahli.'],
    ['Mengapa penafsiran dapat berbeda?', 'Karena bahasa, konteks sejarah, dan metode yang dipakai penafsir berbeda.'],
    ['Apa itu tafsir dan ulasan?', 'Tulisan yang menjelaskan dan menimbang makna suatu teks.'],
    ['Bagaimana menulis tafsir dan ulasan tentang kitab suci?', 'Mulailah dengan mengutip bagian teks, lalu jelaskan beserta sumber penafsir. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U05'] = 'Tafsir dan ulasan';
  TOPIK['M-009-U06'] = ['Etika', 'नीति', '', [
    ['Apa itu etika?', 'Cabang filsafat yang membahas baik dan buruk serta bagaimana seharusnya manusia bertindak.'],
    ['Apa beda etika dan moral?', 'Moral menyangkut nilai dan perilaku yang dipegang, sedangkan etika adalah kajian atau pedoman refleksi atasnya.'],
    ['Mengapa dibawa lewat perumpamaan?', 'Kisah singkat memudahkan pembaca menangkap ajaran moral.'],
    ['Apa itu kisah perumpamaan?', 'Cerita singkat yang mengandung ajaran lewat kiasan.'],
    ['Bagaimana menulis kisah perumpamaan tentang etika?', 'Mulailah dengan memilih kisah sederhana yang kiasannya jelas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U06'] = 'Kisah perumpamaan';
  TOPIK['M-009-U07'] = ['Hukum', 'धर्मशास्त्र', '', [
    ['Apa itu hukum agama?', 'Sistem hukum yang berdasarkan ketentuan agama tertentu, biasanya bersumber dari kitab suci.'],
    ['Apa cakupannya?', 'Ada yang mengatur ibadah, ada pula yang mengatur keluarga, ekonomi, atau pidana, tergantung tradisinya.'],
    ['Bagaimana kedudukannya di Indonesia?', 'Hukum di Indonesia bersifat campuran. Selain hukum warisan Eropa, ada hukum adat dan hukum agama, terutama hukum Islam untuk urusan seperti perkawinan dan warisan.'],
    ['Apa itu tafsir dan ulasan?', 'Tulisan yang menjelaskan dan menimbang makna suatu teks.'],
    ['Bagaimana menulis tafsir dan ulasan tentang hukum agama?', 'Mulailah dengan mengutip bagian teks, lalu jelaskan beserta sumber penafsirnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U07'] = 'Tafsir dan ulasan';
  TOPIK['M-009-U08'] = ['Kehidupan setelah kematian', 'परलोक', '', [
    ['Apa itu kehidupan setelah kematian?', 'Gagasan bahwa sesuatu tetap ada atau berlanjut setelah kematian jasmani.'],
    ['Bagaimana tiap tradisi memandangnya?', 'Ada pandangan tentang surga dan neraka, reinkarnasi, atau alam leluhur.'],
    ['Mengapa mitos membahasnya?', 'Karena kematian adalah misteri yang dihadapi semua manusia.'],
    ['Apa itu mitos?', 'Kisah tradisional tentang asal-usul dunia, dewa, atau kekuatan alam yang dipercaya suatu masyarakat.'],
    ['Bagaimana menulis mitos tentang kehidupan setelah kematian?', 'Mulailah dengan menelusuri kisah tradisi tentang topik itu, lalu menyajikannya sebagai kisah yang mengalir. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-009-U08'] = 'Mitos';
  TOPIK['M-010-U01'] = ['Ilmu pengetahuan', 'विज्ञान', '', [
    ['Apa itu ilmu pengetahuan?', 'Upaya sistematis memahami alam lewat pengamatan, percobaan, dan penalaran.'],
    ['Apa ciri metode ilmiah?', 'Merumuskan pertanyaan, hipotesis, pengujian, lalu penarikan kesimpulan yang bisa diperiksa orang lain.'],
    ['Apa cabang besarnya?', 'Ilmu alam, ilmu sosial, dan ilmu formal seperti matematika.'],
    ['Apa itu artikel ilmiah populer?', 'Artikel yang menyampaikan temuan ilmiah dengan bahasa yang ringan.'],
    ['Bagaimana menulis artikel ilmiah populer tentang ilmu pengetahuan?', 'Mulailah dengan mengubah temuan menjadi cerita dengan contoh dan sumber. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-010-U01'] = 'Artikel ilmiah populer';
  TOPIK['M-010-U02'] = ['Pendidikan', 'शिक्षा', '', [
    ['Apa itu pendidikan?', 'Proses membantu seseorang mengembangkan pengetahuan, keterampilan, dan karakter.'],
    ['Apa jalurnya?', 'Formal di sekolah, nonformal di kursus, dan informal di keluarga serta lingkungan.'],
    ['Mengapa penting?', 'Pendidikan menunjang kemajuan pribadi dan masyarakat.'],
    ['Apa itu esai pendidikan?', 'Esai yang menimbang cara dan tujuan belajar.'],
    ['Bagaimana menulis esai pendidikan tentang pendidikan?', 'Mulailah dengan mengaitkan gagasan dengan pengalaman kelas dan penelitian. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-010-U02'] = 'Esai pendidikan';
  TOPIK['M-010-U03'] = ['Guru', 'गुरु', '', [
    ['Siapa itu guru?', 'Orang yang mengajar dan membimbing peserta didik, di dalam maupun luar sekolah.'],
    ['Apa peran guru?', 'Menyampaikan ilmu, memberi teladan, dan menumbuhkan semangat belajar.'],
    ['Mengapa kata guru berakar dari Sanskerta?', 'Kata guru berasal dari bahasa Sanskerta yang berarti pembimbing atau yang dihormati.'],
    ['Apa itu kisah inspiratif?', 'Cerita nyata atau rekaan tentang usaha dan keteguhan yang menyemangati.'],
    ['Bagaimana menulis kisah inspiratif tentang guru?', 'Mulailah dengan menyoroti rintangan dan proses, bukan hanya keberhasilan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-010-U03'] = 'Kisah inspiratif';
  TOPIK['M-010-U04'] = ['Siswa', 'शिष्य', '', [
    ['Siapa itu siswa?', 'Orang yang menuntut ilmu pada lembaga pendidikan atau pada seorang guru.'],
    ['Apa hak dan kewajibannya?', 'Berhak memperoleh pengajaran yang layak, dan berkewajiban mengikuti pembelajaran serta menjaga tata tertib.'],
    ['Bagaimana belajar yang efektif?', 'Dengan rasa ingin tahu, latihan, dan pendampingan yang baik.'],
    ['Apa itu kisah inspiratif?', 'Cerita nyata atau rekaan tentang usaha dan keteguhan yang menyemangati.'],
    ['Bagaimana menulis kisah inspiratif tentang siswa?', 'Mulailah dengan menyoroti rintangan dan proses, bukan hanya keberhasilan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-010-U04'] = 'Kisah inspiratif';
  TOPIK['M-010-U05'] = ['Penelitian', 'अन्वेषण', '', [
    ['Apa itu penelitian?', 'Kegiatan mengumpulkan dan menganalisis data secara sistematis untuk menjawab pertanyaan.'],
    ['Apa tahapnya?', 'Merumuskan masalah, mengumpulkan data, menganalisis, dan melaporkan hasil.'],
    ['Apa beda penelitian kualitatif dan kuantitatif?', 'Kualitatif menelaah makna dan pengalaman, sedangkan kuantitatif memakai angka dan statistik.'],
    ['Apa itu artikel ilmiah populer?', 'Artikel yang menyampaikan temuan ilmiah dengan bahasa yang ringan.'],
    ['Bagaimana menulis artikel ilmiah populer tentang penelitian?', 'Mulailah dengan mengubah temuan menjadi cerita dengan contoh dan sumber. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-010-U05'] = 'Artikel ilmiah populer';
  TOPIK['M-010-U06'] = ['Buku', 'ग्रन्थ', '', [
    ['Apa itu buku?', 'Kumpulan lembar tertulis atau tercetak yang dijilid menjadi satu kesatuan.'],
    ['Bagaimana buku berkembang?', 'Dari gulungan dan naskah tulisan tangan hingga cetakan dan buku elektronik.'],
    ['Mengapa buku penting bagi belajar?', 'Buku menyimpan dan menyebarkan pengetahuan lintas generasi.'],
    ['Apa itu resensi?', 'Ulasan yang menilai kekuatan dan kelemahan sebuah buku atau karya.'],
    ['Bagaimana menulis resensi tentang buku?', 'Mulailah dengan merangkum isi, memberi penilaian beralasan, lalu menyimpulkan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-010-U06'] = 'Resensi';
  TOPIK['M-010-U07'] = ['Keterampilan', 'कौशल', '', [
    ['Apa itu keterampilan?', 'Kemampuan melakukan sesuatu dengan baik melalui latihan.'],
    ['Apa jenisnya?', 'Ada keterampilan teknis, sosial, dan kognitif seperti berpikir kritis.'],
    ['Bagaimana mengasahnya?', 'Dengan latihan teratur, umpan balik, dan kemauan belajar dari kesalahan.'],
    ['Apa itu panduan praktis?', 'Tulisan langkah demi langkah agar pembaca dapat melakukan sesuatu.'],
    ['Bagaimana menulis panduan praktis tentang keterampilan?', 'Mulailah dengan menyusun langkah berurutan dan memberi peringatan yang diperlukan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-010-U07'] = 'Panduan praktis';
  TOPIK['M-011-U01'] = ['Musik', 'संगीत', '', [
    ['Apa itu musik?', 'Seni mengatur bunyi dan keheningan dalam waktu, dengan unsur seperti nada, irama, dan harmoni.'],
    ['Apa fungsinya?', 'Hiburan, ungkapan perasaan, upacara, dan pengiring kegiatan sosial.'],
    ['Bagaimana musik tradisional Nusantara?', 'Beragam, dari gamelan hingga sasando, dan menjadi bagian identitas budaya daerah.'],
    ['Apa itu lirik tembang?', 'Teks nyanyian yang ditulis agar sesuai irama dan melodi.'],
    ['Bagaimana menulis lirik tembang tentang musik?', 'Mulailah dengan menentukan suasana, lalu memilih kata yang enak dinyanyikan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U01'] = 'Lirik tembang';
  TOPIK['M-011-U02'] = ['Tari', 'नृत्य', '', [
    ['Apa itu tari?', 'Seni gerak tubuh berirama, biasanya diiringi musik, untuk mengungkapkan makna atau cerita.'],
    ['Apa jenisnya?', 'Tari tradisional, kreasi, dan modern, serta tari upacara dan hiburan.'],
    ['Apa unsur utamanya?', 'Gerak, ruang, waktu, dan tenaga.'],
    ['Apa itu feature budaya?', 'Liputan mendalam tentang kesenian dan kebudayaan.'],
    ['Bagaimana menulis feature budaya tentang tari?', 'Mulailah dengan menemui pelakunya dan menuliskan prosesnya dengan detail. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U02'] = 'Feature budaya';
  TOPIK['M-011-U03'] = ['Seni rupa', 'चित्र', '', [
    ['Apa itu seni rupa?', 'Seni yang diwujudkan dalam bentuk visual seperti lukisan, patung, dan gambar.'],
    ['Apa unsurnya?', 'Garis, bentuk, warna, tekstur, dan ruang.'],
    ['Mengapa perlu kritik seni?', 'Kritik membantu orang menafsirkan dan menilai karya secara bernalar.'],
    ['Apa itu kritik seni?', 'Tulisan yang menafsirkan dan menilai karya seni.'],
    ['Bagaimana menulis kritik seni tentang seni rupa?', 'Mulailah dengan menjelaskan karya, menafsirkan, lalu menilai dengan alasan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U03'] = 'Kritik seni';
  TOPIK['M-011-U04'] = ['Seni pertunjukan', 'नाट्य', '', [
    ['Apa itu seni pertunjukan?', 'Seni yang disajikan langsung di depan penonton, seperti teater, tari, dan musik.'],
    ['Apa ciri khasnya?', 'Bersifat sesaat, karena setiap pertunjukan tidak persis sama.'],
    ['Apa unsur drama?', 'Naskah, pemeran, dan penonton, sering dengan tata panggung dan musik.'],
    ['Apa itu drama?', 'Karya yang ditulis untuk dipentaskan dengan dialog dan konflik antartokoh.'],
    ['Bagaimana menulis drama tentang seni pertunjukan?', 'Mulailah dengan menulis konflik lewat dialog yang singkat dan bernada. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U04'] = 'Drama';
  TOPIK['M-011-U05'] = ['Sastra', 'काव्य', '', [
    ['Apa itu sastra?', 'Karya tulis atau lisan yang mengutamakan keindahan bahasa dan penuangan pengalaman manusia.'],
    ['Apa jenisnya?', 'Puisi, prosa, dan drama.'],
    ['Mengapa dibaca?', 'Sastra memperluas wawasan dan kepekaan terhadap sesama.'],
    ['Apa itu puisi?', 'Karya sastra yang menyusun bahasa secara padat dengan irama dan citraan.'],
    ['Bagaimana menulis puisi tentang sastra?', 'Mulailah dengan memilih satu gagasan, lalu memadatkannya lewat diksi dan baris. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U05'] = 'Puisi';
  TOPIK['M-011-U06'] = ['Kerajinan', 'शिल्प', '', [
    ['Apa itu kerajinan?', 'Pembuatan benda berguna atau hias dengan keterampilan tangan, misalnya anyaman, batik, dan ukiran.'],
    ['Apa bahan yang dipakai?', 'Kayu, bambu, tanah liat, kain, dan logam.'],
    ['Mengapa dilestarikan?', 'Karena menyimpan pengetahuan, nilai, dan mata pencarian masyarakat.'],
    ['Apa itu feature budaya?', 'Liputan mendalam tentang kesenian dan kebudayaan.'],
    ['Bagaimana menulis feature budaya tentang kerajinan?', 'Mulailah dengan menemui pelakunya dan menuliskan prosesnya dengan detail. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U06'] = 'Feature budaya';
  TOPIK['M-011-U07'] = ['Warisan budaya', 'परम्परा', '', [
    ['Apa itu warisan budaya?', 'Hasil budaya dari masa lalu yang diwariskan dan dijaga, berwujud benda maupun tak benda.'],
    ['Apa contoh tak bendanya?', 'Tradisi lisan, seni pertunjukan, adat, dan pengetahuan tradisional.'],
    ['Mengapa dilindungi?', 'Agar tidak punah dan tetap menjadi identitas bersama.'],
    ['Apa itu cerita rakyat?', 'Kisah turun-temurun dalam suatu masyarakat yang diwariskan secara lisan.'],
    ['Bagaimana menulis cerita rakyat tentang warisan budaya?', 'Mulailah dengan mengumpulkan versi lisan, mencatat sumbernya, dan menuturkannya dengan jujur. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U07'] = 'Cerita rakyat';
  TOPIK['M-011-U08'] = ['Estetika', 'सौन्दर्य', '', [
    ['Apa itu estetika?', 'Cabang filsafat yang membahas keindahan dan penilaian atas seni.'],
    ['Apakah keindahan subjektif?', 'Ada yang menganggapnya bergantung penilai, ada yang mencari ukuran bersama.'],
    ['Mengapa estetika dibahas dalam kritik?', 'Memberi dasar menilai mengapa sebuah karya terasa indah atau bermakna.'],
    ['Apa itu kritik seni?', 'Tulisan yang menafsirkan dan menilai karya seni.'],
    ['Bagaimana menulis kritik seni tentang estetika?', 'Mulailah dengan menjelaskan karya, menafsirkan, lalu menilai dengan alasan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-011-U08'] = 'Kritik seni';
  TOPIK['M-012-U01'] = ['Dialek', 'देशभाषा', '', [
    ['Apa itu dialek?', 'Ragam bahasa yang berbeda menurut daerah atau kelompok penutur tetapi masih saling dapat dipahami.'],
    ['Apa beda bahasa dan dialek?', 'Batasnya sering kabur dan juga dipengaruhi faktor sosial dan politik.'],
    ['Mengapa dialek perlu dihargai?', 'Karena menyimpan kekayaan budaya dan identitas setempat.'],
    ['Apa itu esai bahasa?', 'Esai tentang bahasa, pemakaiannya, dan perubahannya.'],
    ['Bagaimana menulis esai bahasa tentang dialek?', 'Mulailah dengan mengambil contoh nyata pemakaian bahasa lalu telaah maknanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U01'] = 'Esai bahasa';
  TOPIK['M-012-U02'] = ['Wicara', 'वाक्', '', [
    ['Apa itu wicara?', 'Kemampuan menghasilkan bunyi bahasa melalui alat ucap untuk berkomunikasi.'],
    ['Apa alat ucapnya?', 'Paru-paru, pita suara, lidah, bibir, dan rongga mulut.'],
    ['Apa kaitannya dengan pidato?', 'Pidato adalah wicara yang disusun untuk disampaikan kepada khalayak.'],
    ['Apa itu pidato?', 'Tuturan di depan khalayak yang disusun untuk meyakinkan atau menggugah.'],
    ['Bagaimana menulis pidato tentang wicara?', 'Mulailah dengan membuka dengan menarik, menyusun gagasan, lalu menutup dengan ajakan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U02'] = 'Pidato';
  TOPIK['M-012-U03'] = ['Aksara', 'अक्षर', '', [
    ['Apa itu aksara?', 'Sistem lambang tertulis untuk menggambarkan bahasa, seperti abjad, suku kata, atau lambang kata.'],
    ['Bagaimana aksara berkembang?', 'Dari gambar dan lambang sederhana menjadi sistem yang teratur.'],
    ['Apa aksara di Nusantara?', 'Di antaranya aksara Jawa, Bali, Batak, dan lontara yang berakar dari aksara India.'],
    ['Apa itu artikel sejarah?', 'Tulisan tentang peristiwa masa lalu berdasarkan sumber.'],
    ['Bagaimana menulis artikel sejarah tentang aksara?', 'Mulailah dengan memeriksa sumber, menyusun urutan, dan membedakan fakta dari tafsir. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U03'] = 'Artikel sejarah';
  TOPIK['M-012-U04'] = ['Kosakata', 'शब्द', '', [
    ['Apa itu kosakata?', 'Himpunan kata yang dimiliki dan dipakai suatu bahasa atau penutur.'],
    ['Bagaimana kosakata bertambah?', 'Lewat pembentukan kata baru dan serapan dari bahasa lain.'],
    ['Mengapa kosakata penting?', 'Semakin kaya kosakata, semakin tepat orang mengungkapkan gagasan.'],
    ['Apa itu esai bahasa?', 'Esai tentang bahasa, pemakaiannya, dan perubahannya.'],
    ['Bagaimana menulis esai bahasa tentang kosakata?', 'Mulailah dengan mengambil contoh nyata pemakaian bahasa lalu telaah maknanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U04'] = 'Esai bahasa';
  TOPIK['M-012-U05'] = ['Tata bahasa', 'व्याकरण', '', [
    ['Apa itu tata bahasa?', 'Aturan tentang cara menyusun bunyi, kata, dan kalimat dalam suatu bahasa.'],
    ['Apa cabangnya?', 'Fonologi, morfologi, dan sintaksis.'],
    ['Bagaimana tata bahasa dipelajari?', 'Lewat contoh pemakaian dan latihan, bukan sekadar hafalan aturan.'],
    ['Apa itu panduan?', 'Tulisan berisi petunjuk atau aturan untuk dipakai pembaca.'],
    ['Bagaimana menulis panduan tentang tata bahasa?', 'Mulailah dengan memberi contoh benar dan salah dengan bahasa lugas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U05'] = 'Panduan';
  TOPIK['M-012-U06'] = ['Komunikasi', 'संवाद', '', [
    ['Apa itu komunikasi?', 'Proses menyampaikan pesan dari satu pihak ke pihak lain.'],
    ['Apa unsurnya?', 'Pengirim, pesan, saluran, penerima, dan umpan balik.'],
    ['Mengapa komunikasi lisan unik?', 'Karena disertai nada, mimik, dan gerak yang menambah makna.'],
    ['Apa itu dialog?', 'Percakapan antartokoh yang menggerakkan cerita atau gagasan.'],
    ['Bagaimana menulis dialog tentang komunikasi?', 'Mulailah dengan membuat tiap tokoh punya suara dan tujuan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U06'] = 'Dialog';
  TOPIK['M-012-U07'] = ['Surat', 'पत्र', '', [
    ['Apa itu surat?', 'Tulisan yang ditujukan kepada seseorang atau lembaga untuk menyampaikan maksud tertentu.'],
    ['Apa jenisnya?', 'Surat pribadi, dinas, dan niaga dengan bentuk yang berbeda.'],
    ['Mengapa surat bisa menjadi karya sastra?', 'Surat yang berisi perasaan dan pemikiran dapat dibaca sebagai karya dan sumber sejarah.'],
    ['Apa itu surat (epistolari)?', 'Karya yang berbentuk surat atau rangkaian surat.'],
    ['Bagaimana menulis surat (epistolari) tentang surat?', 'Mulailah dengan menulis kepada satu penerima yang jelas dengan suara pribadi. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U07'] = 'Surat (epistolari)';
  TOPIK['M-012-U08'] = ['Semantik', 'अर्थ', '', [
    ['Apa itu semantik?', 'Cabang linguistik yang mempelajari makna kata, frasa, dan kalimat.'],
    ['Apa itu polisemi?', 'Satu kata yang memiliki beberapa makna yang berkaitan.'],
    ['Mengapa penafsiran bisa berbeda?', 'Karena makna dipengaruhi konteks, budaya, dan pengalaman pembaca.'],
    ['Apa itu esai bahasa?', 'Esai tentang bahasa, pemakaiannya, dan perubahannya.'],
    ['Bagaimana menulis esai bahasa tentang semantik?', 'Mulailah dengan mengambil contoh nyata pemakaian bahasa lalu telaah maknanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-012-U08'] = 'Esai bahasa';
  TOPIK['M-013-U01'] = ['Detik', 'क्षण', '', [
    ['Apa itu detik?', 'Satuan pokok waktu dalam Sistem Satuan Internasional (SI), dengan lambang s.'],
    ['Apa hubungannya dengan satuan lain?', 'Enam puluh detik menjadi satu menit, 3.600 detik menjadi satu jam, dan 86.400 detik menjadi satu hari.'],
    ['Mengapa perlu satuan baku?', 'Agar pengukuran waktu sama di semua tempat. Kini detik ditetapkan berdasarkan getaran atom sesium.'],
    ['Apa itu artikel pengetahuan?', 'Tulisan informatif yang menjelaskan suatu pengetahuan dasar.'],
    ['Bagaimana menulis artikel pengetahuan tentang satuan waktu?', 'Mulailah dengan menjelaskan dari yang paling dasar disertai contoh. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U01'] = 'Artikel pengetahuan';
  TOPIK['M-013-U02'] = ['Hari', 'दिन', '', [
    ['Apa itu hari?', 'Satuan waktu yang sesuai dengan satu putaran Bumi pada porosnya, kira-kira 24 jam.'],
    ['Apa saja bagian hari?', 'Pagi, siang, sore, dan malam, dengan sebutan yang berbeda tiap budaya.'],
    ['Mengapa waktu hari sering dipuisikan?', 'Fajar dan senja menghadirkan suasana yang mudah menjadi bahan perenungan.'],
    ['Apa itu puisi alam?', 'Puisi yang menjadikan alam sebagai pusat penggambaran dan perenungan, bukan sekadar pemandangan.'],
    ['Bagaimana menulis puisi alam tentang hari?', 'Mulailah dengan mengamati satu kesan paling kuat, lalu ungkapkan lewat citraan, diksi, dan perbandingan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U02'] = 'Puisi alam';
  TOPIK['M-013-U03'] = ['Pekan', 'सप्ताह', '', [
    ['Apa itu pekan?', 'Satuan waktu berisi tujuh hari yang berulang.'],
    ['Dari mana asalnya?', 'Berasal dari tradisi kuno dan dipakai luas oleh banyak budaya.'],
    ['Apakah semua budaya memakai tujuh hari?', 'Tidak. Ada kalender dengan pekan yang berbeda panjangnya.'],
    ['Apa itu artikel pengetahuan?', 'Tulisan informatif yang menjelaskan suatu pengetahuan dasar.'],
    ['Bagaimana menulis artikel pengetahuan tentang pekan?', 'Mulailah dengan menjelaskan dari yang paling dasar disertai contoh. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U03'] = 'Artikel pengetahuan';
  TOPIK['M-013-U04'] = ['Kalender', 'पञ्चाङ्ग', '', [
    ['Apa itu kalender?', 'Sistem pengaturan hari, pekan, bulan, dan tahun untuk keperluan sosial atau keagamaan.'],
    ['Apa jenisnya?', 'Surya (berdasarkan Matahari), bulan, dan gabungan keduanya.'],
    ['Mengapa kalender berubah?', 'Ia buatan manusia yang disesuaikan dengan peredaran alam dan kebutuhan masyarakat.'],
    ['Apa itu artikel pengetahuan?', 'Tulisan informatif yang menjelaskan suatu pengetahuan dasar.'],
    ['Bagaimana menulis artikel pengetahuan tentang kalender?', 'Mulailah dengan menjelaskan dari yang paling dasar disertai contoh. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U04'] = 'Artikel pengetahuan';
  TOPIK['M-013-U05'] = ['Musim', 'ऋतु', '', [
    ['Apa itu musim?', 'Pembagian tahun berdasarkan perubahan cuaca dan panjang siang yang berulang.'],
    ['Apa penyebabnya?', 'Kemiringan sumbu Bumi dan peredarannya mengelilingi Matahari.'],
    ['Bagaimana di wilayah tropis?', 'Umumnya ada musim hujan dan kemarau, bukan empat musim.'],
    ['Apa itu puisi alam?', 'Puisi yang menjadikan alam sebagai pusat penggambaran dan perenungan, bukan sekadar pemandangan.'],
    ['Bagaimana menulis puisi alam tentang musim?', 'Mulailah dengan mengamati satu kesan paling kuat, lalu ungkapkan lewat citraan, diksi, dan perbandingan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U05'] = 'Puisi alam';
  TOPIK['M-013-U06'] = ['Zaman', 'युग', '', [
    ['Apa itu zaman?', 'Rentang waktu panjang dengan ciri khas tertentu dalam sejarah atau geologi.'],
    ['Bagaimana zaman dibagi?', 'Berdasarkan peristiwa, teknologi, atau budaya, misalnya prasejarah dan modern.'],
    ['Mengapa fiksi sejarah memakainya?', 'Latar zaman memberi suasana dan pertanyaan tentang perubahan manusia.'],
    ['Apa itu fiksi sejarah?', 'Fiksi yang berlatar masa lalu dan memadukan fakta dengan rekaan.'],
    ['Bagaimana menulis fiksi sejarah tentang zaman?', 'Mulailah dengan menelusuri latar zaman dengan cermat sebelum menghadirkan tokoh rekaan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U06'] = 'Fiksi sejarah';
  TOPIK['M-013-U07'] = ['Jam', 'अवधि', '', [
    ['Apa itu durasi?', 'Lama berlangsungnya suatu peristiwa atau keadaan.'],
    ['Apa beda jam dan pukul?', 'Jam menyatakan lamanya, misalnya belajar selama dua jam. Pukul menyatakan saat, misalnya berangkat pukul 06.00.'],
    ['Apakah waktu terasa sama?', 'Persepsi manusia tentang lamanya waktu dapat berbeda dari ukuran jam.'],
    ['Apa itu puisi reflektif?', 'Puisi yang mengajak merenungkan waktu dan kehidupan.'],
    ['Bagaimana menulis puisi reflektif tentang durasi?', 'Mulailah dengan memilih satu perenungan lalu ungkapkan dengan sederhana. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U07'] = 'Puisi reflektif';
  TOPIK['M-013-U08'] = ['Kronologi', 'क्रम', '', [
    ['Apa itu kronologi?', 'Urutan peristiwa menurut waktu terjadinya.'],
    ['Mengapa penting?', 'Membantu memahami sebab dan akibat serta menyusun sejarah.'],
    ['Apa bedanya dengan kronik?', 'Kronik adalah catatan peristiwa berurutan waktu, sering dari seorang pencatat.'],
    ['Apa itu kronik?', 'Catatan peristiwa menurut urutan waktu.'],
    ['Bagaimana menulis kronik tentang kronologi?', 'Mulailah dengan mencatat tanggal dan peristiwa secara runtut. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-013-U08'] = 'Kronik';
  TOPIK['M-014-U01'] = ['Bentang alam', 'पर्वत', '', [
    ['Apa itu bentang alam?', 'Bentuk permukaan Bumi seperti gunung, lembah, dataran, dan pantai.'],
    ['Bagaimana terbentuk?', 'Oleh proses tektonik, vulkanik, erosi, dan pengendapan.'],
    ['Mengapa penting bagi manusia?', 'Bentang alam memengaruhi pemukiman, pertanian, dan jalur perjalanan.'],
    ['Apa itu catatan perjalanan?', 'Tulisan tentang pengalaman menempuh dan menemukan tempat.'],
    ['Bagaimana menulis catatan perjalanan tentang bentang alam?', 'Mulailah dengan mencatat detail indra dan perjumpaan dengan orang setempat. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U01'] = 'Catatan perjalanan';
  TOPIK['M-014-U02'] = ['Perairan', 'सागर', '', [
    ['Apa itu perairan?', 'Bagian Bumi yang berupa air, seperti lautan, sungai, danau, dan selat.'],
    ['Seberapa luas lautan?', 'Sebagian besar permukaan Bumi tertutup air laut.'],
    ['Mengapa pelayaran penting?', 'Perairan menghubungkan pulau dan bangsa lewat perdagangan dan perjalanan.'],
    ['Apa itu kisah pelayaran?', 'Cerita tentang perjalanan menyeberangi laut atau sungai.'],
    ['Bagaimana menulis kisah pelayaran tentang perairan?', 'Mulailah dengan menggambarkan laut, cuaca, dan perasaan awak. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U02'] = 'Kisah pelayaran';
  TOPIK['M-014-U03'] = ['Wilayah', 'प्रदेश', '', [
    ['Apa itu wilayah?', 'Bagian permukaan Bumi yang memiliki ciri atau batas tertentu.'],
    ['Apa jenisnya?', 'Wilayah alami, wilayah administratif, dan wilayah budaya.'],
    ['Bagaimana ditentukan?', 'Berdasarkan ciri fisik, kegiatan manusia, atau batas politik.'],
    ['Apa itu catatan perjalanan?', 'Tulisan tentang pengalaman menempuh dan menemukan tempat.'],
    ['Bagaimana menulis catatan perjalanan tentang wilayah?', 'Mulailah dengan mencatat detail indra dan perjumpaan dengan orang setempat. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U03'] = 'Catatan perjalanan';
  TOPIK['M-014-U04'] = ['Negara', 'राष्ट्र', '', [
    ['Apa itu negara?', 'Organisasi kekuasaan atas wilayah dan rakyat tertentu dengan pemerintahan yang berdaulat.'],
    ['Apa unsurnya?', 'Wilayah, penduduk, pemerintah, dan kedaulatan.'],
    ['Apa pembagian teritorialnya?', 'Banyak negara dibagi menjadi provinsi, kabupaten, atau daerah lain.'],
    ['Apa itu artikel sejarah?', 'Tulisan tentang peristiwa masa lalu berdasarkan sumber.'],
    ['Bagaimana menulis artikel sejarah tentang negara?', 'Mulailah dengan memeriksa sumber, menyusun urutan, dan membedakan fakta dari tafsir. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U04'] = 'Artikel sejarah';
  TOPIK['M-014-U05'] = ['Kota', 'नगर', '', [
    ['Apa itu kota?', 'Permukiman besar dan padat dengan kegiatan ekonomi, pemerintahan, dan jasa.'],
    ['Bagaimana kota tumbuh?', 'Dari pusat perdagangan atau pemerintahan yang menarik penduduk.'],
    ['Apa tantangannya?', 'Kepadatan, lalu lintas, polusi, dan penyediaan permukiman.'],
    ['Apa itu catatan perjalanan?', 'Tulisan tentang pengalaman menempuh dan menemukan tempat.'],
    ['Bagaimana menulis catatan perjalanan tentang kota?', 'Mulailah dengan mencatat detail indra dan perjumpaan dengan orang setempat. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U05'] = 'Catatan perjalanan';
  TOPIK['M-014-U06'] = ['Arsitektur', 'वास्तु', '', [
    ['Apa itu arsitektur?', 'Seni dan ilmu merancang bangunan dan ruang.'],
    ['Apa unsurnya?', 'Fungsi, kekuatan, dan keindahan.'],
    ['Bagaimana mencerminkan budaya?', 'Gaya bangunan menggambarkan iklim, bahan, dan nilai suatu masyarakat.'],
    ['Apa itu esai arsitektur?', 'Esai tentang bangunan, ruang, dan maknanya.'],
    ['Bagaimana menulis esai arsitektur tentang arsitektur?', 'Mulailah dengan mengamati bangunan dari dekat lalu kaitkan dengan penghuninya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U06'] = 'Esai arsitektur';
  TOPIK['M-014-U07'] = ['Arah mata angin', 'दिक्', '', [
    ['Apa itu arah mata angin?', 'Penunjuk arah utara, timur, selatan, dan barat, dengan arah antara.'],
    ['Bagaimana menentukannya?', 'Dengan kompas, posisi Matahari, atau bintang.'],
    ['Mengapa penting dalam perjalanan?', 'Arah membantu orang menemukan jalan dan menentukan posisi.'],
    ['Apa itu petualangan?', 'Cerita yang penuh perjalanan dan tantangan.'],
    ['Bagaimana menulis petualangan tentang arah mata angin?', 'Mulailah dengan memberi tokoh tujuan, rintangan, dan keputusan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U07'] = 'Petualangan';
  TOPIK['M-014-U08'] = ['Jarak', 'अन्तर', '', [
    ['Apa itu jarak?', 'Ukuran panjang antara dua titik.'],
    ['Bagaimana diukur?', 'Dengan satuan seperti meter dan kilometer, atau dalam waktu tempuh.'],
    ['Mengapa kini terasa berubah?', 'Kendaraan dan jaringan komunikasi membuat tempat yang jauh terasa dekat.'],
    ['Apa itu catatan perjalanan?', 'Tulisan tentang pengalaman menempuh dan menemukan tempat.'],
    ['Bagaimana menulis catatan perjalanan tentang jarak?', 'Mulailah dengan mencatat detail indra dan perjumpaan dengan orang setempat. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-014-U08'] = 'Catatan perjalanan';
  TOPIK['M-015-U01'] = ['Perabotan', 'आसन', '', [
    ['Apa itu perabot?', 'Perabot atau mebel adalah perlengkapan rumah seperti kursi, meja, dan lemari, yang dipakai untuk duduk, berbaring, atau menyimpan barang.'],
    ['Dari mana kata "mebel"?', 'Dari bahasa Belanda meubel, seakar dengan kata Inggris movable yang berarti bisa dipindahkan.'],
    ['Di mana pusat mebel ukir Indonesia?', 'Jepara dikenal sebagai pusat mebel ukir dengan ragam hias yang khas.'],
    ['Apa itu esai deskriptif?', 'Esai yang melukiskan benda atau keadaan secara rinci.'],
    ['Bagaimana menulis esai deskriptif tentang perabot?', 'Mulailah dengan memilih detail yang paling khas dan menyusunnya teratur. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U01'] = 'Esai deskriptif';
  TOPIK['M-015-U02'] = ['Perkakas', 'उपकरण', '', [
    ['Apa itu perkakas?', 'Alat yang dipakai untuk mengerjakan pekerjaan, misalnya palu, gergaji, dan obeng.'],
    ['Bagaimana asalnya?', 'Dari alat batu sederhana hingga mesin modern.'],
    ['Bagaimana memakainya dengan aman?', 'Pakailah sesuai fungsi dan perlengkapan pengaman.'],
    ['Apa itu panduan praktis?', 'Tulisan langkah demi langkah agar pembaca dapat melakukan sesuatu.'],
    ['Bagaimana menulis panduan praktis tentang perkakas?', 'Mulailah dengan menyusun langkah berurutan dan memberi peringatan yang diperlukan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U02'] = 'Panduan praktis';
  TOPIK['M-015-U03'] = ['Pakaian', 'वस्त्र', '', [
    ['Apa fungsi pakaian?', 'Melindungi tubuh dan menjadi penanda budaya, status, dan selera.'],
    ['Apa bahannya?', 'Kapas, sutra, wol, dan serat sintetis.'],
    ['Bagaimana dengan pakaian tradisional?', 'Ia mencerminkan identitas daerah, seperti batik dan tenun.'],
    ['Apa itu feature mode?', 'Tulisan tentang pakaian dan gaya serta budaya di baliknya.'],
    ['Bagaimana menulis feature mode tentang pakaian?', 'Mulailah dengan mengaitkan gaya dengan sejarah dan penggunanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U03'] = 'Feature mode';
  TOPIK['M-015-U04'] = ['Perhiasan', 'आभूषण', '', [
    ['Apa itu perhiasan?', 'Benda hias yang dikenakan, seperti cincin, kalung, dan gelang.'],
    ['Bahan apa yang dipakai?', 'Logam mulia, permata, mutiara, dan bahan lain.'],
    ['Mengapa bermakna?', 'Perhiasan dapat menandai status, doa, atau kenangan.'],
    ['Apa itu legenda pusaka?', 'Cerita tentang benda bertuah atau warisan yang dihormati.'],
    ['Bagaimana menulis legenda pusaka tentang perhiasan?', 'Mulailah dengan mengisahkan asal pusaka dan kekuatan yang dipercaya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U04'] = 'Legenda pusaka';
  TOPIK['M-015-U05'] = ['Bahan', 'द्रव्य', '', [
    ['Apa itu bahan?', 'Zat atau benda yang dipakai untuk membuat sesuatu.'],
    ['Apa jenis bahan?', 'Logam, kayu, batu, kaca, plastik, dan tekstil.'],
    ['Bagaimana memilihnya?', 'Bergantung pada kekuatan, harga, dan ramah lingkungan.'],
    ['Apa itu panduan praktis?', 'Tulisan langkah demi langkah agar pembaca dapat melakukan sesuatu.'],
    ['Bagaimana menulis panduan praktis tentang bahan?', 'Mulailah dengan menyusun langkah berurutan dan memberi peringatan yang diperlukan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U05'] = 'Panduan praktis';
  TOPIK['M-015-U06'] = ['Wadah', 'पात्र', '', [
    ['Apa itu wadah?', 'Benda untuk menampung atau menyimpan sesuatu, seperti kendi, kotak, dan keranjang.'],
    ['Apa bahannya?', 'Tanah liat, kayu, anyaman, logam, atau plastik.'],
    ['Mengapa wadah bernilai budaya?', 'Bentuk dan hiasannya mencerminkan kebiasaan masyarakat.'],
    ['Apa itu esai deskriptif?', 'Esai yang melukiskan benda atau keadaan secara rinci.'],
    ['Bagaimana menulis esai deskriptif tentang wadah?', 'Mulailah dengan memilih detail yang paling khas dan menyusunnya teratur. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U06'] = 'Esai deskriptif';
  TOPIK['M-015-U07'] = ['Kendaraan', 'रथ', '', [
    ['Apa itu kendaraan?', 'Alat untuk mengangkut orang atau barang, di darat, air, atau udara.'],
    ['Bagaimana berkembang?', 'Dari gerobak dan perahu ke mobil, kereta, dan pesawat.'],
    ['Apa dampaknya?', 'Mempercepat perjalanan dan perdagangan, tetapi juga menimbulkan polusi.'],
    ['Apa itu catatan perjalanan?', 'Tulisan tentang pengalaman menempuh dan menemukan tempat.'],
    ['Bagaimana menulis catatan perjalanan tentang kendaraan?', 'Mulailah dengan mencatat detail indra dan perjumpaan dengan orang setempat. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U07'] = 'Catatan perjalanan';
  TOPIK['M-015-U08'] = ['Senjata', 'शस्त्र', '', [
    ['Apa itu senjata?', 'Alat untuk menyerang atau mempertahankan diri.'],
    ['Bagaimana berkembang?', 'Dari senjata batu dan logam hingga senjata api modern.'],
    ['Mengapa muncul dalam legenda?', 'Senjata pusaka sering dianggap bertuah dalam kisah-kisah lama.'],
    ['Apa itu legenda pusaka?', 'Cerita tentang benda bertuah atau warisan yang dihormati.'],
    ['Bagaimana menulis legenda pusaka tentang senjata?', 'Mulailah dengan mengisahkan asal pusaka dan kekuatan yang dipercaya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U08'] = 'Legenda pusaka';
  TOPIK['M-015-U09'] = ['Barang', 'वस्तु', '', [
    ['Apa itu barang?', 'Benda yang dimiliki atau dapat diperjualbelikan.'],
    ['Apa jenisnya?', 'Barang konsumsi, modal, dan jasa dibedakan dalam ekonomi.'],
    ['Mengapa barang punya nilai?', 'Karena berguna, langka, atau bermakna bagi pemiliknya.'],
    ['Apa itu esai deskriptif?', 'Esai yang melukiskan benda atau keadaan secara rinci.'],
    ['Bagaimana menulis esai deskriptif tentang barang?', 'Mulailah dengan memilih detail yang paling khas dan menyusunnya teratur. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-015-U09'] = 'Esai deskriptif';
  TOPIK['M-016-U01'] = ['Latihan fisik', 'व्यायाम', '', [
    ['Apa itu latihan fisik?', 'Aktivitas yang dilakukan untuk meningkatkan atau memelihara kebugaran tubuh, seperti berjalan, berlari, dan berenang.'],
    ['Apa manfaatnya?', 'Menjaga kebugaran, jantung, dan suasana hati.'],
    ['Berapa banyak yang dianjurkan?', 'Lembaga kesehatan menganjurkan kegiatan rutin menurut usia. Konsultasikan kepada tenaga kesehatan bila ragu.'],
    ['Apa itu petualangan?', 'Cerita yang penuh perjalanan dan tantangan.'],
    ['Bagaimana menulis petualangan tentang latihan fisik?', 'Mulailah dengan memberi tokoh tujuan, rintangan, dan keputusan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U01'] = 'Petualangan';
  TOPIK['M-016-U02'] = ['Pekerjaan', 'कार्य', '', [
    ['Apa itu pekerjaan?', 'Kegiatan yang dilakukan untuk menghasilkan barang atau jasa, biasanya dengan imbalan.'],
    ['Apa jenisnya?', 'Dari pekerjaan fisik hingga intelektual, formal maupun informal.'],
    ['Mengapa pekerjaan bermakna?', 'Selain penghasilan, ia memberi tujuan dan peran sosial.'],
    ['Apa itu feature profesi?', 'Tulisan mendalam tentang pekerjaan dan pelakunya.'],
    ['Bagaimana menulis feature profesi tentang pekerjaan?', 'Mulailah dengan mengikuti satu hari pekerja dan menulis prosesnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U02'] = 'Feature profesi';
  TOPIK['M-016-U03'] = ['Tata gerha', 'गृह', '', [
    ['Apa itu pekerjaan rumah tangga?', 'Kegiatan merawat rumah, seperti memasak, membersihkan, dan mengurus keluarga.'],
    ['Mengapa sering tak terlihat?', 'Karena tidak dibayar, padahal nilainya besar.'],
    ['Bagaimana pembagiannya?', 'Berbeda tiap keluarga dan zaman.'],
    ['Apa itu cerita keseharian?', 'Cerita tentang kejadian biasa yang dibuat bermakna.'],
    ['Bagaimana menulis cerita keseharian tentang pekerjaan rumah tangga?', 'Mulailah dengan memilih kejadian sederhana dan membuatnya hidup lewat detail. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U03'] = 'Cerita keseharian';
  TOPIK['M-016-U04'] = ['Perjalanan', 'यात्रा', '', [
    ['Apa itu perjalanan?', 'Perpindahan dari satu tempat ke tempat lain.'],
    ['Apa tujuannya?', 'Bekerja, belajar, berwisata, atau beribadah.'],
    ['Mengapa perjalanan menjadi kisah petualangan?', 'Karena mempertemukan orang dengan hal baru.'],
    ['Apa itu petualangan?', 'Cerita yang penuh perjalanan dan tantangan.'],
    ['Bagaimana menulis petualangan tentang perjalanan?', 'Mulailah dengan memberi tokoh tujuan, rintangan, dan keputusan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U04'] = 'Petualangan';
  TOPIK['M-016-U05'] = ['Interaksi sosial', 'व्यवहार', '', [
    ['Apa itu interaksi sosial?', 'Hubungan timbal balik antarindividu atau kelompok.'],
    ['Apa bentuknya?', 'Kerja sama, persaingan, dan pertentangan.'],
    ['Apa syaratnya?', 'Kontak sosial dan komunikasi.'],
    ['Apa itu dialog?', 'Percakapan antartokoh yang menggerakkan cerita atau gagasan.'],
    ['Bagaimana menulis dialog tentang interaksi sosial?', 'Mulailah dengan membuat tiap tokoh punya suara dan tujuan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U05'] = 'Dialog';
  TOPIK['M-016-U06'] = ['Produksi', 'निर्माण', '', [
    ['Apa itu produksi?', 'Kegiatan membuat barang atau jasa dari bahan dan tenaga.'],
    ['Apa faktornya?', 'Tenaga kerja, modal, sumber daya alam, dan keahlian.'],
    ['Bagaimana teknologi mengubahnya?', 'Mesin dan otomasi mempercepat dan menambah hasil.'],
    ['Apa itu feature profesi?', 'Tulisan mendalam tentang pekerjaan dan pelakunya.'],
    ['Bagaimana menulis feature profesi tentang produksi?', 'Mulailah dengan mengikuti satu hari pekerja dan menulis prosesnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U06'] = 'Feature profesi';
  TOPIK['M-016-U07'] = ['Perubahan', 'परिवर्तन', '', [
    ['Apa itu perubahan?', 'Beralihnya keadaan dari satu bentuk ke bentuk lain.'],
    ['Apa jenisnya?', 'Perubahan fisik, kimia, sosial, dan budaya.'],
    ['Mengapa transformasi menarik bagi cerita?', 'Karena menggambarkan tokoh atau dunia yang berubah.'],
    ['Apa itu fiksi transformasi?', 'Fiksi tentang perubahan wujud atau keadaan tokoh.'],
    ['Bagaimana menulis fiksi transformasi tentang perubahan?', 'Mulailah dengan menunjukkan sebelum dan sesudah perubahan serta akibatnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U07'] = 'Fiksi transformasi';
  TOPIK['M-016-U08'] = ['Rekreasi', 'विश्राम', '', [
    ['Apa itu rekreasi?', 'Kegiatan santai untuk menyegarkan tubuh dan pikiran.'],
    ['Mengapa istirahat penting?', 'Tubuh dan otak memerlukan pemulihan.'],
    ['Apa bentuknya?', 'Wisata, olahraga ringan, seni, atau berkumpul dengan keluarga.'],
    ['Apa itu cerita keseharian?', 'Cerita tentang kejadian biasa yang dibuat bermakna.'],
    ['Bagaimana menulis cerita keseharian tentang rekreasi?', 'Mulailah dengan memilih kejadian sederhana dan membuatnya hidup lewat detail. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U08'] = 'Cerita keseharian';
  TOPIK['M-016-U09'] = ['Pemeliharaan', 'पालन', '', [
    ['Apa itu pemeliharaan?', 'Kegiatan menjaga agar sesuatu tetap baik dan berfungsi.'],
    ['Apa jenisnya?', 'Rutin untuk mencegah rusak, dan perbaikan setelah rusak.'],
    ['Mengapa penting?', 'Pemeliharaan memperpanjang umur dan menghemat biaya.'],
    ['Apa itu panduan praktis?', 'Tulisan langkah demi langkah agar pembaca dapat melakukan sesuatu.'],
    ['Bagaimana menulis panduan praktis tentang pemeliharaan?', 'Mulailah dengan menyusun langkah berurutan dan memberi peringatan yang diperlukan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-016-U09'] = 'Panduan praktis';
  TOPIK['M-017-U01'] = ['Bilangan asli', 'एक', '', [
    ['Apa itu bilangan asli?', 'Bilangan untuk menghitung benda, yaitu 1, 2, 3, dan seterusnya.'],
    ['Bagaimana asalnya?', 'Berawal dari kebutuhan menghitung hasil panen dan perdagangan.'],
    ['Apa kaitannya dengan India?', 'Sistem Hindu-Arab yang kita pakai berkembang dari India dan menyebar lewat dunia Arab.'],
    ['Apa itu sejarah matematika?', 'Tulisan tentang perkembangan angka dan konsep hitung.'],
    ['Bagaimana menulis sejarah matematika tentang bilangan asli?', 'Mulailah dengan menelusuri tokoh dan peradaban yang berperan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U01'] = 'Sejarah matematika';
  TOPIK['M-017-U02'] = ['Bilangan ordinal', 'प्रथम', '', [
    ['Apa itu bilangan ordinal?', 'Bilangan yang menyatakan urutan, seperti pertama, kedua, ketiga.'],
    ['Apa bedanya dengan kardinal?', 'Kardinal menyatakan jumlah, ordinal menyatakan urutan.'],
    ['Bagaimana dipakai?', 'Untuk peringkat, tanggal, dan urutan kejadian.'],
    ['Apa itu cerita anak?', 'Cerita yang disusun agar menarik dan sesuai usia anak.'],
    ['Bagaimana menulis cerita anak tentang bilangan ordinal?', 'Mulailah dengan memakai kalimat sederhana, tokoh dekat anak, dan pesan lembut. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U02'] = 'Cerita anak';
  TOPIK['M-017-U03'] = ['Pecahan', 'अंश', '', [
    ['Apa itu pecahan?', 'Bilangan yang menyatakan bagian dari keseluruhan, ditulis a/b.'],
    ['Apa itu pembilang dan penyebut?', 'Pembilang menunjukkan bagian yang diambil, penyebut menunjukkan jumlah bagian utuh.'],
    ['Bagaimana dipakai sehari-hari?', 'Dalam resep, ukuran, dan diskon.'],
    ['Apa itu panduan belajar?', 'Tulisan yang menuntun pembaca mempelajari suatu konsep.'],
    ['Bagaimana menulis panduan belajar tentang pecahan?', 'Mulailah dengan menyusun dari mudah ke sulit disertai contoh. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U03'] = 'Panduan belajar';
  TOPIK['M-017-U04'] = ['Kelipatan (matematika)', 'गुणन', '', [
    ['Apa itu kelipatan?', 'Hasil kali suatu bilangan dengan bilangan bulat.'],
    ['Apa itu KPK?', 'Kelipatan persekutuan terkecil, yaitu bilangan bulat positif terkecil yang habis dibagi kedua bilangan.'],
    ['Mengapa berguna?', 'Untuk menyamakan penyebut, menjadwalkan, dan memecahkan teka-teki hitungan.'],
    ['Apa itu teka-teki naratif?', 'Cerita yang berisi teka-teki untuk dipecahkan pembaca.'],
    ['Bagaimana menulis teka-teki naratif tentang kelipatan?', 'Mulailah dengan menyisipkan petunjuk dan menyembunyikan jawabannya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U04'] = 'Teka-teki naratif';
  TOPIK['M-017-U05'] = ['Kuantitas', 'सङ्ख्या', '', [
    ['Apa itu kuantitas?', 'Sifat yang dapat diukur atau dihitung, seperti jumlah atau besar.'],
    ['Apa jenisnya?', 'Kuantitas diskret (dihitung) dan kontinu (diukur).'],
    ['Mengapa penting?', 'Dasar sains, perdagangan, dan kehidupan sehari-hari.'],
    ['Apa itu cerita anak?', 'Cerita yang disusun agar menarik dan sesuai usia anak.'],
    ['Bagaimana menulis cerita anak tentang kuantitas?', 'Mulailah dengan memakai kalimat sederhana, tokoh dekat anak, dan pesan lembut. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U05'] = 'Cerita anak';
  TOPIK['M-017-U06'] = ['Pengukuran', 'मान', '', [
    ['Apa itu pengukuran?', 'Membandingkan suatu besaran dengan satuan baku.'],
    ['Apa itu sistem SI?', 'Sistem satuan internasional, seperti meter, kilogram, dan detik.'],
    ['Mengapa perlu satuan baku?', 'Agar hasil ukur sama di semua tempat.'],
    ['Apa itu sejarah matematika?', 'Tulisan tentang perkembangan angka dan konsep hitung.'],
    ['Bagaimana menulis sejarah matematika tentang pengukuran?', 'Mulailah dengan menelusuri tokoh dan peradaban yang berperan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U06'] = 'Sejarah matematika';
  TOPIK['M-017-U07'] = ['Aritmetika', 'गणित', '', [
    ['Apa itu aritmetika?', 'Cabang matematika tentang bilangan dan operasi dasarnya: tambah, kurang, kali, bagi.'],
    ['Apa urutan operasinya?', 'Ada aturan prioritas, misalnya kali dan bagi sebelum tambah dan kurang.'],
    ['Bagaimana belajarnya?', 'Dari benda nyata ke simbol, bertahap.'],
    ['Apa itu panduan belajar?', 'Tulisan yang menuntun pembaca mempelajari suatu konsep.'],
    ['Bagaimana menulis panduan belajar tentang aritmetika?', 'Mulailah dengan menyusun dari mudah ke sulit disertai contoh. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U07'] = 'Panduan belajar';
  TOPIK['M-017-U08'] = ['Rasio', 'अनुपात', '', [
    ['Apa itu rasio?', 'Perbandingan dua besaran, ditulis a:b atau a/b.'],
    ['Apa itu perbandingan senilai?', 'Bila satu besaran naik, besaran lain naik dengan rasio tetap.'],
    ['Apa contohnya?', 'Skala peta, resep, dan kecepatan.'],
    ['Apa itu teka-teki naratif?', 'Cerita yang berisi teka-teki untuk dipecahkan pembaca.'],
    ['Bagaimana menulis teka-teki naratif tentang rasio?', 'Mulailah dengan menyisipkan petunjuk dan menyembunyikan jawabannya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-017-U08'] = 'Teka-teki naratif';
  TOPIK['M-018-U01'] = ['Warna', 'वर्ण', '', [
    ['Apa itu warna?', 'Kesan yang ditimbulkan cahaya yang dipantulkan benda pada mata.'],
    ['Bagaimana cahaya membentuk warna?', 'Cahaya putih dapat diurai menjadi pelangi dengan berbagai panjang gelombang.'],
    ['Apa makna warna?', 'Maknanya berbeda tiap budaya, misalnya putih untuk duka atau kesucian.'],
    ['Apa itu puisi imajis?', 'Puisi yang mengandalkan citraan indra yang tajam.'],
    ['Bagaimana menulis puisi imajis tentang warna?', 'Mulailah dengan memilih satu citra dan menggambarkannya apa adanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U01'] = 'Puisi imajis';
  TOPIK['M-018-U02'] = ['Bentuk', 'आकार', '', [
    ['Apa itu bentuk?', 'Rupa lahiriah suatu benda, seperti bulat atau persegi.'],
    ['Apa jenisnya?', 'Bentuk datar dan ruang, serta beraturan dan tak beraturan.'],
    ['Bagaimana dipelajari?', 'Dalam geometri dan seni rupa.'],
    ['Apa itu prosa deskriptif?', 'Prosa yang melukiskan ciri sesuatu secara rinci.'],
    ['Bagaimana menulis prosa deskriptif tentang bentuk?', 'Mulailah dengan menggambarkan dengan kata kerja dan benda nyata, bukan kata sifat yang umum. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U02'] = 'Prosa deskriptif';
  TOPIK['M-018-U03'] = ['Permukaan', 'स्पर्श', '', [
    ['Apa itu tekstur?', 'Sifat permukaan suatu benda yang dirasakan, seperti kasar, halus, atau licin.'],
    ['Bagaimana dirasakan?', 'Lewat peraba dan penglihatan, karena ciri permukaan seperti kehalusan dan tekstur dapat diamati dengan keduanya.'],
    ['Apa itu permukaan?', 'Lapisan terluar suatu benda, bagian yang pertama diamati dan pertama bersentuhan dengan benda lain.'],
    ['Apa itu puisi imajis?', 'Puisi yang mengandalkan citraan indra yang tajam.'],
    ['Bagaimana menulis puisi imajis tentang tekstur?', 'Mulailah dengan memilih satu citra dan menggambarkannya apa adanya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U03'] = 'Puisi imajis';
  TOPIK['M-018-U04'] = ['Dimensi', 'विस्तार', '', [
    ['Apa itu dimensi?', 'Ukuran yang menentukan luasnya suatu benda, seperti panjang, lebar, dan tinggi.'],
    ['Berapa dimensi ruang kita?', 'Tiga dimensi, dengan waktu kadang disebut dimensi keempat.'],
    ['Mengapa penting?', 'Dasar desain, bangunan, dan fisika.'],
    ['Apa itu prosa deskriptif?', 'Prosa yang melukiskan ciri sesuatu secara rinci.'],
    ['Bagaimana menulis prosa deskriptif tentang dimensi?', 'Mulailah dengan menggambarkan dengan kata kerja dan benda nyata, bukan kata sifat yang umum. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U04'] = 'Prosa deskriptif';
  TOPIK['M-018-U05'] = ['Kualitas', 'गुण', '', [
    ['Apa itu kualitas?', 'Tingkat baik atau buruknya sesuatu menurut ukuran tertentu.'],
    ['Bagaimana menilainya?', 'Berdasarkan standar atau kriteria.'],
    ['Apa beda kualitas dan kuantitas?', 'Kualitas menyangkut mutu, kuantitas menyangkut jumlah.'],
    ['Apa itu esai kritik?', 'Esai yang menilai mutu sesuatu berdasarkan kriteria.'],
    ['Bagaimana menulis esai kritik tentang kualitas?', 'Mulailah dengan menentukan kriteria sebelum menilai. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U05'] = 'Esai kritik';
  TOPIK['M-018-U06'] = ['Sifat fisika', 'लक्षण', '', [
    ['Apa itu sifat fisika?', 'Ciri benda yang dapat diamati tanpa mengubah zatnya, seperti massa, warna, dan titik didih.'],
    ['Apa bedanya dengan sifat kimia?', 'Sifat kimia terkait kemampuan zat berubah menjadi zat lain.'],
    ['Mengapa penting?', 'Untuk mengenali dan memilih bahan.'],
    ['Apa itu prosa deskriptif?', 'Prosa yang melukiskan ciri sesuatu secara rinci.'],
    ['Bagaimana menulis prosa deskriptif tentang sifat fisika?', 'Mulailah dengan menggambarkan dengan kata kerja dan benda nyata, bukan kata sifat yang umum. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U06'] = 'Prosa deskriptif';
  TOPIK['M-018-U07'] = ['Watak', 'शील', '', [
    ['Apa itu watak?', 'Sifat batin yang tampak dalam perilaku seseorang.'],
    ['Apakah watak berubah?', 'Dapat berkembang lewat pengalaman dan pendidikan.'],
    ['Apa bedanya dengan karakter dalam cerita?', 'Tokoh cerita dilukiskan wataknya lewat tindakan dan ucapan.'],
    ['Apa itu studi karakter?', 'Tulisan yang menelaah watak seseorang atau tokoh secara mendalam.'],
    ['Bagaimana menulis studi karakter tentang watak?', 'Mulailah dengan memperlihatkan watak lewat tindakan, ucapan, dan kebiasaan kecil. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U07'] = 'Studi karakter';
  TOPIK['M-018-U08'] = ['Wujud materi', 'अवस्था', '', [
    ['Apa itu keadaan?', 'Situasi atau kondisi sesuatu pada saat tertentu.'],
    ['Contohnya?', 'Keadaan benda (padat, cair, gas) dan keadaan darurat.'],
    ['Apa bedanya padat, cair, dan gas?', 'Padat mempertahankan bentuk dan volume, cair mempertahankan volume tetapi mengikuti bentuk wadah, gas mengisi seluruh ruang yang tersedia.'],
    ['Apa itu prosa deskriptif?', 'Prosa yang melukiskan ciri sesuatu secara rinci.'],
    ['Bagaimana menulis prosa deskriptif tentang keadaan?', 'Mulailah dengan menggambarkan dengan kata kerja dan benda nyata, bukan kata sifat yang umum. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-018-U08'] = 'Prosa deskriptif';
  TOPIK['M-019-U01'] = ['Hak milik', 'स्वामित्व', '', [
    ['Apa itu hak milik?', 'Hak untuk menguasai dan memakai sesuatu secara sah.'],
    ['Apa jenisnya?', 'Milik pribadi, bersama, dan negara.'],
    ['Mengapa dibahas dalam fiksi sosial?', 'Karena sering menjadi sumber persaingan dan keadilan.'],
    ['Apa itu fiksi sosial?', 'Fiksi yang menyoroti kehidupan dan masalah masyarakat.'],
    ['Bagaimana menulis fiksi sosial tentang hak milik?', 'Mulailah dengan mengamati peristiwa sosial, lalu hadirkan lewat tokoh yang manusiawi. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U01'] = 'Fiksi sosial';
  TOPIK['M-019-U02'] = ['Kesamaan', 'समता', '', [
    ['Apa itu kesamaan?', 'Keadaan serupa antara dua hal atau lebih.'],
    ['Apa jenisnya?', 'Kesamaan bentuk, fungsi, atau nilai.'],
    ['Mengapa dianalisis?', 'Untuk mengelompokkan, membandingkan, dan menarik analogi.'],
    ['Apa itu esai analitis?', 'Esai yang menguraikan dan membandingkan dengan nalar runtut.'],
    ['Bagaimana menulis esai analitis tentang kesamaan?', 'Mulailah dengan menyusun pembanding dan kesimpulan yang jelas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U02'] = 'Esai analitis';
  TOPIK['M-019-U03'] = ['Perbandingan', 'भेद', '', [
    ['Apa itu perbedaan?', 'Keadaan yang tidak sama antara dua hal.'],
    ['Apakah perbedaan buruk?', 'Tidak selalu; ia dapat memperkaya.'],
    ['Bagaimana menganalisisnya?', 'Dengan membandingkan: menentukan ciri yang relevan, lalu melihat mana yang serupa, mana yang berbeda, dan sejauh mana bedanya.'],
    ['Apa itu esai analitis?', 'Esai yang menguraikan dan membandingkan dengan nalar runtut.'],
    ['Bagaimana menulis esai analitis tentang perbedaan?', 'Mulailah dengan menyusun pembanding dan kesimpulan yang jelas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U03'] = 'Esai analitis';
  TOPIK['M-019-U04'] = ['Kausalitas', 'कारण', '', [
    ['Apa itu kausalitas?', 'Hubungan antara sebab dan akibat.'],
    ['Apa beda sebab perlu dan sebab cukup?', 'Sebab perlu harus ada agar akibat terjadi, sebab cukup sudah memadai untuk menimbulkannya.'],
    ['Apa kekeliruan post hoc?', 'Menganggap sesuatu sebagai penyebab hanya karena terjadi lebih dulu.'],
    ['Apa itu kisah detektif?', 'Cerita yang berpusat pada pemecahan misteri lewat petunjuk dan penalaran.'],
    ['Bagaimana menulis kisah detektif tentang kausalitas?', 'Mulailah dengan menyebar petunjuk dan membiarkan pembaca ikut menalar. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U04'] = 'Kisah detektif';
  TOPIK['M-019-U05'] = ['Simbiosis', 'आश्रय', '', [
    ['Apa itu ketergantungan?', 'Keadaan bergantung pada sesuatu atau seseorang. Dalam ekologi, bentuknya berupa simbiosis, yaitu hubungan dekat jangka panjang antara dua organisme.'],
    ['Apa contoh dalam alam?', 'Simbiosis, seperti mutualisme, komensalisme, dan parasitisme. Rantai makanan juga menghubungkan makhluk hidup lewat perpindahan energi.'],
    ['Apakah selalu buruk?', 'Tidak. Mutualisme saling menguntungkan, sedangkan ketergantungan obligat berarti satu atau kedua pihak tak bisa bertahan hidup tanpa yang lain.'],
    ['Apa itu esai ekologi?', 'Esai tentang keterkaitan makhluk hidup dan lingkungannya.'],
    ['Bagaimana menulis esai ekologi tentang ketergantungan?', 'Mulailah dengan menjelaskan keterkaitan dengan contoh nyata. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U05'] = 'Esai ekologi';
  TOPIK['M-019-U06'] = ['Mereologi', 'अवयव', '', [
    ['Apa itu hubungan bagian dan keseluruhan?', 'Hubungan antara suatu benda dan komponennya.'],
    ['Apa itu mereologi?', 'Cabang logika dan filsafat yang mempelajari hubungan bagian dan keseluruhan.'],
    ['Apa contohnya?', 'Roda bagian mobil, atau sel bagian tubuh.'],
    ['Apa itu esai ekologi?', 'Esai tentang keterkaitan makhluk hidup dan lingkungannya.'],
    ['Bagaimana menulis esai ekologi tentang mereologi?', 'Mulailah dengan menjelaskan keterkaitan dengan contoh nyata. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U06'] = 'Esai ekologi';
  TOPIK['M-019-U07'] = ['Legenda', 'उत्पत्ति', '', [
    ['Apa itu asal usul?', 'Bagaimana sesuatu bermula atau berasal.'],
    ['Mengapa dicari?', 'Untuk memahami sejarah dan identitas. Mitos penciptaan, misalnya, berupaya menjelaskan asal sesuatu.'],
    ['Mengapa dikisahkan dalam legenda?', 'Legenda adalah cerita rakyat yang dipercaya penutur dan pendengarnya sebagai kisah nyata, sehingga memberi penjelasan penuh makna tentang nama atau tempat.'],
    ['Apa itu legenda asal-usul?', 'Cerita rakyat yang menjelaskan asal sebuah nama, tempat, atau benda.'],
    ['Bagaimana menulis legenda asal-usul tentang asal usul?', 'Mulailah dengan mengajukan pertanyaan tentang asal, lalu jawab lewat kisah yang membekas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U07'] = 'Legenda asal-usul';
  TOPIK['M-019-U08'] = ['Kesebandingan (matematika)', 'प्रमाण', '', [
    ['Apa itu proporsi?', 'Pernyataan kesamaan dua rasio, ditulis A:B = C:D.'],
    ['Apa itu kesebandingan?', 'Dua variabel sebanding jika terkait lewat perkalian dengan sebuah konstanta, yang disebut tetapan proporsionalitas.'],
    ['Apa gunanya?', 'Menyelesaikan masalah perbandingan.'],
    ['Apa itu esai analitis?', 'Esai yang menguraikan dan membandingkan dengan nalar runtut.'],
    ['Bagaimana menulis esai analitis tentang proporsi?', 'Mulailah dengan menyusun pembanding dan kesimpulan yang jelas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U08'] = 'Esai analitis';
  TOPIK['M-019-U09'] = ['Urutan', 'अनुक्रम', '', [
    ['Apa itu urutan?', 'Susunan hal-hal menurut aturan tertentu.'],
    ['Apa jenis aturannya?', 'Waktu, ukuran, abjad, atau tingkat.'],
    ['Mengapa penting?', 'Mengatur data dan proses.'],
    ['Apa itu esai analitis?', 'Esai yang menguraikan dan membandingkan dengan nalar runtut.'],
    ['Bagaimana menulis esai analitis tentang urutan?', 'Mulailah dengan menyusun pembanding dan kesimpulan yang jelas. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-019-U09'] = 'Esai analitis';
  TOPIK['M-020-U01'] = ['Eksistensi', 'सत्', '', [
    ['Apa itu eksistensi?', 'Keadaan ada atau berada.'],
    ['Apa pertanyaan utamanya?', 'Apa artinya ada, dan apa yang ada.'],
    ['Siapa yang membahasnya?', 'Para filsuf dari tradisi yang berbeda.'],
    ['Apa itu esai filsafat?', 'Esai yang menelaah pertanyaan mendasar dengan argumen.'],
    ['Bagaimana menulis esai filsafat tentang eksistensi?', 'Mulailah dengan merumuskan pertanyaan, menimbang jawaban, lalu menyimpulkan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U01'] = 'Esai filsafat';
  TOPIK['M-020-U02'] = ['Esensi', 'तत्त्व', '', [
    ['Apa itu esensi?', 'Hal yang menjadikan sesuatu menjadi dirinya.'],
    ['Apa bedanya dengan eksistensi?', 'Esensi menyangkut apa sesuatu itu, eksistensi menyangkut bahwa sesuatu itu ada.'],
    ['Mengapa dibahas?', 'Untuk memahami hakikat benda dan manusia.'],
    ['Apa itu esai filsafat?', 'Esai yang menelaah pertanyaan mendasar dengan argumen.'],
    ['Bagaimana menulis esai filsafat tentang esensi?', 'Mulailah dengan merumuskan pertanyaan, menimbang jawaban, lalu menyimpulkan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U02'] = 'Esai filsafat';
  TOPIK['M-020-U03'] = ['Realitas', 'यथार्थ', '', [
    ['Apa itu realitas?', 'Segala sesuatu yang benar-benar ada.'],
    ['Apa perdebatannya?', 'Apakah realitas terlepas dari pikiran kita atau dibentuk olehnya.'],
    ['Mengapa muncul dalam fiksi?', 'Cerita sering bertanya tentang batas nyata dan khayal.'],
    ['Apa itu fiksi filosofis?', 'Fiksi yang menghadirkan pertanyaan filsafat lewat cerita.'],
    ['Bagaimana menulis fiksi filosofis tentang realitas?', 'Mulailah dengan menempatkan tokoh pada situasi yang memaksa memilih. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U03'] = 'Fiksi filosofis';
  TOPIK['M-020-U04'] = ['Kebenaran', 'सत्य', '', [
    ['Apa itu kebenaran?', 'Kesesuaian pernyataan dengan kenyataan.'],
    ['Apa teori kebenaran?', 'Korespondensi, koherensi, dan pragmatis.'],
    ['Mengapa dialog filosofis?', 'Karena tanya jawab membantu menguji klaim.'],
    ['Apa itu dialog filosofis?', 'Percakapan yang menguji gagasan lewat tanya jawab.'],
    ['Bagaimana menulis dialog filosofis tentang kebenaran?', 'Mulailah dengan membuat dua tokoh dengan pandangan berbeda. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U04'] = 'Dialog filosofis';
  TOPIK['M-020-U05'] = ['Kehendak bebas', 'स्वातन्त्र्य', '', [
    ['Apa itu kehendak bebas?', 'Gagasan bahwa manusia dapat memilih tindakannya sendiri.'],
    ['Apa perdebatannya?', 'Apakah pilihan kita sepenuhnya bebas atau ditentukan sebab.'],
    ['Bagaimana kaitannya dengan tanggung jawab?', 'Bila manusia bebas memilih, ia dapat dimintai tanggung jawab.'],
    ['Apa itu dialog filosofis?', 'Percakapan yang menguji gagasan lewat tanya jawab.'],
    ['Bagaimana menulis dialog filosofis tentang kehendak bebas?', 'Mulailah dengan membuat dua tokoh dengan pandangan berbeda. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U05'] = 'Dialog filosofis';
  TOPIK['M-020-U06'] = ['Prinsip', 'सिद्धान्त', '', [
    ['Apa itu prinsip?', 'Asas atau dasar pokok untuk berpikir atau bertindak.'],
    ['Apa jenisnya?', 'Prinsip ilmiah, hukum, dan moral.'],
    ['Mengapa penting?', 'Menjadi pegangan membuat keputusan.'],
    ['Apa itu esai filsafat?', 'Esai yang menelaah pertanyaan mendasar dengan argumen.'],
    ['Bagaimana menulis esai filsafat tentang prinsip?', 'Mulailah dengan merumuskan pertanyaan, menimbang jawaban, lalu menyimpulkan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U06'] = 'Esai filsafat';
  TOPIK['M-020-U07'] = ['Eksistensialisme', 'आत्मन्', '', [
    ['Apa itu eksistensialisme?', 'Aliran filsafat yang menekankan keberadaan, kebebasan, dan pilihan individu.'],
    ['Siapa tokohnya?', 'Antara lain Kierkegaard, Sartre, dan Camus.'],
    ['Apa kaitannya dengan kesadaran?', 'Manusia disadari sebagai makhluk yang menentukan dirinya lewat tindakan.'],
    ['Apa itu fiksi filosofis?', 'Fiksi yang menghadirkan pertanyaan filsafat lewat cerita.'],
    ['Bagaimana menulis fiksi filosofis tentang eksistensialisme?', 'Mulailah dengan menempatkan tokoh pada situasi yang memaksa memilih. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U07'] = 'Fiksi filosofis';
  TOPIK['M-020-U08'] = ['Ruang', 'अवकाश', '', [
    ['Apa itu ruang?', 'Keluasan tempat benda berada.'],
    ['Apa pandangan filsafatnya?', 'Ruang dipikirkan sebagai wadah mutlak atau hubungan antarbenda.'],
    ['Bagaimana fisika modern memandangnya?', 'Ruang dan waktu menyatu sebagai ruang-waktu.'],
    ['Apa itu fiksi spekulatif?', 'Fiksi yang membayangkan kemungkinan di luar kenyataan.'],
    ['Bagaimana menulis fiksi spekulatif tentang ruang?', 'Mulailah dengan mengajukan pengandaian dan telusuri akibatnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U08'] = 'Fiksi spekulatif';
  TOPIK['M-020-U09'] = ['Metafisika', 'ब्रह्मन्', '', [
    ['Apa itu metafisika?', 'Cabang filsafat tentang hakikat realitas, seperti keberadaan dan waktu.'],
    ['Apa pertanyaannya?', 'Apa yang nyata, apa itu sebab, dan apakah ada yang melampaui dunia terlihat.'],
    ['Mengapa disebut spekulatif?', 'Karena banyak jawabannya tak dapat diuji secara empiris.'],
    ['Apa itu fiksi spekulatif?', 'Fiksi yang membayangkan kemungkinan di luar kenyataan.'],
    ['Bagaimana menulis fiksi spekulatif tentang metafisika?', 'Mulailah dengan mengajukan pengandaian dan telusuri akibatnya. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U09'] = 'Fiksi spekulatif';
  TOPIK['M-020-U10'] = ['Filsafat', 'दर्शन', '', [
    ['Apa arti filsafat?', 'Dari bahasa Yunani: cinta akan kebijaksanaan.'],
    ['Apa cabang utamanya?', 'Metafisika, epistemologi, etika, estetika, dan logika.'],
    ['Apakah filsafat hanya dari Barat?', 'Tidak, ada tradisi Islam, India, Buddha, Tiongkok, dan Afrika.'],
    ['Apa itu esai filsafat?', 'Esai yang menelaah pertanyaan mendasar dengan argumen.'],
    ['Bagaimana menulis esai filsafat tentang filsafat?', 'Mulailah dengan merumuskan pertanyaan, menimbang jawaban, lalu menyimpulkan. Kaitkan dengan fakta dari artikel di atas supaya tulisannya akurat dan tidak mengada-ada.']]];
  GENRE['M-020-U10'] = 'Esai filsafat';

  var KARYA = {
    'M-001': {
      judul: 'Surat dari Sebuah Sungai',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Untukmu yang tinggal di tepiku,
        Dulu kau datang membawa timba dan tawa. Sekarang kau sering datang membawa kantong sampah, lalu bergegas pergi.
        Aku tidak marah, hanya lelah. Ikan-ikanku sudah lama bertanya kapan air akan jernih lagi.
        Datanglah Minggu pagi. Ambil satu saja yang bukan milikku.
        Salam, Sungai di belakang rumahmu`
    },
    'M-002': {
      judul: 'Catatan Harian Sebutir Ragi',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Pukul 06.00. Aku dibangunkan air hangat dan sejumput gula. Sarapan yang layak.
        Pukul 06.15. Aku mulai bernapas. Gelembung di mana-mana.
        Pukul 07.00. Keluargaku bertambah. Adonan ini terasa sempit.
        Pukul 08.30. Panas sekali. Kurasa tugasku selesai.
        Pukul 09.00. (Halaman ini berbau roti.)`
    },
    'M-003': {
      judul: 'Rapat Darurat Anggota Tubuh',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `OTAK: Rapat dibuka. Ada keluhan?
        MATA: Sudah lewat tengah malam, saya masih disuruh menatap layar.
        PUNGGUNG: Saya melengkung sejak sore.
        JANTUNG: Saya tidak bisa cuti, jadi tolong jangan tambah kopi.
        OTAK: Baik. Usul?
        SEMUA: Tidur!
        OTAK: (menguap) Disetujui.`
    },
    'M-004': {
      judul: 'Kunci yang Hilang',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Sinta yakin kuncinya dicuri. Pintu tidak rusak, dompet utuh, tetapi kunci lenyap.
        Ia duduk dan menyusun ulang pagi itu: membuka pintu, menerima paket, menaruh sayur di kulkas.
        Ia berdiri, membuka kulkas, lalu tertawa. Di samping kangkung, kuncinya kedinginan.`
    },
    'M-005': {
      judul: 'Pesan yang Tidak Jadi Dikirim',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `21.02  "Kamu selalu begitu!" (dihapus)
        21.04  "Terserah." (dihapus)
        21.10  "Aku kecewa karena kamu tidak datang." (belum dikirim)
        21.17  "Aku kecewa karena kamu tidak datang. Kamu baik-baik saja?" (terkirim)
        21.18  "Maaf. Ibuku masuk rumah sakit."`
    },
    'M-006': {
      judul: 'Berita Kampung: Jembatan Berdiri Lagi',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `SUKAMAJU (rekaan). Jembatan bambu yang roboh pekan lalu kini bisa dilalui kembali setelah tiga hari kerja bakti.
        Warga berbagi tugas: ada yang menebang bambu, memasak, dan mengatur anak-anak.
        "Kalau sendirian, saya cuma bisa melihat," kata Pak Darma, salah seorang warga.`
    },
    'M-007': {
      judul: 'Resep Sarapan Keluarga Kami',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Bahan: satu Ayah yang belum bangun betul, satu Ibu yang mencari kaus kaki, dua anak yang berebut kursi.
        Cara membuat:
        1. Panaskan suasana dengan alarm.
        2. Masukkan nasi goreng.
        3. Aduk dengan cerita semalam.
        4. Sajikan sebelum semua berangkat. Tidak bisa dihangatkan ulang.`
    },
    'M-008': {
      judul: 'Formulir Perkenalan',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Nama: Laras (kata Nenek artinya selaras)
        Asal: kota kelahiran, kampung Ibu, atau kamar kos? Kolomnya hanya satu.
        Pekerjaan: karyawan. Malam hari: pelukis.
        Ciri khusus: tertawa seperti Ayah.
        Keterangan: formulir ini terlalu kecil.`
    },
    'M-009': {
      judul: 'Dua Pagar',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Saat keluarga Made bersiap sembahyang, Pak Yusuf menawarkan halamannya untuk parkir tamu.
        Sebulan kemudian, saat Lebaran, Bu Made datang membawa buah dan membantu menata kursi.
        Anak-anak mereka tidak pernah heran. Bagi mereka, begitulah gunanya tetangga.`
    },
    'M-010': {
      judul: 'Wawancara dengan Tukang Sepeda',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Tanya: Bagaimana Bapak tahu rantainya bermasalah?
        Jawab: Dari bunyinya.
        Tanya: Bunyi seperti apa?
        Jawab: Ya... bunyi yang salah.
        Tanya: Bisa diajarkan?
        Jawab: Bisa. Duduk di sini tiga bulan.`
    },
    'M-011': {
      judul: 'Pidato di Malam Pentas Desa',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Bapak, Ibu, dan adik-adik,
        Gamelan di panggung ini lebih tua daripada saya. Ada bilah yang retak, ada yang baru diganti.
        Begitulah budaya: dirawat, diperbaiki, lalu dimainkan lagi.
        Jadi kalau nanti adik-adik salah pukul, teruskan saja. Yang berbahaya bukan nada keliru, melainkan panggung yang sepi.`
    },
    'M-012': {
      judul: 'Salah Paham di Warung',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `PEMBELI: Bu, ada bisa?
        PENJUAL: Bisa apa, Mas?
        PEMBELI: Bukan "dapat". Bisa... racun ular. Buat tugas sekolah adik saya.
        PENJUAL: Walah. Di sini adanya kopi.
        PEMBELI: Ya sudah, kopi. Bisa?
        PENJUAL: Kalau itu, bisa.`
    },
    'M-013': {
      judul: 'Kapsul Waktu',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Halo, aku yang berumur tiga puluh tahun.
        Hari ini aku sepuluh tahun. Pohon mangga di depan rumah setinggi jendela.
        Apakah sekarang sudah setinggi atap? Apakah kamu masih takut gelap?
        Kalau Nenek masih ada, peluk dia sebelum membaca lanjutannya.`
    },
    'M-014': {
      judul: 'Catatan Perjalanan: Turun di Halte Terakhir',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Di peta, jarak itu hanya seruas jari. Nyatanya dua jam naik angkutan yang penuh karung bawang.
        Udara berubah dingin di tikungan ketujuh. Sawah berganti kebun, logat penumpang ikut berganti.
        Sopirnya menunjuk bukit: "Kampung saya di balik itu." Peta saya tidak mencatatnya.`
    },
    'M-015': {
      judul: 'Iklan Barang Bekas',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `DIJUAL: satu kursi kayu jati.
        Kondisi: satu kaki pernah patah, sudah disambung.
        Bonus: goresan tinggi badan tiga anak.
        Harga: ...
        Catatan penjual: maaf, iklan dibatalkan. Saya baru membaca ulang bagian bonus.`
    },
    'M-016': {
      judul: 'Laporan Pengamatan Kucing',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Subjek: Mochi.
        07.00 Mengeong di dekat mangkuk. Diberi makan.
        07.05 Mengeong lagi di dekat mangkuk yang masih penuh.
        09.00 Menjatuhkan pulpen sambil menatap pengamat.
        Kesimpulan sementara: pengamat juga sedang diamati, dan dilatih.`
    },
    'M-017': {
      judul: 'Teka-teki Kue Ulang Tahun',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Ibu memotong kue menjadi 8 bagian sama besar. Dito makan 2 potong, Rani 1 potong, Ayah 1 potong.
        "Sisanya separuh," kata Dito.
        Rani menggeleng saat membuka kulkas: satu potong dari sisa itu sudah hilang.
        Berapa bagian yang masih ada? Dan mengapa ada krim di kumis Ayah?
        (Jawaban: 3/8.)`
    },
    'M-018': {
      judul: 'Rapor dari Seorang Adik',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Nama yang dinilai: Kak Bima.
        Kesabaran: B (turun kalau lapar).
        Kejujuran: A (mengaku menghabiskan keripikku).
        Keberanian: C (kalah dengan kecoak).
        Kebaikan: A+ (diam-diam memperbaiki sepedaku).
        Saran wali kelas: pertahankan, dan ganti keripikku.`
    },
    'M-019': {
      judul: 'Berkas Kasus: Lantai Basah',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `Kejadian: lantai dapur tergenang pukul 06.00.
        Tersangka pertama: kucing, karena berada di lokasi. Dibebaskan, keempat kakinya kering.
        Tersangka kedua: hujan. Gugur, langit cerah semalaman.
        Temuan: pintu kulkas terbuka, bunga es mencair.
        Siapa yang lupa menutupnya? Penyidik mendadak ingin menghentikan kasus.`
    },
    'M-020': {
      judul: 'Obrolan di Teras',
      pengarang: 'Contoh buatan Claude (AI)',
      teks: `"Kek, sapu itu kalau gagangnya diganti, masih sapu yang sama?"
        "Masih."
        "Lalu ijuknya diganti juga?"
        Kakek berpikir lama. "Kalau gagang dan ijuk lamanya kupasang lagi jadi satu, yang mana sapuku?"
        "Lho, aku yang bertanya, Kek."
        "Sekarang kita berdua."`
    }
  };

  GENRE['M-001'] = 'Surat';
  GENRE['M-002'] = 'Catatan harian';
  GENRE['M-003'] = 'Drama mini';
  GENRE['M-004'] = 'Cerita mini';
  GENRE['M-005'] = 'Cerita lewat pesan';
  GENRE['M-006'] = 'Berita rekaan';
  GENRE['M-007'] = 'Resep jenaka';
  GENRE['M-008'] = 'Formulir naratif';
  GENRE['M-009'] = 'Cerita pendek';
  GENRE['M-010'] = 'Wawancara';
  GENRE['M-011'] = 'Pidato';
  GENRE['M-012'] = 'Dialog komedi';
  GENRE['M-013'] = 'Surat untuk masa depan';
  GENRE['M-014'] = 'Catatan perjalanan';
  GENRE['M-015'] = 'Iklan baris';
  GENRE['M-016'] = 'Laporan pengamatan';
  GENRE['M-017'] = 'Teka-teki naratif';
  GENRE['M-018'] = 'Rapor jenaka';
  GENRE['M-019'] = 'Kisah detektif';
  GENRE['M-020'] = 'Dialog filosofis';

  var SIMPAN = 'artikel-wiki'; // tidak ikut terhapus saat versi sw.js dinaikkan
  var LEWATI = /^(referensi|pranala luar|lihat (pula|juga)|daftar pustaka|catatan( kaki)?|bacaan lanjutan|rujukan|sumber)$/i;

  var $ = function (id) { return document.getElementById(id); };
  var tombol = $('btn-artikel'), kotak = $('artikel'), status = $('status-artikel');
  var aktif = null, kunci = '', warna = '', giliran = 0, sedangMengunduh = false, tunda = null, awalanAktif = '';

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

  // Unduh di latar belakang artikel yang belum tersimpan: 20 artikel mahavarga,
  // ditambah artikel upavarga dari mahavarga yang sedang dibuka (hemat kuota).
  function unduhSemua(awalan) {
    if (!window.caches) return;
    if (awalan === undefined) awalan = awalanAktif;
    if (sedangMengunduh) { tunda = awalan; return; }
    sedangMengunduh = true;
    var judul = [];
    Object.keys(TOPIK).forEach(function (k) {
      if ((k.length === 5 || (awalan && k.indexOf(awalan) === 0)) && judul.indexOf(TOPIK[k][0]) < 0) judul.push(TOPIK[k][0]);
    });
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
    }, Promise.resolve()).finally(function () {
      sedangMengunduh = false;
      if (tunda !== null) { var a = tunda; tunda = null; unduhSemua(a); }
    });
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
    var awalan = buku ? buku.dataset.k + '-' : '';
    if (awalan !== awalanAktif) { awalanAktif = awalan; unduhSemua(awalan); }
    if (TOPIK[kunci]) tombol.textContent = 'Artikel & pembahasan: ' + aktif.textContent;
  }

  tombol.onclick = function () {
    var t = TOPIK[kunci], karya = KARYA[kunci], isi = $('a-isi'), nomor = ++giliran;
    $('a-topik').textContent = aktif.textContent + (GENRE[kunci] ? ' · Genre: ' + GENRE[kunci] : '');
    $('a-judul').textContent = t[0];
    $('a-gambar').textContent = '';
    $('a-gambar').style.backgroundColor = warna;
    gambar(t[2] || TOPIK[kunci.slice(0, 5)][2], t[1], $('a-gambar')); // ikon kosong = ikon mahavarga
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