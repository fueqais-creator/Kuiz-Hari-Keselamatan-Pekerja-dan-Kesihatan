/*
 * SENARAI HADIAH ASAL (CONTOH)
 * ----------------------------
 * Ini nilai permulaan sahaja. Nama dan stok boleh diubah di halaman Admin.
 * kategori: "emas" | "perak" | "gangsa"
 * no: nombor hadiah yang dipaparkan pada roda (pilihan)
 * kumpulan: "dewasa" | "kanak" (roda hadiah berasingan untuk kanak-kanak)
 * gambar: fail dalam assets/hadiah/ (PNG/JPG/SVG, sebaiknya segi empat sama, latar lutsinar)
 */
/* Tukar nombor ini setiap kali senarai hadiah ASAL diubah: kiosk akan menggantikan senarai lama secara automatik. */
var HADIAH_VERSI = 3;

var HADIAH_ASAL = [
  // ----- Dewasa: 11 hadiah bernombor. Kategori SEMENTARA: Emas 1-3, Perak 4-7, Gangsa 8-11 (boleh ubah di Admin) -----
  { id: "h1", no: 1, nama: "Tupperware Biru dan Kuning", kategori: "emas", kumpulan: "dewasa", stok: 7, gambar: "assets/hadiah/hadiah-1.svg" },
  { id: "h2", no: 2, nama: "Tupperware Hijau dan Pink", kategori: "emas", kumpulan: "dewasa", stok: 5, gambar: "assets/hadiah/hadiah-2.svg" },
  { id: "h3", no: 3, nama: "Botol Air", kategori: "emas", kumpulan: "dewasa", stok: 7, gambar: "assets/hadiah/hadiah-3.svg" },
  { id: "h4", no: 4, nama: "Bakul Baju", kategori: "perak", kumpulan: "dewasa", stok: 6, gambar: "assets/hadiah/hadiah-4.svg" },
  { id: "h5", no: 5, nama: "Cawan", kategori: "perak", kumpulan: "dewasa", stok: 17, gambar: "assets/hadiah/hadiah-5.svg" },
  { id: "h6", no: 6, nama: "Bekas Air", kategori: "perak", kumpulan: "dewasa", stok: 7, gambar: "assets/hadiah/hadiah-6.svg" },
  { id: "h7", no: 7, nama: "Payung", kategori: "perak", kumpulan: "dewasa", stok: 1, gambar: "assets/hadiah/hadiah-7.svg" },
  { id: "h8", no: 8, nama: "Flask Air", kategori: "gangsa", kumpulan: "dewasa", stok: 13, gambar: "assets/hadiah/hadiah-8.svg" },
  { id: "h9", no: 9, nama: "Bekas Kaca Segi Empat", kategori: "gangsa", kumpulan: "dewasa", stok: 4, gambar: "assets/hadiah/hadiah-9.svg" },
  { id: "h10", no: 10, nama: "Bekas Kaca Bulat Besar", kategori: "gangsa", kumpulan: "dewasa", stok: 6, gambar: "assets/hadiah/hadiah-10.svg" },
  { id: "h11", no: 11, nama: "Bekas Kaca Bulat Kecil", kategori: "gangsa", kumpulan: "dewasa", stok: 7, gambar: "assets/hadiah/hadiah-11.svg" },

  // ----- Kanak-kanak -----
  { id: "k-kereta-bomba", nama: "Kereta Bomba Mainan", kategori: "emas",   kumpulan: "kanak", stok: 10, gambar: "assets/hadiah/kereta-bomba.svg" },
  { id: "k-topi-bomba",   nama: "Topi Bomba",          kategori: "emas",   kumpulan: "kanak", stok: 10, gambar: "assets/hadiah/topi-bomba.svg" },
  { id: "k-buku-mewarna", nama: "Buku Mewarna",        kategori: "perak",  kumpulan: "kanak", stok: 20, gambar: "assets/hadiah/buku-mewarna.svg" },
  { id: "k-pensel-warna", nama: "Pensel Warna",        kategori: "perak",  kumpulan: "kanak", stok: 20, gambar: "assets/hadiah/pensel-warna.svg" },
  { id: "k-belon",        nama: "Belon",               kategori: "gangsa", kumpulan: "kanak", stok: 50, gambar: "assets/hadiah/belon.svg" },
  { id: "k-lencana",      nama: "Lencana Bomba Cilik", kategori: "gangsa", kumpulan: "kanak", stok: 50, gambar: "assets/hadiah/lencana.svg" }
];
