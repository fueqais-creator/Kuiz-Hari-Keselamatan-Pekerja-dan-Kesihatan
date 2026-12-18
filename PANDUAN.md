# Panduan Kiosk Kuiz KKP – ABPM Wilayah Tengah

Aplikasi web untuk kiosk skrin sentuh menegak (Android 7.1.2, Chrome 116). Ia berjalan **tanpa internet** selepas dibuka sekali.

## Kandungan app
| Bahagian | Keterangan |
|---|---|
| Skrin Mula | "Sentuh untuk Mula". Tekan lama logo 3 saat untuk ke Admin. |
| Kategori peserta | **Dewasa** atau **Kanak-kanak**. |
| Nama | Peserta menaip nama menggunakan papan kekunci besar dalam app (wajib). |
| Kuiz KKP | 5 soalan rawak daripada 30 soalan (boleh diubah di Admin), dengan penerangan selepas setiap jawapan. |
| Hazard Hunt | 1 babak rawak daripada 5 (Pejabat, Stor/Gudang, Tapak Pembinaan, Dapur/Kantin, Bengkel/Kilang), 6 bahaya setiap satu. Ketik semua bahaya dalam had masa. |
| Kuiz Cilik (kanak-kanak) | 5 soalan rawak daripada 20 soalan bergambar, 3 pilihan jawapan, tanpa had masa. |
| Bomba Cilik (kanak-kanak) | Ketik 🔥 api yang muncul di tingkap bangunan dalam 45 saat. Ketik 🐱 atau 👦 akan menolak markah. |
| Roda Hadiah | Semua peserta memutar roda. Kategori roda (Emas/Perak/Gangsa) ikut peratus markah. Dewasa dan kanak-kanak **berkongsi 80 unit hadiah yang sama** (No. 1–11) dan ikut kategori yang sama. |
| Admin (PIN asal: **1234**) | Rekod, eksport CSV, hantar ke Google Sheets, stok hadiah, tetapan, alat koordinat. |

Kategori (boleh diubah di Admin → Tetapan):
- **Emas**: 100% (semua betul / semua bahaya dijumpai)
- **Perak**: 60% ke atas
- **Gangsa**: di bawah 60%
- **Bomba Cilik**: Emas jika ≥ 70% api dipadam, Perak jika ≥ 40%

Roda dewasa memaparkan **11 hadiah bernombor**. Hadiah yang dimenangi dipilih daripada kategori markah peserta (Emas = No. 7, 9, 10, 11 · Perak = No. 3, 6, 8 · Gangsa = No. 1, 2, 4, 5; boleh diubah di Admin → Hadiah). Jika hadiah dalam satu kategori habis, kategori lain digunakan. Jika semua hadiah habis, peserta mendapat mesej terima kasih.

---

## 1. Hos app (sekali sahaja)
App perlu dibuka melalui pautan **https** supaya ia boleh disimpan untuk kegunaan offline.

**Pilihan A: GitHub Pages**
1. Repo → *Settings* → *Pages*.
2. *Source*: **Deploy from a branch**. Pilih cawangan dan folder `/ (root)`, kemudian *Save*.
3. Pautan akan jadi seperti `https://<nama-akaun>.github.io/<nama-repo>/`.

> GitHub Pages untuk repo **private** memerlukan pelan berbayar (GitHub Pro). Jika repo kekal private, gunakan Pilihan B.

**Pilihan B: Netlify Drop (percuma, repo boleh kekal private)**
1. Daftar akaun Netlify percuma. Tanpa akaun, laman akan dipadam selepas sejam.
2. Muat turun repo sebagai ZIP dan ekstrak.
3. Buka https://app.netlify.com/drop, kemudian seret folder tersebut ke halaman itu.
4. Salin pautan https yang diberi.

## 2. Pasang di kiosk
1. Sambungkan kiosk ke **internet** (WiFi atau hotspot telefon).
2. Buka **Chrome** dan layari pautan app. Tunggu halaman siap dimuatkan.
3. Menu Chrome (⋮) → **Add to Home screen / Tambah ke skrin utama**.
4. Buka app daripada ikon **Kuiz KKP** di skrin utama.
5. **Uji tanpa internet:** matikan WiFi, tutup app, buka semula. Mainkan setiap cabaran sekali.

