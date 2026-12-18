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
  }
];
