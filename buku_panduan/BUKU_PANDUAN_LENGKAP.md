# 📘 BUKU PANDUAN LENGKAP
# SISTEM ABSENSI PERPUSTAKAAN DIGITAL
**Versi 1.0**

---

## 📋 DAFTAR ISI

1. [PENDAHULUAN](#1-pendahuluan)
   - [Deskripsi Sistem](#11-deskripsi-sistem)
   - [Fitur Utama](#12-fitur-utama)
   - [Persiapan](#13-persiapan)
2. [PANDUAN INSTALASI & SETUP](#2-panduan-instalasi--setup)
   - [Langkah 1: Setup Google Sheets](#langkah-1-setup-google-sheets)
   - [Langkah 2: Setup Google Apps Script (Backend)](#langkah-2-setup-google-apps-script-backend)
   - [Langkah 3: Deploy Web App](#langkah-3-deploy-web-app)
   - [Langkah 4: Konfigurasi Frontend](#langkah-4-konfigurasi-frontend)
   - [Langkah 5: Testing Sistem](#langkah-5-testing-sistem)
   - [Langkah 6: Hosting (Menyebarkan Website)](#langkah-6-hosting-menyebarkan-website)
3. [PANDUAN PENGGUNAAN](#3-panduan-penggunaan)
   - [Untuk Siswa (Pengunjung)](#31-untuk-siswa-pengunjung)
   - [Untuk Petugas Perpustakaan](#32-untuk-petugas-perpustakaan)
   - [Untuk Admin/Manajemen](#33-untuk-adminmanajemen)
4. [MAINTENANCE & TROUBLESHOOTING](#4-maintenance--troubleshooting)
   - [Pemeliharaan Data](#41-pemeliharaan-data)
   - [Masalah Umum & Solusi](#42-masalah-umum--solusi)
5. [LAMPIRAN](#5-lampiran)

---

## 1. PENDAHULUAN

### 1.1. Deskripsi Sistem
Sistem Absensi Perpustakaan ini adalah aplikasi berbasis web yang dirancang untuk mempermudah pencatatan kunjungan siswa ke perpustakaan. Sistem ini menggantikan buku tamu manual dengan sistem digital yang cepat, akurat, dan real-time.

Siswa cukup memasukkan Nomor Induk Siswa Nasional (NISN) mereka saat datang dan pulang. Sistem akan otomatis mendeteksi apakah siswa tersebut sedang MASUK atau KELUAR, serta menghitung durasi kunjungan secara otomatis.

### 1.2. Fitur Utama
*   **Smart Detection**: Otomatis mendeteksi status MASUK atau KELUAR tanpa perlu tombol tambahan.
*   **Real-time Database**: Data langsung tersimpan di Google Sheets yang bisa diakses kapan saja.
*   **Validasi Data**: Memastikan NISN terdaftar dan valid sebelum mencatat kehadiran.
*   **Laporan Otomatis**: Fitur untuk menghasilkan rekap kunjungan harian dan laporan bulanan beserta statistik durasi.
*   **Responsif**: Tampilan dapat diakses dengan baik melalui Komputer, Tablet, maupun HP.

### 1.3. Persiapan
Sebelum memulai instalasi, pastikan Anda memiliki:
1.  **Akun Google** (Gmail) aktif.
2.  **Browser** (Google Chrome, Firefox, atau Safari).
3.  **Data Siswa** (NISN dan Nama) dalam format Excel/CSV untuk diimpor.
4.  **Koneksi Internet** yang stabil.
5.  **Text Editor** sederhana (seperti Notepad, Sublime Text, atau VS Code) untuk mengedit sedikit kode.

---

## 2. PANDUAN INSTALASI & SETUP

Bagian ini menjelaskan cara membangun sistem ini dari nol sampai siap digunakan.

### Langkah 1: Setup Google Sheets
Google Sheets berfungsi sebagai database tempat menyimpan data siswa dan riwayat absensi.

1.  Buka [Google Sheets](https://sheets.google.com) dan buat **Spreadsheet Baru (Blank)**.
2.  Ubah nama spreadsheet (di pojok kiri atas) menjadi: **Absensi Perpustakaan**.
3.  **SETUP SHEET 1: Data Siswa**
    *   Ubah nama sheet "Sheet1" menjadi `DataSiswa` (Perhatikan huruf besar/kecil, tanpa spasi).
    *   Di sel **A1**, ketik: `NISN`
    *   Di sel **B1**, ketik: `Nama`
    *   Masukkan data siswa di bawahnya (mulai baris 2). Contoh:
        *   A2: `1234567890`, B2: `Ahmad Fauzi`
        *   A3: `0987654321`, B3: `Siti Nurhaliza`
    *   *Tips: Anda bisa copy-paste dari data Excel yang sudah ada.*

4.  **SETUP SHEET 2: Data Absensi**
    *   Klik tanda `+` di bawah untuk menambah sheet baru.
    *   Ubah namanya menjadi `DataAbsensiPerpus`.
    *   Isi Header (Baris 1):
        *   A1: `Timestamp`
        *   B1: `NISN`
        *   C1: `Nama`
        *   D1: `Status`

5.  **SETUP SHEET 3: Rekap Bulanan**
    *   Klik tanda `+` lagi untuk menambah sheet baru.
    *   Ubah namanya menjadi `RekapBulanan`.
    *   Isi Header (Baris 1):
        *   A1: `Tanggal`
        *   B1: `NISN`
        *   C1: `Waktu Masuk`
        *   D1: `Waktu Keluar`
        *   E1: `Durasi (menit)`

### Langkah 2: Setup Google Apps Script (Backend)
Google Apps Script berfungsi sebagai "otak" yang memproses data dari website ke Google Sheets.

1.  Di Google Sheets tadi, klik menu **Extensions** > **Apps Script**.
2.  Akan terbuka tab baru berisi editor kode.
3.  Hapus semua kode yang ada di file `Code.gs`.
4.  Copy seluruh isi kode dari file `google-apps-script.gs` yang ada di folder proyek ini.
5.  Paste ke dalam editor Apps Script.
6.  Klik ikon 💾 (Save) dan beri nama proyek: **Absensi Perpus Backend**.
7.  **Jalankan Setup Awal**:
    *   Di toolbar atas, pilih fungsi `setupSpreadsheet`.
    *   Klik tombol **Run** (▶).
    *   Akan muncul permintaan izin (**Authorization Required**).
    *   Klik **Review Permissions** > Pilih Akun Google > **Advanced** > **Go to Absensi Perpus Backend (unsafe)** > **Allow**.
    *   Tunggu hingga muncul pesan "Setup Selesai". Ini memastikan format Sheet Anda sudah benar.

### Langkah 3: Deploy Web App
Langkah ini akan membuat "alamat" agar website bisa mengirim data ke Google Sheets.

1.  Di editor Apps Script, klik tombol **Deploy** (biru, pojok kanan atas) > **New deployment**.
2.  Klik ikon roda gigi (Select type) > pilih **Web app**.
3.  Isi konfigurasi berikut dengan **SANGAT TELITI**:
    *   **Description**: `Versi 1.0`
    *   **Execute as**: `Me` (email anda)
    *   **Who has access**: `Anyone` (Siapa saja) -> **PENTING! Jangan salah pilih.**
4.  Klik **Deploy**.
5.  Akan muncul **Web App URL** (link panjang berawalan `https://script.google.com/...`).
6.  **COPY** URL tersebut dan simpan di Notepad. Anda akan membutuhkannya di langkah berikutnya.

### Langkah 4: Konfigurasi Frontend
Sekarang kita akan menyambungkan tampilan website (`index.html`) dengan backend yang baru saja dibuat.

1.  Buka file `script.js` di folder proyek Anda menggunakan Text Editor.
2.  Cari bagian paling atas:
    ```javascript
    const CONFIG = {
        // IMPORTANT: Ganti dengan URL Web App Google Apps Script Anda
        WEB_APP_URL: 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE',
    ```
3.  Hapus teks `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` dan ganti dengan URL Web App yang tadi Anda copy.
    *   Pastikan URL diapit tanda kutip `' '`.
    *   Contoh hasil: `WEB_APP_URL: 'https://script.google.com/macros/s/AKfy.../exec',`
4.  Simpan file `script.js` (Ctrl+S).

### Langkah 5: Testing Sistem
Sebelum digunakan oleh orang banyak, kita harus pastikan sistem berjalan lancar.

1.  Buka file `index.html` dengan browser (Chrome).
2.  Masukkan salah satu NISN yang ada di `DataSiswa` (contoh: `1234567890`).
3.  Klik **Catat Kehadiran**.
4.  Sistem harus menampilkan pesan sukses **"🟢 Masuk Tercatat!"**.
5.  Cek di Google Sheets (sheet `DataAbsensiPerpus`), pastikan data baru muncul.
6.  Coba masukkan NISN yang sama sekali lagi.
7.  Sistem harus menampilkan pesan **"🔴 Keluar Tercatat!"**.

### Langkah 6: Hosting (Menyebarkan Website)
Agar bisa diakses dari HP atau komputer lain tanpa perlu copy file, website perlu di-online-kan.
Cara termudah dan gratis adalah menggunakan **GitHub Pages** atau **Netlify**.

**Cara Cepat dengan Netlify (Drag & Drop):**
1.  Buka [Netlify Drop](https://app.netlify.com/drop).
2.  Tarik (drag) folder proyek `absen-perpus-busora` ke area yang disediakan di browser.
3.  Tunggu upload selesai.
4.  Website Anda sudah online! Anda akan mendapatkan link website (contoh: `random-name.netlify.app`).

---

## 3. PANDUAN PENGGUNAAN

### 3.1. Untuk Siswa (Pengunjung)
Siswa tidak perlu login. Langkah penggunaannya sangat sederhana:

1.  **Buka Website**: Akses link website absensi yang telah disediakan (bisa lewat scan QR Code).
2.  **Input NISN**: Ketik Nomor Induk Siswa Nasional (NISN) Anda pada kolom yang tersedia.
3.  **Submit**: Tekan tombol "Catat Kehadiran" atau Enter.
4.  **Konfirmasi**:
    *   Jika Anda baru datang, layar akan hijau bertuliskan **"Masuk Tercatat"**.
    *   Jika Anda mau pulang, layar akan merah bertuliskan **"Keluar Tercatat"**.
    *   Pastikan Nama yang muncul adalah nama Anda.

### 3.2. Untuk Petugas Perpustakaan
Petugas memiliki kontrol penuh melalui Google Sheets.

**A. Menambah Data Siswa Baru**
1.  Buka Google Sheets Absensi.
2.  Masuk ke sheet `DataSiswa`.
3.  Tambahkan NISN dan Nama di baris paling bawah. Data akan langsung dikenali sistem.

**B. Melihat Siapa yang Sedang di Perpustakaan**
1.  Lihat sheet `DataAbsensiPerpus`.
2.  Data terbaru ada di paling bawah.
3.  Status "MASUK" berarti siswa tersebut baru saja tap-in.

**C. Membuat Laporan Bulanan**
1.  Di Google Sheets, lihat menu di bagian atas (sebelah Help), ada menu baru bernama **"📚 Absensi Perpustakaan"**.
2.  Klik **"📈 Generate Laporan Bulanan"**.
3.  Masukkan bulan dan tahun (contoh: `12/2025`).
4.  Tunggu sebentar, sistem akan membuat sheet baru (misal: `Laporan_Desember_2025`) yang berisi rekap total kunjungan dan durasi per siswa.

### 3.3. Untuk Admin/Manajemen
Admin bertanggung jawab atas keamanan dan backup data.

1.  **Backup Data**: Lakukan _File > Download > Microsoft Excel_ setiap akhir bulan sebagai arsip offline.
2.  **Keamanan**: Jangan bagikan akses edit Google Sheets kepada siswa. Siswa hanya butuh link website-nya saja.

---

## 4. MAINTENANCE & TROUBLESHOOTING

### 4.1. Pemeliharaan Data
*   **Sheet Penuh**: Google Sheets bisa menampung jutaan baris, tapi performa bisa melambat jika sudah puluhan ribu. Jika sheet `DataAbsensiPerpus` sudah sangat banyak, Anda bisa memindahkan data lama ke file Spreadsheet lain (Arsip), lalu hapus baris-baris lama di file utama agar sistem tetap cepat.

### 4.2. Masalah Umum & Solusi

**Q: Website menampilkan error "NISN tidak terdaftar".**
**A:** Cek sheet `DataSiswa`. Pastikan NISN siswa tersebut sudah ada di sana dan formatnya benar (angka, tidak pakai spasi).

**Q: Website loading terus saat submit.**
**A:** Cek koneksi internet. Jika internet lancar, kemungkinan URL Web App di `script.js` salah, atau kuota eksekusi Google Apps Script (sangat jarang terjadi) habis.

**Q: Data tidak masuk ke Google Sheet.**
**A:**
1. Pastikan saat Deploy Web App, bagian "Who has access" dipilih "Anyone". Jika dipilih "Me" atau "Anyone with Google Account", sistem tidak akan jalan untuk siswa publik.
2. Coba Deploy ulang (Manage Deployments > Edit > New Version) jika Anda habis mengedit kode Apps Script.

**Q: Status siswa salah (Harusnya Keluar tapi tercatat Masuk).**
**A:** Ini terjadi jika siswa lupa absen pulang kemarin. Sistem melihat status terakhir "Masuk", jadi tap berikutnya dianggap "Keluar". Petugas bisa memperbaiki manual di sheet `DataAbsensiPerpus` dengan menghapus/mengedit baris status terakhir siswa tersebut.

---

## 5. LAMPIRAN

**Daftar File Sistem:**
*   `index.html`: File tampilan utama website.
*   `styles.css`: File desain/gaya tampilan.
*   `script.js`: Kode logika frontend website.
*   `google-apps-script.gs`: Kode backend untuk Google Spreadsheet.

---
*Dibuat untuk Manajemen Perpustakaan Sekolah*
*Desember 2025*
