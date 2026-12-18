/*
 * BANK SOALAN KUIZ KKP
 * --------------------
 * - Setiap peserta mendapat beberapa soalan rawak (tetapan "bilanganSoalan" di Admin, asal 5).
 * - Dalam "pilihan", JAWAPAN BETUL MESTI DITULIS PERTAMA. Susunan akan dikocok semasa permainan.
 * - "terangan" dipaparkan selepas peserta menjawab.
 */
var BANK_SOALAN = [
  // ===== A. Undang-undang dan Tanggungjawab =====
  {
    topik: "Undang-undang",
    soalan: "Apakah akta utama keselamatan dan kesihatan pekerjaan di Malaysia?",
    pilihan: [
      "Akta Keselamatan dan Kesihatan Pekerjaan 1994 (Akta 514)",
      "Akta Kerja 1955",
      "Akta Perhubungan Perusahaan 1967",
      "Akta Kualiti Alam Sekeliling 1974"
    ],
    terangan: "Akta 514 ialah akta utama KKP yang meletakkan kewajipan ke atas majikan, pekerja dan pihak lain bagi menjamin keselamatan di tempat kerja."
  },
  {
    topik: "Undang-undang",
    soalan: "Agensi kerajaan manakah yang menguatkuasakan Akta KKP 1994?",
    pilihan: [
      "Jabatan Keselamatan dan Kesihatan Pekerjaan (JKKP / DOSH)",
      "Institut Keselamatan dan Kesihatan Pekerjaan Negara (NIOSH)",
      "Pertubuhan Keselamatan Sosial (PERKESO)",
      "Jabatan Bomba dan Penyelamat Malaysia"
    ],
    terangan: "JKKP di bawah Kementerian Sumber Manusia bertanggungjawab menguatkuasakan undang-undang KKP."
  },
  {
    topik: "Undang-undang",
    soalan: "Apakah peranan utama NIOSH?",
    pilihan: [
      "Latihan, penyelidikan dan perundingan KKP",
      "Mengeluarkan saman kepada majikan",
      "Membayar pampasan kemalangan",
      "Memadam kebakaran"
    ],
    terangan: "NIOSH menyediakan latihan, penyelidikan, perundingan dan maklumat berkaitan KKP. Penguatkuasaan dibuat oleh JKKP."
  },
  {
    topik: "Undang-undang",
    soalan: "Pindaan Akta KKP 2022 mewajibkan majikan melantik Penyelaras KKP jika mempunyai berapa ramai pekerja?",
    pilihan: ["5 orang atau lebih", "10 orang atau lebih", "40 orang atau lebih", "100 orang atau lebih"],
    terangan: "Melalui pindaan 2022 (berkuat kuasa 1 Jun 2024), majikan dengan 5 pekerja atau lebih perlu melantik Penyelaras KKP."
  },
  {
    topik: "Undang-undang",
    soalan: "Di bawah pindaan Akta KKP 2022, apakah hak baharu pekerja?",
    pilihan: [
      "Mengalihkan diri daripada bahaya serius yang hampir berlaku, dan memaklumkan majikan",
      "Menolak semua arahan penyelia",
      "Mengambil cuti tanpa notis",
      "Menukar PPE sesuka hati"
    ],
    terangan: "Pekerja berhak mengalihkan diri daripada bahaya serius yang hampir berlaku jika ada justifikasi munasabah, dan perlu segera memaklumkan majikan."
  },
  {
    topik: "Undang-undang",
    soalan: "Jawatankuasa KKP wajib ditubuhkan di tempat kerja yang mempunyai berapa ramai pekerja?",
    pilihan: ["40 orang atau lebih", "5 orang atau lebih", "20 orang atau lebih", "100 orang atau lebih"],
    terangan: "Tempat kerja dengan 40 pekerja atau lebih wajib menubuhkan Jawatankuasa Keselamatan dan Kesihatan."
  },
  {
    topik: "Tanggungjawab",
    soalan: "Antara berikut, yang manakah kewajipan pekerja di bawah Seksyen 24 Akta 514?",
    pilihan: [
      "Memakai PPE yang disediakan dan mematuhi arahan keselamatan",
      "Membeli PPE sendiri",
      "Menjalankan audit KKP syarikat",
      "Menyiasat kemalangan secara bersendirian"
    ],
    terangan: "Pekerja wajib menjaga keselamatan diri dan orang lain, bekerjasama dengan majikan, memakai PPE dan mematuhi arahan keselamatan."
  },
  {
    topik: "Tanggungjawab",
    soalan: "Bolehkah majikan mengenakan bayaran kepada pekerja bagi PPE yang diwajibkan?",
    pilihan: ["Tidak boleh", "Boleh, potong gaji", "Boleh jika pekerja bersetuju", "Boleh, separuh harga"],
    terangan: "Akta 514 melarang majikan mengenakan sebarang bayaran kepada pekerja bagi perkara yang disediakan untuk mematuhi Akta, termasuk PPE."
  },
  {
    topik: "Pelaporan",
    soalan: "Peraturan manakah yang mewajibkan kemalangan dan kejadian berbahaya dilaporkan kepada JKKP?",
    pilihan: ["NADOPOD 2004", "USECHH 2000", "CLASS 2013", "Peraturan Pendedahan Bising 2019"],
    terangan: "Peraturan KKP (Pemberitahuan Kemalangan, Kejadian Berbahaya, Keracunan Pekerjaan dan Penyakit Pekerjaan) 2004, atau NADOPOD."
  },
  {
    topik: "Umum",
    soalan: "Bilakah Hari Keselamatan dan Kesihatan Pekerjaan Sedunia (ILO) disambut?",
    pilihan: ["28 April", "1 Mei", "31 Ogos", "10 Oktober"],
    terangan: "Pertubuhan Buruh Antarabangsa (ILO) menyambut Hari KKP Sedunia pada 28 April setiap tahun."
  },

  // ===== B. Pengurusan Risiko =====
  {
    topik: "Pengurusan Risiko",
    soalan: "Apakah maksud HIRARC?",
    pilihan: [
      "Hazard Identification, Risk Assessment and Risk Control",
      "Health Inspection Report and Record Control",
      "Hazard Insurance Record and Review Check",
      "High Risk Area Rescue Control"
    ],
    terangan: "HIRARC ialah proses mengenal pasti hazard, menilai risiko dan menentukan kawalan risiko."
  },
  {
    topik: "Pengurusan Risiko",
    soalan: "Dalam hierarki kawalan, kaedah manakah yang PALING berkesan?",
    pilihan: ["Penghapusan (elimination)", "Kawalan pentadbiran", "Kelengkapan perlindungan diri (PPE)", "Papan tanda amaran"],
    terangan: "Hierarki kawalan: Penghapusan, Penggantian, Kawalan Kejuruteraan, Kawalan Pentadbiran, PPE. Menghapuskan hazard adalah yang paling berkesan."
  },
  {
    topik: "Pengurusan Risiko",
    soalan: "Di manakah kedudukan PPE dalam hierarki kawalan?",
    pilihan: ["Pilihan terakhir", "Pilihan pertama", "Tidak termasuk dalam hierarki", "Sama taraf dengan penghapusan"],
    terangan: "PPE adalah benteng terakhir. Ia digunakan apabila kawalan lain tidak dapat mengurangkan risiko sepenuhnya."
  },
  {
    topik: "Pengurusan Risiko",
    soalan: "Tahap risiko biasanya dinilai berdasarkan:",
    pilihan: ["Kebarangkalian × keterukan", "Kos × masa", "Bilangan pekerja", "Saiz tempat kerja"],
    terangan: "Risiko = kebarangkalian (likelihood) sesuatu kejadian × keterukan (severity) kesannya."
  },
  {
    topik: "Pelaporan",
    soalan: "Apakah tindakan yang betul jika berlaku 'nyaris kemalangan' (near miss)?",
    pilihan: [
      "Laporkan supaya puncanya dapat diperbaiki",
      "Abaikan kerana tiada yang cedera",
      "Rahsiakan daripada penyelia",
      "Tunggu sehingga berlaku kemalangan sebenar"
    ],
    terangan: "Nyaris kemalangan ialah amaran awal. Melaporkannya membantu mencegah kemalangan sebenar."
  },
  {
    topik: "Pengurusan Risiko",
    soalan: "Sebelum menyelenggara mesin, apakah prosedur yang betul?",
    pilihan: [
      "Lockout/Tagout: kunci dan label sumber tenaga",
      "Matikan suis sahaja",
      "Minta rakan memerhati",
      "Buat kerja dengan cepat"
    ],
    terangan: "Lockout/Tagout (LOTO) memastikan mesin tidak dihidupkan secara tidak sengaja semasa kerja penyelenggaraan."
  },

  // ===== C. Kebakaran dan Kecemasan =====
  {
    topik: "Kebakaran",
    soalan: "Semasa menggunakan alat pemadam api (teknik PASS), ke manakah muncung perlu dihalakan?",
    pilihan: ["Pangkal api", "Puncak api", "Asap", "Siling"],
    terangan: "PASS: Tarik (Pull) pin, Hala (Aim) ke pangkal api, Picit (Squeeze) pemegang, Sapu (Sweep) dari kiri ke kanan."
  },
  {
    topik: "Kebakaran",
    soalan: "Alat pemadam manakah yang TIDAK sesuai untuk kebakaran elektrik?",
    pilihan: ["Air", "Karbon dioksida (CO₂)", "Serbuk kering", "Tiada, semua sesuai"],
    terangan: "Air mengalirkan elektrik dan boleh menyebabkan renjatan. Gunakan CO₂ atau serbuk kering."
  },
  {
    topik: "Kecemasan",
    soalan: "Apakah nombor talian kecemasan di Malaysia?",
    pilihan: ["999", "911", "991", "111"],
    terangan: "Hubungi 999 untuk polis, bomba dan ambulans. Dari telefon bimbit, 112 juga boleh digunakan."
  },
  {
    topik: "Kecemasan",
    soalan: "Apakah tindakan yang betul apabila penggera kebakaran berbunyi?",
    pilihan: [
      "Keluar ikut laluan kecemasan ke tempat berhimpun",
      "Gunakan lif supaya cepat keluar",
      "Ambil barang peribadi dahulu",
      "Tunggu di meja sehingga diberi arahan"
    ],
    terangan: "Jangan gunakan lif. Keluar dengan tenang melalui tangga dan laluan kecemasan ke tempat berhimpun."
  },
  {
    topik: "Kecemasan",
    soalan: "Laluan dan pintu keluar kecemasan perlu:",
    pilihan: [
      "Sentiasa bebas daripada halangan",
      "Boleh diletak barang buat sementara",
      "Dikunci pada waktu malam",
      "Hanya digunakan oleh pihak pengurusan"
    ],
    terangan: "Laluan kecemasan yang terhalang boleh menyebabkan kematian semasa kebakaran. Ia mesti sentiasa bebas dan mudah dibuka."
  },

  // ===== D. Papan Tanda Keselamatan =====
  {
    topik: "Papan Tanda",
    soalan: "Papan tanda bulatan merah dengan garis pepenjuru bermaksud:",
    pilihan: ["Larangan", "Amaran", "Arahan wajib", "Keadaan selamat"],
    terangan: "Bulatan merah dengan garis pepenjuru ialah tanda LARANGAN, contohnya dilarang merokok."
  },
  {
    topik: "Papan Tanda",
    soalan: "Papan tanda bulatan biru bermaksud:",
    pilihan: ["Arahan wajib", "Larangan", "Amaran bahaya", "Peralatan kebakaran"],
    terangan: "Bulatan biru ialah tanda WAJIB, contohnya wajib memakai topi keselamatan."
  },
  {
    topik: "Papan Tanda",
    soalan: "Papan tanda segi tiga kuning bermaksud:",
    pilihan: ["Amaran bahaya", "Keadaan selamat", "Larangan", "Arahan wajib"],
    terangan: "Segi tiga kuning dengan bingkai hitam ialah tanda AMARAN, contohnya bahaya elektrik."
  },
  {
    topik: "Papan Tanda",
    soalan: "Papan tanda berwarna hijau menunjukkan:",
    pilihan: [
      "Keadaan selamat, laluan kecemasan atau pertolongan cemas",
      "Bahaya",
      "Larangan",
      "Arahan wajib"
    ],
    terangan: "Hijau menunjukkan keadaan SELAMAT, seperti laluan keluar kecemasan dan peti pertolongan cemas."
  },

  // ===== E. Kimia, Kesihatan dan Ergonomik =====
  {
    topik: "Bahan Kimia",
    soalan: "Dokumen manakah yang memberi maklumat bahaya sesuatu bahan kimia?",
    pilihan: ["Risalah Data Keselamatan (SDS)", "Invois pembelian", "Manual mesin", "Borang cuti"],
    terangan: "SDS mengandungi maklumat bahaya, cara pengendalian, penyimpanan, PPE dan tindakan kecemasan bagi bahan kimia."
  },
  {
    topik: "Kesihatan",
    soalan: "Berapakah had pendedahan bising harian (8 jam) di bawah Peraturan KKP (Pendedahan Bising) 2019?",
    pilihan: ["85 dB(A)", "70 dB(A)", "80 dB(A)", "100 dB(A)"],
    terangan: "Had pendedahan bising harian ialah 85 dB(A) bagi 8 jam. Pelindung telinga perlu dipakai di kawasan bising."
  },
  {
    topik: "Ergonomik",
    soalan: "Apakah cara yang betul untuk mengangkat beban?",
    pilihan: [
      "Bengkokkan lutut, belakang lurus, beban rapat ke badan",
      "Bongkok dan angkat menggunakan belakang",
      "Pusingkan badan sambil mengangkat",
      "Angkat secepat mungkin"
    ],
    terangan: "Gunakan kekuatan kaki, bukan belakang. Jangan memusingkan badan semasa mengangkat beban."
  },
  {
    topik: "Pertolongan Cemas",
    soalan: "Berapakah nisbah CPR bagi orang dewasa?",
    pilihan: ["30 tekanan dada : 2 hembusan", "15 : 1", "5 : 1", "10 : 2"],
    terangan: "CPR dewasa: 30 tekanan dada diikuti 2 hembusan, pada kadar 100 hingga 120 tekanan seminit."
  },
  {
    topik: "Pelaporan",
    soalan: "Apakah tindakan yang betul selepas mengalami kecederaan kecil di tempat kerja?",
    pilihan: [
      "Dapatkan pertolongan cemas dan laporkan kepada penyelia",
      "Diamkan sahaja",
      "Terus balik ke rumah",
      "Tunggu sehingga esok"
    ],
    terangan: "Semua kecederaan perlu dirawat dan dilaporkan supaya punca dapat dikenal pasti dan direkodkan."
  }
];