## 3. Kunci kiosk (supaya peserta tidak keluar dari app)
1. *Settings → Security → Screen pinning* → **On**.
2. Buka app, tekan butang **□ (Recent apps)**, kemudian ikon pin 📌 pada app.
3. Untuk keluar: tekan lama **◁ (Back)** dan **□** serentak.
4. *Settings → Display → Sleep* → pilih tempoh paling lama, supaya skrin tidak padam.

## 4. Sebelum acara: semak senarai
- [ ] Tukar **PIN Admin** (Admin → Tetapan).
- [ ] Semak senarai hadiah dan **stok** (Admin → Hadiah).
- [ ] Padam rekod ujian (Admin → Rekod → Padam semua rekod), **selepas** semua ujian selesai.
- [ ] Uji tanpa internet.
- [ ] **Jangan** "Clear data" Chrome atau nyahpasang app, kerana rekod akan hilang.
- [ ] Setiap akhir hari: Admin → Rekod → **Eksport CSV** (sandaran).

## 5. Google Sheets (rekod)
**Tetapan (sekali sahaja, kira-kira 10 minit):**
1. Buka https://sheets.new menggunakan akaun Google jabatan. Namakan fail, contohnya *Rekod Kuiz KKP 2026*.
2. *Extensions → Apps Script*. Padam kod sedia ada dan tampal kandungan fail [`apps-script/Code.gs`](apps-script/Code.gs). Tekan 💾 Save.
3. *Deploy → New deployment* → ⚙️ *Select type* → **Web app**.
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
4. Tekan *Deploy*, benarkan akses (*Authorize*), dan salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).
5. Di kiosk: Admin → Tetapan → tampal URL di **Pautan Web App**, kemudian **Simpan** dan **Uji sambungan**.

**Hantar rekod (selepas acara, bila ada internet):**
Admin → Rekod → **☁️ Hantar ke Google Sheets**. Rekod yang sudah dihantar ditanda ✅, jadi rekod tidak akan berganda walaupun butang ditekan lagi.

Dalam Google Sheet:
- Helaian **Rekod**: ID, Tarikh, Masa, Nama, Cabaran, Markah, Peratus, Kategori, Hadiah, Peranti, Kumpulan.
- Helaian **Ringkasan**: jumlah penyertaan, kategori, purata markah, hadiah dimenangi dan penyertaan ikut tarikh.

---

## 6. Menukar kandungan
| Apa | Fail |
|---|---|
| Soalan kuiz | `js/data-soalan.js` (dewasa) dan `js/data-soalan-kanak.js` (kanak-kanak): jawapan betul ditulis **pertama** dalam `pilihan`. |
| Hadiah (nama, kategori, stok asal, gambar) | `js/data-hadiah.js` + gambar dalam `assets/hadiah/`. Naikkan `HADIAH_VERSI` supaya kiosk menggantikan senarai lama. |
| Babak Hazard Hunt | `js/data-hazard.js` + gambar dalam `assets/hazard/` |

**Gambar Hazard Hunt baharu:**
1. Gambar **menegak**, nisbah 3:4 (contoh 1200×1600), saiz fail sebaiknya di bawah 500 KB.
2. Letak dalam `assets/hazard/` dan tambah babak dalam `js/data-hazard.js`.
3. Gunakan **Admin → Koordinat** untuk mendapat nilai `x` dan `y` setiap bahaya. `r` ialah saiz kawasan sentuh (cadangan 8–14).

**Selepas menukar sebarang fail:**
1. Tambah fail baharu ke senarai `FAIL` dalam `sw.js`.
2. Naikkan `VERSI` dalam `sw.js` (contoh `kkp-v1` → `kkp-v2`).
3. Buka app di kiosk semasa ada internet, kemudian Admin → Tetapan → **Muat semula app** (dua kali).

> Nota: Stok hadiah yang diubah di Admin disimpan dalam kiosk. Jika senarai hadiah dalam `data-hadiah.js` diubah, tekan **Set semula ke senarai asal** di Admin → Hadiah.
