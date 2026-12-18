/*
 * BANK SOALAN KUIZ CILIK (KANAK-KANAK)
 * ------------------------------------
 * - 3 pilihan jawapan. JAWAPAN BETUL MESTI DITULIS PERTAMA (susunan dikocok semasa permainan).
 * - "emoji" dipaparkan besar di atas soalan.
 */
var BANK_SOALAN_KANAK = [
  { emoji: "📞", topik: "Kecemasan", soalan: "Apakah nombor telefon kecemasan di Malaysia?", pilihan: ["999", "123", "555"],
    terangan: "Hubungi 999 untuk memanggil bomba, polis atau ambulans." },
  { emoji: "🚒", topik: "Kebakaran", soalan: "Siapakah yang memadam kebakaran?", pilihan: ["Bomba", "Doktor", "Posmen"],
    terangan: "Anggota bomba ialah wira yang memadam api dan menyelamatkan nyawa." },
  { emoji: "🔥", topik: "Kebakaran", soalan: "Jika baju terbakar, apa yang perlu kita buat?", pilihan: ["Berhenti, baring dan guling", "Lari laju-laju", "Lompat-lompat"],
    terangan: "Berhenti, baring dan guling. Berlari akan membuatkan api lebih marak." },
  { emoji: "💨", topik: "Kebakaran", soalan: "Jika ada asap dalam bilik, bagaimana cara keluar?", pilihan: ["Merangkak di bawah asap", "Berdiri tegak", "Berlari sambil menjerit"],
    terangan: "Asap naik ke atas. Udara bersih ada di bawah, jadi merangkaklah keluar." },
  { emoji: "🛏️", topik: "Kebakaran", soalan: "Bila berlaku kebakaran, patutkah kita bersembunyi di bawah katil?", pilihan: ["Tidak, keluar segera", "Ya", "Ya, sembunyi dalam almari"],
    terangan: "Jangan bersembunyi! Keluar segera supaya bomba mudah menyelamatkan kita." },
  { emoji: "🔔", topik: "Kebakaran", soalan: "Bila penggera kebakaran berbunyi, apa yang perlu kita buat?", pilihan: ["Keluar ikut orang dewasa ke tempat berkumpul", "Teruskan bermain", "Tutup telinga"],
    terangan: "Ikut orang dewasa keluar dengan tenang ke tempat berkumpul." },
  { emoji: "🏢", topik: "Kebakaran", soalan: "Bolehkah kita guna lif semasa kebakaran?", pilihan: ["Tidak, guna tangga", "Boleh", "Boleh jika cepat"],
    terangan: "Lif boleh rosak dan berhenti semasa kebakaran. Gunakan tangga." },
  { emoji: "🚫", topik: "Kebakaran", soalan: "Jika jumpa mancis atau pemetik api, apa yang perlu kita buat?", pilihan: ["Beri kepada orang dewasa", "Main dengannya", "Sorok dalam beg"],
    terangan: "Mancis dan pemetik api bukan mainan. Serahkan kepada orang dewasa." },
  { emoji: "🔌", topik: "Elektrik", soalan: "Bolehkah kita sentuh suis elektrik dengan tangan basah?", pilihan: ["Tidak boleh", "Boleh", "Boleh jika cepat"],
    terangan: "Air mengalirkan elektrik. Keringkan tangan dahulu supaya tidak terkena renjatan." },
  { emoji: "🍳", topik: "Di Rumah", soalan: "Dapur sedang panas. Apa yang patut kita buat?", pilihan: ["Jauhkan diri", "Sentuh dapur", "Panjat dapur"],
    terangan: "Dapur panas boleh menyebabkan melecur. Jauhkan diri." },
  { emoji: "💊", topik: "Di Rumah", soalan: "Ubat nampak macam gula-gula. Bolehkah kita makan?", pilihan: ["Tidak, tanya orang dewasa", "Boleh", "Boleh, sebiji sahaja"],
    terangan: "Ubat hanya boleh diambil jika diberi oleh ibu bapa atau doktor." },
  { emoji: "🚦", topik: "Jalan Raya", soalan: "Lampu isyarat merah bermaksud?", pilihan: ["Berhenti", "Jalan", "Lari"],
    terangan: "Merah: berhenti. Kuning: bersedia. Hijau: jalan." },
  { emoji: "🚸", topik: "Jalan Raya", soalan: "Di manakah tempat selamat untuk melintas jalan?", pilihan: ["Lintasan belang (zebra)", "Tengah selekoh", "Celah kereta"],
    terangan: "Lintas di lintasan belang atau jejantas, dan pegang tangan orang dewasa." },
  { emoji: "👀", topik: "Jalan Raya", soalan: "Sebelum melintas jalan, kita perlu pandang ke mana?", pilihan: ["Kanan, kiri, kanan", "Atas", "Belakang sahaja"],
    terangan: "Pandang kanan, kiri, kanan semula. Lintas bila jalan sudah selamat." },
  { emoji: "🚲", topik: "Jalan Raya", soalan: "Apa yang perlu dipakai semasa menunggang basikal?", pilihan: ["Topi keledar", "Cermin mata hitam", "Selipar"],
    terangan: "Topi keledar melindungi kepala jika terjatuh." },
  { emoji: "🚗", topik: "Jalan Raya", soalan: "Apa yang perlu dipakai semasa duduk dalam kereta?", pilihan: ["Tali pinggang keledar", "Topi", "Sarung tangan"],
    terangan: "Sentiasa pakai tali pinggang keledar atau duduk di kerusi keselamatan kanak-kanak." },
  { emoji: "🏊", topik: "Air", soalan: "Bolehkah kita mandi di kolam atau sungai seorang diri?", pilihan: ["Tidak, mesti ada orang dewasa", "Boleh", "Boleh jika pandai berenang"],
    terangan: "Mandi di kolam atau sungai mesti diawasi orang dewasa." },
  { emoji: "⚽", topik: "Di Rumah", soalan: "Mainan bersepah di tangga boleh menyebabkan?", pilihan: ["Orang tersadung dan jatuh", "Tangga jadi cantik", "Tiada apa-apa"],
    terangan: "Simpan mainan selepas bermain supaya tiada orang tersadung." },
  { emoji: "⚠️", topik: "Papan Tanda", soalan: "Papan tanda kuning 'Lantai Basah' bermaksud?", pilihan: ["Jalan perlahan, lantai licin", "Boleh berlari", "Tempat bermain"],
    terangan: "Lantai basah licin. Jalan perlahan-lahan supaya tidak tergelincir." },
  { emoji: "👐", topik: "Kesihatan", soalan: "Berapa lama kita patut mencuci tangan dengan sabun?", pilihan: ["20 saat", "1 saat", "Tak perlu sabun"],
    terangan: "Cuci tangan dengan sabun sekurang-kurangnya 20 saat untuk membuang kuman." }
];
