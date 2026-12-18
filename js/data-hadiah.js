/*
 * SENARAI HADIAH ASAL (CONTOH)
 * ----------------------------
 * Ini nilai permulaan sahaja. Nama dan stok boleh diubah di halaman Admin.
 * kategori: "emas" | "perak" | "gangsa"
 * kumpulan: "dewasa" | "kanak" (roda hadiah berasingan untuk kanak-kanak)
 * gambar: fail dalam assets/hadiah/ (PNG/JPG/SVG, sebaiknya segi empat sama, latar lutsinar)
 */
var HADIAH_ASAL = [
  { id: "botol-air",     nama: "Botol Air",      kategori: "emas",   kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/botol-air.svg" },
  { id: "bekas-makanan", nama: "Bekas Makanan",  kategori: "emas",   kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/bekas-makanan.svg" },
  { id: "payung",        nama: "Payung",         kategori: "emas",   kumpulan: "dewasa", stok: 5,  gambar: "assets/hadiah/payung.svg" },
  { id: "mug",           nama: "Mug",            kategori: "perak",  kumpulan: "dewasa", stok: 20, gambar: "assets/hadiah/mug.svg" },
  { id: "beg-kain",      nama: "Beg Kain",       kategori: "perak",  kumpulan: "dewasa", stok: 20, gambar: "assets/hadiah/beg-kain.svg" },
  { id: "topi",          nama: "Topi",           kategori: "perak",  kumpulan: "dewasa", stok: 15, gambar: "assets/hadiah/topi.svg" },
  { id: "pen",           nama: "Pen",            kategori: "gangsa", kumpulan: "dewasa", stok: 50, gambar: "assets/hadiah/pen.svg" },
  { id: "rantai-kunci",  nama: "Rantai Kunci",   kategori: "gangsa", kumpulan: "dewasa", stok: 50, gambar: "assets/hadiah/rantai-kunci.svg" },
  { id: "pelekat",       nama: "Pelekat",        kategori: "gangsa", kumpulan: "dewasa", stok: 50, gambar: "assets/hadiah/pelekat.svg" },

  // ----- Kanak-kanak -----
  { id: "k-kereta-bomba", nama: "Kereta Bomba Mainan", kategori: "emas",   kumpulan: "kanak", stok: 10, gambar: "assets/hadiah/kereta-bomba.svg" },
  { id: "k-topi-bomba",   nama: "Topi Bomba",          kategori: "emas",   kumpulan: "kanak", stok: 10, gambar: "assets/hadiah/topi-bomba.svg" },
  { id: "k-buku-mewarna", nama: "Buku Mewarna",        kategori: "perak",  kumpulan: "kanak", stok: 20, gambar: "assets/hadiah/buku-mewarna.svg" },
  { id: "k-pensel-warna", nama: "Pensel Warna",        kategori: "perak",  kumpulan: "kanak", stok: 20, gambar: "assets/hadiah/pensel-warna.svg" },
  { id: "k-belon",        nama: "Belon",               kategori: "gangsa", kumpulan: "kanak", stok: 50, gambar: "assets/hadiah/belon.svg" },
  { id: "k-lencana",      nama: "Lencana Bomba Cilik", kategori: "gangsa", kumpulan: "kanak", stok: 50, gambar: "assets/hadiah/lencana.svg" }
];
