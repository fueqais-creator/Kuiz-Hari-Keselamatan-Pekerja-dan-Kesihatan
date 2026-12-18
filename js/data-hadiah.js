/*
 * SENARAI HADIAH ASAL (CONTOH)
 * ----------------------------
 * Ini nilai permulaan sahaja. Nama dan stok boleh diubah di halaman Admin.
 * kategori: "emas" | "perak" | "gangsa"
 * no: nombor hadiah yang dipaparkan pada roda (pilihan)
 * Dewasa dan kanak-kanak berkongsi senarai dan stok yang SAMA (jumlah 80 unit).
 * gambar: fail dalam assets/hadiah/ (PNG/JPG/SVG, sebaiknya segi empat sama, latar lutsinar)
 */
/* Tukar nombor ini setiap kali senarai hadiah ASAL diubah: kiosk akan menggantikan senarai lama secara automatik. */
var HADIAH_VERSI = 6;

var HADIAH_ASAL = [
  // ----- 11 hadiah bernombor (dewasa & kanak-kanak). Emas: 7, 9, 10, 11 · Perak: 3, 6, 8 · Gangsa: 1, 2, 4, 5 -----
  { id: "h1", no: 1, nama: "Tupperware Biru dan Kuning", kategori: "gangsa", stok: 7, gambar: "assets/hadiah/hadiah-1.webp" },
  { id: "h2", no: 2, nama: "Tupperware Hijau dan Pink", kategori: "gangsa", stok: 5, gambar: "assets/hadiah/hadiah-2.webp" },
  { id: "h3", no: 3, nama: "Botol Air", kategori: "perak", stok: 7, gambar: "assets/hadiah/hadiah-3.webp" },
  { id: "h4", no: 4, nama: "Bakul Baju", kategori: "gangsa", stok: 6, gambar: "assets/hadiah/hadiah-4.webp" },
  { id: "h5", no: 5, nama: "Cawan", kategori: "gangsa", stok: 17, gambar: "assets/hadiah/hadiah-5.webp" },
  { id: "h6", no: 6, nama: "Bekas Air", kategori: "perak", stok: 7, gambar: "assets/hadiah/hadiah-6.webp" },
  { id: "h7", no: 7, nama: "Payung", kategori: "emas", stok: 1, gambar: "assets/hadiah/hadiah-7.webp" },
  { id: "h8", no: 8, nama: "Flask Air", kategori: "perak", stok: 13, gambar: "assets/hadiah/hadiah-8.webp" },
  { id: "h9", no: 9, nama: "Bekas Kaca Segi Empat", kategori: "emas", stok: 4, gambar: "assets/hadiah/hadiah-9.webp" },
  { id: "h10", no: 10, nama: "Bekas Kaca Bulat Besar", kategori: "emas", stok: 6, gambar: "assets/hadiah/hadiah-10.webp" },
  { id: "h11", no: 11, nama: "Bekas Kaca Bulat Kecil", kategori: "emas", stok: 7, gambar: "assets/hadiah/hadiah-11.webp" }
];
