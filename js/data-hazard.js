/*
 * BABAK HAZARD HUNT
 * -----------------
 * - Setiap peserta mendapat SATU babak secara rawak.
 * - gambar: fail dalam assets/hazard/ (sebaiknya menegak, nisbah 3:4, contoh 900x1200 atau 1200x1600).
 * - Kedudukan bahaya dalam PERATUS:
 *     x = % dari kiri, y = % dari atas, r = jejari kawasan sentuh (% daripada lebar gambar).
 *   Gunakan "Alat Koordinat" di halaman Admin: ketik pada gambar untuk mendapat nilai x dan y.
 */
var BABAK_HAZARD = [
  {
    id: "pejabat",
    nama: "Pejabat",
    gambar: "assets/hazard/pejabat.svg",
    bahaya: [
      { x: 48.9, y: 71.7, r: 9,  nama: "Soket berlebihan beban",   terangan: "Terlalu banyak palam pada satu soket boleh menyebabkan litar pintas dan kebakaran." },
      { x: 80.0, y: 83.3, r: 11, nama: "Wayar melintang laluan",   terangan: "Wayar di lantai boleh menyebabkan orang tersadung. Gunakan penutup kabel atau susun di tepi." },
      { x: 24.4, y: 89.6, r: 13, nama: "Lantai basah",             terangan: "Lantai basah tanpa papan tanda amaran boleh menyebabkan orang tergelincir. Lap segera dan letak papan tanda." },
      { x: 86.7, y: 62.1, r: 10, nama: "Laci kabinet terbuka",     terangan: "Laci yang dibiarkan terbuka boleh melanggar kaki dan menyebabkan kabinet tumbang." },
      { x: 8.3,  y: 52.5, r: 11, nama: "Alat pemadam api dihalang", terangan: "Alat pemadam api mesti mudah dicapai dan tidak dihalang barang." },
      { x: 62.8, y: 43.3, r: 14, nama: "Berdiri atas kerusi beroda", terangan: "Kerusi beroda tidak stabil. Gunakan tangga atau bangku langkah yang sesuai." }
    ]
  },
  {
    id: "stor",
    nama: "Stor / Gudang",
    gambar: "assets/hazard/stor.svg",
    bahaya: [
      { x: 85.0, y: 46.7, r: 14, nama: "Pintu kecemasan dihalang", terangan: "Pintu dan laluan kecemasan mesti sentiasa bebas halangan." },
      { x: 18.9, y: 7.5,  r: 12, nama: "Kotak bertindan tidak stabil", terangan: "Barang yang ditindan terlalu tinggi dan senget boleh jatuh menimpa pekerja." },
      { x: 48.9, y: 45.0, r: 10, nama: "Tangga rosak",             terangan: "Anak tangga yang patah boleh menyebabkan jatuh dari tempat tinggi. Jangan guna, laporkan dan tandakan rosak." },
      { x: 48.9, y: 87.5, r: 15, nama: "Tumpahan minyak",          terangan: "Tumpahan minyak licin dan mudah terbakar. Bersihkan dengan kit tumpahan dan tegakkan tong." },
      { x: 20.0, y: 76.7, r: 12, nama: "Bahan kimia tanpa label",  terangan: "Bekas kimia mesti berlabel, bertutup dan disimpan di tempat yang betul, bersama SDS." },
      { x: 82.2, y: 87.5, r: 13, nama: "Cara mengangkat salah",     terangan: "Membongkok dengan kaki lurus mencederakan belakang. Bengkokkan lutut dan kekalkan belakang lurus." }
    ]
  },
  {
    id: "pembinaan",
    nama: "Tapak Pembinaan",
    gambar: "assets/hazard/pembinaan.svg",
    bahaya: [
      { x: 88.9, y: 20.0, r: 12, nama: "Kerja di tempat tinggi tanpa abah-abah", terangan: "Bekerja di tempat tinggi tanpa abah-abah keselamatan atau pagar boleh menyebabkan jatuh. Pakai abah-abah penuh badan dan ikat pada titik sauh." },
      { x: 21.1, y: 46.7, r: 13, nama: "Perancah tidak lengkap dan senget", terangan: "Perancah mesti tegak, lengkap dengan palang silang dan papan pelantar, serta diperiksa oleh orang yang kompeten sebelum digunakan." },
      { x: 46.7, y: 44.2, r: 11, nama: "Beban tergantung di atas pekerja", terangan: "Jangan berdiri atau bekerja di bawah beban yang sedang diangkat kren. Kosongkan kawasan dan gunakan pemberi isyarat." },
      { x: 68.9, y: 66.7, r: 10, nama: "Tiada topi keselamatan", terangan: "Topi keselamatan wajib dipakai di tapak pembinaan untuk melindungi kepala daripada objek jatuh dan hentakan." },
      { x: 18.9, y: 89.2, r: 15, nama: "Lubang tanpa penutup atau pagar", terangan: "Lubang di tanah atau lantai mesti ditutup atau dipagar dan diberi tanda amaran supaya tiada orang terjatuh." },
      { x: 78.9, y: 92.1, r: 15, nama: "Kabel elektrik dalam lopak air", terangan: "Kabel dan soket elektrik dalam air boleh menyebabkan renjatan elektrik. Jauhkan dari air dan gunakan RCD/ELCB." }
    ]
  },
  {
    id: "dapur",
    nama: "Dapur / Kantin",
    gambar: "assets/hazard/dapur.svg",
    bahaya: [
      { x: 19.4, y: 38.3, r: 14, nama: "Kuali minyak tanpa pengawasan", terangan: "Minyak panas yang ditinggalkan boleh terbakar. Jangan tinggalkan dapur yang menyala. Tutup kuali yang terbakar; JANGAN siram dengan air." },
      { x: 41.7, y: 66.7, r: 11, nama: "Tong gas terlalu dekat dapur", terangan: "Tong gas mesti diletakkan tegak, jauh dari sumber haba, dan hos diperiksa supaya tiada kebocoran." },
      { x: 57.2, y: 46.2, r: 9, nama: "Pisau di hujung meja", terangan: "Pisau yang terjulur di tepi meja boleh jatuh dan mencederakan. Simpan di rak pisau atau letak jauh dari tepi." },
      { x: 71.7, y: 35.0, r: 10, nama: "Soket berlebihan dekat sinki", terangan: "Terlalu banyak palam pada satu soket dan berdekatan air boleh menyebabkan renjatan dan kebakaran." },
      { x: 87.8, y: 71.7, r: 13, nama: "Alat pemadam api dihalang", terangan: "Alat pemadam api mesti mudah dilihat dan dicapai. Jangan letak kotak atau barang di hadapannya." },
      { x: 48.9, y: 90.8, r: 16, nama: "Lantai basah tanpa papan tanda", terangan: "Lantai basah mesti diberi papan tanda amaran dan dilap segera supaya tiada orang tergelincir." }
    ]
  },
  {
    id: "bengkel",
    nama: "Bengkel / Kilang",
    gambar: "assets/hazard/bengkel.svg",
    bahaya: [
      { x: 17.8, y: 49.2, r: 13, nama: "Mesin tanpa pengadang", terangan: "Bahagian mesin yang bergerak seperti gear mesti ditutup dengan pengadang (guard) supaya tangan atau pakaian tidak tersangkut." },
      { x: 42.2, y: 63.3, r: 10, nama: "Tiada pelindung telinga", terangan: "Di kawasan bising, pelindung telinga wajib dipakai untuk mengelakkan kehilangan pendengaran akibat bising." },
      { x: 68.9, y: 40.8, r: 12, nama: "Mengisar tanpa cermin mata keselamatan", terangan: "Percikan dan serpihan semasa mengisar boleh mencederakan mata. Pakai cermin mata atau pelindung muka." },
      { x: 89.8, y: 47.3, r: 10, nama: "Silinder gas tidak diikat", terangan: "Silinder gas mesti diikat tegak dengan rantai atau pemegang supaya tidak tumbang dan bocor." },
      { x: 22.8, y: 88.3, r: 15, nama: "Laluan kecemasan dihalang", terangan: "Laluan kecemasan mesti sentiasa bebas daripada halangan supaya semua orang boleh keluar dengan selamat." },
      { x: 75.6, y: 83.3, r: 17, nama: "Merokok dekat bahan mudah terbakar", terangan: "Merokok berhampiran bahan mudah terbakar boleh menyebabkan kebakaran atau letupan. Merokok hanya di kawasan yang dibenarkan." }
    ]
  }
];
