/*
 * SENARAI HADIAH ASAL (CONTOH)
 * ----------------------------
 * Ini nilai permulaan sahaja. Nama dan stok boleh diubah di halaman Admin.
 * kategori: "emas" | "perak" | "gangsa"
 * kumpulan: "dewasa" | "kanak" (roda hadiah berasingan untuk kanak-kanak)
 * gambar: fail dalam assets/hadiah/ (PNG/JPG/SVG, sebaiknya segi empat sama, latar lutsinar)
 */
/* Tukar nombor ini setiap kali senarai hadiah ASAL diubah: kiosk akan menggantikan senarai lama secara automatik. */
var HADIAH_VERSI = 2;

var HADIAH_ASAL = [
  // ----- Dewasa: 11 hadiah bernombor (Emas 1-3, Perak 4-7, Gangsa 8-11; boleh ubah di Admin) -----
  { id: "h1", nama: "1", kategori: "emas", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-1.svg" },
  { id: "h2", nama: "2", kategori: "emas", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-2.svg" },
  { id: "h3", nama: "3", kategori: "emas", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-3.svg" },
  { id: "h4", nama: "4", kategori: "perak", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-4.svg" },
  { id: "h5", nama: "5", kategori: "perak", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-5.svg" },
  { id: "h6", nama: "6", kategori: "perak", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-6.svg" },
  { id: "h7", nama: "7", kategori: "perak", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-7.svg" },
  { id: "h8", nama: "8", kategori: "gangsa", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-8.svg" },
  { id: "h9", nama: "9", kategori: "gangsa", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-9.svg" },
  { id: "h10", nama: "10", kategori: "gangsa", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-10.svg" },
  { id: "h11", nama: "11", kategori: "gangsa", kumpulan: "dewasa", stok: 10, gambar: "assets/hadiah/hadiah-11.svg" },

  // ----- Kanak-kanak -----
  { id: "k-kereta-bomba", nama: "Kereta Bomba Mainan", kategori: "emas",   kumpulan: "kanak", stok: 10, gambar: "assets/hadiah/kereta-bomba.svg" },
  { id: "k-topi-bomba",   nama: "Topi Bomba",          kategori: "emas",   kumpulan: "kanak", stok: 10, gambar: "assets/hadiah/topi-bomba.svg" },
  { id: "k-buku-mewarna", nama: "Buku Mewarna",        kategori: "perak",  kumpulan: "kanak", stok: 20, gambar: "assets/hadiah/buku-mewarna.svg" },
  { id: "k-pensel-warna", nama: "Pensel Warna",        kategori: "perak",  kumpulan: "kanak", stok: 20, gambar: "assets/hadiah/pensel-warna.svg" },
  { id: "k-belon",        nama: "Belon",               kategori: "gangsa", kumpulan: "kanak", stok: 50, gambar: "assets/hadiah/belon.svg" },
  { id: "k-lencana",      nama: "Lencana Bomba Cilik", kategori: "gangsa", kumpulan: "kanak", stok: 50, gambar: "assets/hadiah/lencana.svg" }
];
