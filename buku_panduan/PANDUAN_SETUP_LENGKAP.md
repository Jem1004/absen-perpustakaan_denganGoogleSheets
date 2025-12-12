# 📚 Panduan Setup Lengkap - Sistem Absensi Perpustakaan

## 📖 Daftar Isi

1. [Persiapan](#1-persiapan)
2. [Setup Google Sheets](#2-setup-google-sheets)
3. [Setup Google Apps Script](#3-setup-google-apps-script)
4. [Deploy Web App](#4-deploy-web-app)
5. [Konfigurasi Frontend](#5-konfigurasi-frontend)
6. [Testing Lokal](#6-testing-lokal)
7. [Deploy ke Hosting](#7-deploy-ke-hosting)
8. [Testing Production](#8-testing-production)
9. [Maintenance & Monitoring](#9-maintenance--monitoring)
10. [Troubleshooting](#10-troubleshooting)

---

## 🎯 Overview Sistem

Sistem absensi perpustakaan berbasis web yang memungkinkan siswa mencatat kehadiran (MASUK/KELUAR) hanya dengan memasukkan NISN. Sistem otomatis mendeteksi status dan menyimpan data real-time ke Google Sheets.

### **Fitur Utama:**
- ✅ Input tunggal NISN (tanpa pilih MASUK/KELUAR)
- ✅ Deteksi status otomatis
- ✅ Validasi NISN terdaftar
- ✅ Tampilan nama siswa
- ✅ Penyimpanan real-time ke Google Sheets
- ✅ Dashboard rekap otomatis
- ✅ Desain modern & responsive

### **Teknologi:**
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Google Apps Script
- **Database**: Google Sheets
- **Hosting**: GitHub Pages / Netlify / Vercel

### **Estimasi Waktu Setup:**
- Setup awal: **2-3 jam**
- Testing: **1 jam**
- **Total: 3-4 jam**

---

## 1. Persiapan

### 1.1. Yang Anda Butuhkan

**Akun & Tools:**
- ✅ Akun Google (untuk Google Sheets & Apps Script)
- ✅ Browser modern (Chrome, Firefox, Safari, Edge)
- ✅ Text editor (VS Code, Sublime, Notepad++, atau lainnya)
- ✅ Akun GitHub/Netlify/Vercel (untuk hosting - gratis)

**Data yang Perlu Disiapkan:**
- ✅ **Data siswa** dalam format Excel/CSV:
  ```
  NISN,Nama
  1234567890,Ahmad Fauzi
  0987654321,Siti Nurhaliza
  1111111111,Budi Santoso
  ```
- ✅ Minimal 5-10 data siswa untuk testing

**File Proyek:**
- ✅ Download/clone semua file dari folder `absen-perpus-busora`
- ✅ Pastikan ada file:
  - `index.html`
  - `styles.css`
  - `script.js`
  - `google-apps-script.gs`
  - `test.html`

### 1.2. Checklist Persiapan

```
☐ Akun Google sudah login
☐ Data siswa sudah disiapkan (Excel/CSV)
☐ File proyek sudah didownload
☐ Browser sudah dibuka
☐ Text editor sudah dibuka
☐ Koneksi internet stabil
```

---

## 2. Setup Google Sheets

### 2.1. Buat Google Sheets Baru

1. **Buka Google Sheets**
   ```
   https://sheets.google.com
   ```

2. **Buat Spreadsheet Baru**
   - Klik **"Blank"** atau **"+ Blank spreadsheet"**
   - Tunggu spreadsheet terbuka

3. **Rename Spreadsheet**
   - Klik "Untitled spreadsheet" di pojok kiri atas
   - Ketik: **"Absensi Perpustakaan"**
   - Tekan Enter

### 2.2. Buat Sheet: DataSiswa

**Sheet ini untuk menyimpan master data siswa (NISN dan Nama)**

1. **Rename Sheet1**
   - Klik kanan pada tab "Sheet1" di bagian bawah
   - Pilih **"Rename"**
   - Ketik: **`DataSiswa`** (persis seperti ini, case-sensitive!)
   - Tekan Enter

2. **Setup Header**
   - Klik cell **A1**, ketik: `NISN`
   - Klik cell **B1**, ketik: `Nama`

3. **Format Header**
   - Select cell A1:B1 (drag dari A1 ke B1)
   - Klik **Format** → **Text** → **Bold** (atau Ctrl+B)
   - Klik **Fill color** (ikon ember cat) → Pilih warna hijau terang (#00d4aa atau custom)
   - Klik **Text color** (ikon A) → Pilih putih

4. **Freeze Header Row**
   - Klik **View** → **Freeze** → **1 row**

5. **Set Column Width**
   - Klik header kolom **A** (NISN)
   - Drag border kanan sampai lebar ~120px
   - Klik header kolom **B** (Nama)
   - Drag border kanan sampai lebar ~200px

6. **Isi Data Siswa**
   
   **Opsi A: Input Manual**
   ```
   Mulai dari A2, ketik data siswa:
   
   A2: 1234567890    B2: Ahmad Fauzi
   A3: 0987654321    B3: Siti Nurhaliza
   A4: 1111111111    B4: Budi Santoso
   A5: 2222222222    B5: Dewi Lestari
   A6: 3333333333    B6: Eko Prasetyo
   ```

   **Opsi B: Import dari Excel/CSV**
   ```
   1. Siapkan file Excel/CSV dengan format:
      NISN,Nama
      1234567890,Ahmad Fauzi
      0987654321,Siti Nurhaliza
      
   2. Di Google Sheets:
      - File → Import
      - Upload file
      - Import location: "Replace data at selected cell"
      - Select cell: A1
      - Click Import
   ```

   **Opsi C: Copy-Paste**
   ```
   1. Copy data dari Excel/sistem lain
   2. Klik cell A2
   3. Paste (Ctrl+V)
   ```

7. **Validasi Data**
   - Pastikan NISN hanya angka (tidak ada huruf/spasi)
   - Pastikan tidak ada NISN duplikat
   - Pastikan nama tidak kosong

### 2.3. Buat Sheet: DataAbsensiPerpus

**Sheet ini untuk menyimpan data absensi real-time**

1. **Buat Sheet Baru**
   - Klik tombol **"+"** di bagian bawah (sebelah tab DataSiswa)
   - Akan muncul "Sheet2"

2. **Rename Sheet**
   - Klik kanan pada tab "Sheet2"
   - Pilih **"Rename"**
   - Ketik: **`DataAbsensiPerpus`** (persis seperti ini!)
   - Tekan Enter

3. **Setup Header**
   - A1: `Timestamp`
   - B1: `NISN`
   - C1: `Nama`
   - D1: `Status`

4. **Format Header**
   - Select A1:D1
   - Bold (Ctrl+B)
   - Fill color: Ungu (#667eea)
   - Text color: Putih

5. **Freeze Header**
   - View → Freeze → 1 row

6. **Set Column Width**
   - Kolom A (Timestamp): ~180px
   - Kolom B (NISN): ~120px
   - Kolom C (Nama): ~200px
   - Kolom D (Status): ~100px

7. **Format Kolom Timestamp**
   - Klik header kolom **A**
   - Format → Number → Date time
   - Atau custom format: `dd/mm/yyyy hh:mm:ss`

### 2.4. Buat Sheet: RekapBulanan

**Sheet ini untuk rekap harian/bulanan (opsional, bisa diisi nanti)**

1. **Buat Sheet Baru**
   - Klik tombol **"+"**

2. **Rename**
   - Rename menjadi: **`RekapBulanan`**

3. **Setup Header**
   - A1: `Tanggal`
   - B1: `NISN`
   - C1: `Nama`
   - D1: `Waktu Masuk`
   - E1: `Waktu Keluar`
   - F1: `Durasi (menit)`

4. **Format Header**
   - Select A1:F1
   - Bold
   - Fill color: Ungu gelap (#764ba2)
   - Text color: Putih

5. **Freeze Header**
   - View → Freeze → 1 row

6. **Set Column Width**
   - A: ~120px
   - B: ~120px
   - C: ~200px
   - D: ~150px
   - E: ~150px
   - F: ~120px

### 2.5. Atur Urutan Sheet

Susun sheet dari kiri ke kanan:
1. **DataSiswa** (paling kiri)
2. **DataAbsensiPerpus** (tengah)
3. **RekapBulanan** (paling kanan)

Drag & drop tab sheet untuk mengatur urutan.

### 2.6. Protect Sheets (Opsional tapi Recommended)

**Protect header agar tidak terhapus:**

1. **Protect DataSiswa Header**
   - Select row 1 (klik angka 1 di kiri)
   - Data → Protect sheets and ranges
   - Description: "Header DataSiswa"
   - Set permissions: "Show a warning when editing this range"
   - Done

2. **Ulangi untuk sheet lain**

### 2.7. Copy URL Google Sheets

- Klik **Share** di pojok kanan atas
- Click **Copy link**
- Simpan URL ini (akan digunakan nanti)
- Format URL: `https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit`

**✅ Checklist Sheet Setup:**
```
☐ Sheet DataSiswa dibuat dengan header NISN | Nama
☐ Data siswa sudah diisi (minimal 5 siswa)
☐ Sheet DataAbsensiPerpus dibuat dengan header lengkap
☐ Sheet RekapBulanan dibuat
☐ Semua header sudah diformat (bold, warna, freeze)
☐ URL Google Sheets sudah dicopy
```

---

## 3. Setup Google Apps Script

### 3.1. Buka Apps Script Editor

1. **Di Google Sheets yang sudah dibuat:**
   - Klik menu **Extensions** (di menu bar atas)
   - Pilih **Apps Script**
   - Akan terbuka tab baru dengan Apps Script editor

2. **Tunggu Editor Terbuka**
   - Anda akan melihat file `Code.gs` dengan kode default
   - Ada function `myFunction()` yang bisa dihapus

### 3.2. Copy Kode Backend

1. **Buka File `google-apps-script.gs`**
   - Buka file ini di text editor Anda
   - Select All (Ctrl+A)
   - Copy (Ctrl+C)

2. **Hapus Kode Default di Apps Script**
   - Di Apps Script editor, select semua kode yang ada
   - Delete

3. **Paste Kode Baru**
   - Paste (Ctrl+V) kode dari `google-apps-script.gs`
   - Pastikan semua kode ter-paste dengan benar

### 3.3. Save Project

1. **Rename Project**
   - Klik "Untitled project" di pojok kiri atas
   - Ketik: **"Absensi Perpustakaan Backend"**
   - Tekan Enter

2. **Save**
   - Klik ikon **Save** (💾) atau Ctrl+S
   - Tunggu sampai muncul "Saved"

### 3.4. Setup Spreadsheet (Auto-Create Sheets)

**Opsional: Jika Anda belum setup manual di step 2, bisa pakai function ini**

1. **Pilih Function**
   - Di dropdown function (di toolbar), pilih **`setupSpreadsheet`**

2. **Run Function**
   - Klik tombol **Run** (▶️)

3. **Authorize**
   - Akan muncul dialog: "Authorization required"
   - Klik **Review Permissions**
   - Pilih akun Google Anda
   - Akan muncul warning "Google hasn't verified this app"
   - Klik **Advanced**
   - Klik **Go to Absensi Perpustakaan Backend (unsafe)**
   - Klik **Allow**

4. **Tunggu Execution**
   - Lihat di bagian bawah "Execution log"
   - Tunggu sampai selesai
   - Akan muncul alert: "Setup Selesai!"

5. **Cek Google Sheets**
   - Kembali ke tab Google Sheets
   - Refresh (F5)
   - Cek apakah sheet sudah dibuat/diupdate

### 3.5. Test Function

1. **Test Absensi**
   - Pilih function: **`testAbsensi`**
   - Klik **Run**
   - Lihat Execution log di bagian bawah
   - Seharusnya muncul: "Testing with NISN: 1234567890"

2. **Cek Google Sheets**
   - Buka sheet **DataAbsensiPerpus**
   - Seharusnya ada data baru:
     ```
     Timestamp: [waktu sekarang]
     NISN: 1234567890
     Nama: Ahmad Fauzi (atau nama dari DataSiswa)
     Status: MASUK
     ```

3. **Test Lagi**
   - Run `testAbsensi` lagi
   - Seharusnya status jadi **KELUAR**

**✅ Jika test berhasil, Apps Script sudah berfungsi!**

### 3.6. Troubleshooting Apps Script

**Jika ada error:**

1. **Cek Execution Log**
   - Klik **View** → **Logs** atau **Execution log**
   - Baca error message

2. **Common Errors:**

   **Error: "Cannot find sheet DataSiswa"**
   ```
   Solusi:
   - Pastikan nama sheet persis "DataSiswa" (case-sensitive)
   - Atau run setupSpreadsheet() untuk auto-create
   ```

   **Error: "NISN tidak terdaftar"**
   ```
   Solusi:
   - Pastikan NISN 1234567890 ada di sheet DataSiswa
   - Atau ganti testNisn di function testAbsensi dengan NISN yang ada
   ```

   **Error: "Permission denied"**
   ```
   Solusi:
   - Re-authorize: Run → Clear all authorizations
   - Run function lagi dan authorize ulang
   ```

**✅ Checklist Apps Script:**
```
☐ Apps Script editor terbuka
☐ Kode dari google-apps-script.gs sudah di-paste
☐ Project sudah di-save
☐ Authorization sudah dilakukan
☐ setupSpreadsheet() berhasil dijalankan (opsional)
☐ testAbsensi() berhasil dan data masuk ke sheet
```

---

## 4. Deploy Web App

### 4.1. Deploy sebagai Web App

1. **Klik Deploy**
   - Di Apps Script editor, klik tombol **Deploy** (di pojok kanan atas)
   - Pilih **New deployment**

2. **Select Type**
   - Klik ikon **⚙️ (gear)** di sebelah "Select type"
   - Pilih **Web app**

3. **Konfigurasi Deployment**
   
   **Description:**
   ```
   Initial deployment - v1.0
   ```

   **Execute as:**
   ```
   Me ([email Anda])
   ```
   ⚠️ **PENTING: Harus "Me"!**

   **Who has access:**
   ```
   Anyone
   ```
   ⚠️ **PENTING: Harus "Anyone"!**

4. **Deploy**
   - Klik tombol **Deploy**
   - Jika diminta authorize lagi, klik **Authorize access**
   - Pilih akun Google
   - Klik **Allow**

5. **Copy Web App URL**
   - Setelah deploy berhasil, akan muncul dialog dengan **Web app URL**
   - URL format: `https://script.google.com/macros/s/AKfycby.../exec`
   - **COPY URL INI!** (sangat penting!)
   - Simpan di notepad/text editor

6. **Test Web App URL**
   - Buka URL di browser baru
   - Seharusnya muncul halaman test sederhana
   - Masukkan NISN test (contoh: 1234567890)
   - Klik "Submit Test"
   - Seharusnya muncul response JSON dengan data absensi

### 4.2. Troubleshooting Deploy

**Error: "Authorization required"**
```
Solusi:
- Pastikan "Execute as" = Me
- Re-authorize jika diminta
```

**Error: "Access denied"**
```
Solusi:
- Pastikan "Who has access" = Anyone
- Bukan "Only myself"!
```

**URL tidak bisa diakses:**
```
Solusi:
- Tunggu 1-2 menit setelah deploy
- Clear browser cache
- Coba di incognito/private window
```

**✅ Checklist Deploy:**
```
☐ Web App berhasil di-deploy
☐ Web App URL sudah di-copy
☐ URL bisa diakses di browser
☐ Test page muncul
☐ Submit test berhasil
☐ Data masuk ke Google Sheets
```

---

## 5. Konfigurasi Frontend

### 5.1. Edit File script.js

1. **Buka File `script.js`**
   - Buka di text editor Anda
   - Cari baris ke-8 (atau sekitar line 8)

2. **Cari Konfigurasi URL**
   ```javascript
   const CONFIG = {
       WEB_APP_URL: 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE',
       ...
   ```

3. **Ganti URL**
   - Ganti `'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE'`
   - Dengan URL yang Anda copy dari step 4.1.5
   - Contoh:
   ```javascript
   const CONFIG = {
       WEB_APP_URL: 'https://script.google.com/macros/s/AKfycby123abc.../exec',
       REQUEST_TIMEOUT: 10000,
       MESSAGE_DISPLAY_DURATION: 5000
   };
   ```

4. **Save File**
   - Save (Ctrl+S)

### 5.2. Edit File test.html (Opsional)

Jika Anda ingin test di `test.html`:

1. **Buka `test.html`**
2. **Cari baris ~270** (atau search "WEB_APP_URL")
3. **Ganti URL** sama seperti di script.js
4. **Save**

### 5.3. Verifikasi File

Pastikan file-file ini ada di folder yang sama:
```
absen-perpus-busora/
├── index.html          ✅
├── styles.css          ✅
├── script.js           ✅ (sudah diupdate URL)
├── test.html           ✅ (opsional)
└── ...
```

**✅ Checklist Frontend:**
```
☐ script.js sudah diedit
☐ WEB_APP_URL sudah diganti dengan URL yang benar
☐ File sudah di-save
☐ test.html juga sudah diupdate (opsional)
```

---

## 6. Testing Lokal

### 6.1. Test dengan test.html

1. **Buka test.html di Browser**
   - Double-click file `test.html`
   - Atau klik kanan → Open with → Browser

2. **Cek Konfigurasi Status**
   - Di bagian "Konfigurasi", seharusnya ada badge hijau: **"Configured"**
   - Jika merah "Not Configured", berarti URL belum diupdate

3. **Run Test 1: NISN Baru**
   - Input NISN: `1234567890` (atau NISN yang ada di DataSiswa)
   - Klik **"Run Test"**
   - Expected result:
     ```json
     {
       "success": true,
       "nisn": "1234567890",
       "nama": "Ahmad Fauzi",
       "status": "MASUK",
       "timestamp": "2025-12-11T...",
       "message": "Absensi MASUK berhasil dicatat"
     }
     ```

4. **Run Test 2: NISN Sama (KELUAR)**
   - Input NISN yang sama: `1234567890`
   - Klik **"Run Test"**
   - Expected: Status jadi **"KELUAR"**

5. **Run Test 3: NISN Sama Lagi (MASUK)**
   - Input lagi: `1234567890`
   - Expected: Status jadi **"MASUK"** lagi

6. **Run Test 4: NISN Kosong**
   - Kosongkan input
   - Klik **"Run Test"**
   - Expected: Error "NISN tidak boleh kosong"

7. **Run Test 5: NISN dengan Huruf**
   - Input: `ABC123`
   - Expected: Error "NISN hanya boleh berisi angka"

8. **Run Test 6: Multiple NISN**
   - Klik **"Run Multiple Test"**
   - Expected: 3 NISN ditest berurutan

9. **Cek Google Sheets**
   - Buka sheet **DataAbsensiPerpus**
   - Seharusnya ada semua data test
   - Cek timestamp, NISN, nama, dan status

### 6.2. Test dengan index.html

1. **Buka index.html di Browser**
   - Double-click `index.html`

2. **Lihat Interface**
   - Seharusnya tampil interface modern dengan gradient purple
   - Ada form input NISN
   - Ada tombol "Catat Kehadiran"

3. **Test Submit**
   - Masukkan NISN: `1234567890`
   - Klik **"Catat Kehadiran"**
   - Tunggu loading
   - Seharusnya muncul pesan sukses:
     ```
     🟢 Masuk Tercatat!
     Nama: Ahmad Fauzi
     NISN: 1234567890
     Status: Masuk
     Waktu: [timestamp]
     ```

4. **Test Lagi**
   - Submit NISN yang sama
   - Seharusnya jadi: 🔴 Keluar Tercatat!

5. **Test Error**
   - Submit NISN yang tidak ada di DataSiswa
   - Seharusnya error: "NISN tidak terdaftar"

### 6.3. Test di Mobile (Lokal)

**Untuk test responsive di mobile:**

1. **Buka Developer Tools**
   - Chrome: F12 atau Ctrl+Shift+I
   - Klik icon **Toggle device toolbar** (📱)

2. **Pilih Device**
   - iPhone 12 Pro
   - Samsung Galaxy S20
   - iPad
   - Atau custom size

3. **Test Interface**
   - Cek apakah tampilan responsive
   - Cek apakah tombol bisa diklik
   - Cek keyboard numeric muncul saat input NISN

4. **Test Submit**
   - Test submit dari mobile view
   - Cek feedback message

### 6.4. Troubleshooting Testing

**Tidak ada response / loading terus:**
```
Solusi:
1. Cek console browser (F12 → Console)
2. Lihat error message
3. Kemungkinan:
   - URL salah
   - CORS error (cek "Who has access" di deploy)
   - Internet connection issue
```

**Error: "URL belum dikonfigurasi":**
```
Solusi:
- Edit script.js
- Ganti WEB_APP_URL dengan URL yang benar
- Save dan refresh browser (Ctrl+Shift+R)
```

**Error: "NISN tidak terdaftar" padahal ada:**
```
Solusi:
- Cek NISN di sheet DataSiswa
- Pastikan tidak ada spasi
- Pastikan format angka, bukan text
```

**✅ Checklist Testing Lokal:**
```
☐ test.html bisa dibuka dan berfungsi
☐ Semua 6 test case passed
☐ index.html tampil dengan baik
☐ Submit NISN berhasil
☐ Pesan sukses muncul dengan nama
☐ Data masuk ke Google Sheets
☐ Test di mobile view berhasil
```

---

## 7. Deploy ke Hosting

Pilih salah satu opsi hosting (semua gratis):

### 7.1. Opsi A: GitHub Pages

**Kelebihan:** Gratis, version control, mudah update  
**Kekurangan:** Repo harus public (kecuali pakai GitHub Pro)

**Langkah:**

1. **Install Git** (jika belum)
   - Download dari: https://git-scm.com
   - Install dengan default settings

2. **Buat Repository GitHub**
   - Buka: https://github.com
   - Login/Sign up
   - Klik **"New repository"** (tombol hijau)
   - Repository name: `absen-perpus-busora`
   - Description: `Sistem Absensi Perpustakaan`
   - Public
   - Jangan centang "Initialize with README"
   - Klik **"Create repository"**

3. **Initialize Git di Folder Lokal**
   ```bash
   # Buka terminal/command prompt
   # Navigate ke folder proyek
   cd /path/to/absen-perpus-busora
   
   # Initialize git
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial commit - Sistem Absensi Perpustakaan v1.0"
   
   # Add remote
   git remote add origin https://github.com/USERNAME/absen-perpus-busora.git
   # Ganti USERNAME dengan username GitHub Anda
   
   # Push
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**
   - Di repository GitHub, klik **Settings**
   - Scroll ke bagian **Pages** (di sidebar kiri)
   - Source: **Deploy from a branch**
   - Branch: **main** / **root**
   - Klik **Save**

5. **Tunggu Deploy**
   - Tunggu 1-2 menit
   - Refresh halaman
   - Akan muncul URL: `https://USERNAME.github.io/absen-perpus-busora/`

6. **Test URL**
   - Buka URL di browser
   - Test submit NISN

### 7.2. Opsi B: Netlify

**Kelebihan:** Paling mudah, drag & drop, auto SSL  
**Kekurangan:** Limit bandwidth (100GB/bulan - cukup untuk sekolah)

**Langkah:**

1. **Buka Netlify**
   - https://www.netlify.com
   - Sign up (bisa pakai GitHub/Google)

2. **Deploy via Drag & Drop**
   - Klik **"Add new site"** → **"Deploy manually"**
   - Atau langsung ke: https://app.netlify.com/drop
   - Drag folder `absen-perpus-busora` ke area drop
   - Tunggu upload & deploy (1-2 menit)

3. **Copy URL**
   - Setelah deploy, akan dapat URL random
   - Format: `https://random-name-123.netlify.app`
   - Copy URL ini

4. **Custom Domain (Opsional)**
   - Klik **"Domain settings"**
   - Klik **"Edit site name"**
   - Ganti dengan nama yang lebih baik: `absen-perpus-sekolah`
   - URL jadi: `https://absen-perpus-sekolah.netlify.app`

5. **Test URL**
   - Buka URL di browser
   - Test submit

### 7.3. Opsi C: Vercel

**Kelebihan:** Cepat, edge network, auto SSL  
**Kekurangan:** Perlu install CLI atau connect GitHub

**Langkah:**

1. **Buka Vercel**
   - https://vercel.com
   - Sign up dengan GitHub

2. **Import Project**
   - Klik **"Add New"** → **"Project"**
   - Import dari GitHub (jika sudah push)
   - Atau upload folder

3. **Configure**
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command: (kosongkan)
   - Output Directory: `./`

4. **Deploy**
   - Klik **"Deploy"**
   - Tunggu 1-2 menit

5. **Copy URL**
   - URL format: `https://absen-perpus-busora.vercel.app`

6. **Test**

### 7.4. Update Deployment

**Jika ada perubahan file:**

**GitHub Pages:**
```bash
git add .
git commit -m "Update: [deskripsi perubahan]"
git push
# Tunggu 1-2 menit, otomatis deploy
```
`
**Netlify:**
```
- Drag & drop folder lagi (akan replace)
- Atau connect ke GitHub untuk auto-deploy
```

**Vercel:**
```
- Push ke GitHub (jika connected)
- Atau re-deploy manual
```

**✅ Checklist Deploy:**
```
☐ Hosting dipilih (GitHub Pages/Netlify/Vercel)
☐ File berhasil di-upload
☐ Deploy berhasil
☐ URL production sudah didapat
☐ URL bisa diakses dari browser
☐ Interface tampil dengan baik
```

---

## 8. Testing Production

### 8.1. Test dari Desktop

1. **Buka URL Production**
   - Buka URL hosting di browser

2. **Test Fungsionalitas**
   - Submit NISN terdaftar → Sukses
   - Submit NISN sama → Status berganti
   - Submit NISN tidak terdaftar → Error
   - Submit NISN kosong → Error
   - Submit NISN dengan huruf → Error

3. **Test Performance**
   - Cek loading time (< 3 detik)
   - Cek animasi smooth
   - Cek responsive

4. **Cek Data di Sheets**
   - Buka Google Sheets
   - Cek data masuk dengan benar

### 8.2. Test dari Mobile

1. **Buka URL di HP**
   - Buka browser di smartphone
   - Akses URL production

2. **Test Interface**
   - Cek tampilan responsive
   - Cek tombol bisa diklik
   - Cek keyboard numeric muncul

3. **Test Submit**
   - Submit beberapa NISN
   - Cek feedback message
   - Cek data di sheets

4. **Add to Home Screen**
   
   **iOS (Safari):**
   ```
   1. Tap Share button (kotak dengan panah)
   2. Scroll down → "Add to Home Screen"
   3. Tap "Add"
   4. Icon muncul di home screen
   ```

   **Android (Chrome):**
   ```
   1. Tap Menu (⋮)
   2. "Add to Home Screen"
   3. Tap "Add"
   4. Icon muncul di home screen
   ```

5. **Test dari Home Screen Icon**
   - Buka dari icon
   - Seharusnya buka seperti app
   - Test submit

### 8.3. Test dari Berbagai Browser

Test di:
- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

### 8.4. Load Testing (Opsional)

**Test dengan banyak user simultan:**

1. **Buka 5-10 tab browser**
2. **Submit dari semua tab bersamaan**
3. **Cek apakah semua data masuk**
4. **Cek apakah ada error**

**✅ Checklist Testing Production:**
```
☐ URL production bisa diakses
☐ Test dari desktop berhasil
☐ Test dari mobile berhasil
☐ Add to home screen berhasil
☐ Test dari berbagai browser berhasil
☐ Data masuk ke sheets dengan benar
☐ Performance bagus (< 3 detik)
```

---

## 9. Maintenance & Monitoring

### 9.1. Daily Monitoring

**Setiap hari:**

1. **Cek Data Masuk**
   - Buka Google Sheets
   - Cek apakah ada data absensi hari ini
   - Cek apakah timestamp benar

2. **Cek Error**
   - Buka Apps Script
   - View → Executions
   - Cek apakah ada error

3. **Monitor Usage**
   - Cek jumlah absensi per hari
   - Cek apakah ada anomali

### 9.2. Weekly Tasks

**Setiap minggu:**

1. **Generate Rekap**
   - Buka Google Sheets
   - Menu "📚 Absensi Perpustakaan" → "📊 Generate Rekap Manual"
   - Cek sheet RekapBulanan

2. **Backup Data**
   - File → Make a copy
   - Rename: "Absensi Perpustakaan - Backup [Tanggal]"
   - Simpan di folder terpisah

3. **Review Data**
   - Cek data siswa yang sering berkunjung
   - Cek data siswa yang jarang berkunjung
   - Cek durasi kunjungan rata-rata

### 9.3. Monthly Tasks

1. **Export Data**
   - File → Download → Excel (.xlsx)
   - Simpan untuk arsip

2. **Clean Data (Opsional)**
   - Hapus data lama jika sudah terlalu banyak
   - Atau pindahkan ke sheet arsip

3. **Update Data Siswa**
   - Tambah siswa baru
   - Hapus siswa yang sudah lulus
   - Update nama jika ada perubahan

4. **Review & Improve**
   - Collect feedback dari user
   - Identifikasi masalah
   - Plan improvement

### 9.4. Setup Auto-Backup (Recommended)

**Menggunakan Google Apps Script:**

Tambahkan function ini ke Apps Script:

```javascript
function autoBackup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const backupName = 'Absensi Perpustakaan - Backup ' + today;
  
  // Create copy
  const backup = ss.copy(backupName);
  
  // Move to backup folder (optional)
  // const folder = DriveApp.getFolderById('FOLDER_ID');
  // DriveApp.getFileById(backup.getId()).moveTo(folder);
  
  Logger.log('Backup created: ' + backupName);
}
```

**Setup Trigger:**
1. Apps Script → Triggers (icon jam di sidebar)
2. Add Trigger
3. Function: `autoBackup`
4. Event source: Time-driven
5. Type: Day timer
6. Time: 1am to 2am (atau waktu sepi)
7. Save

**✅ Checklist Maintenance:**
```
☐ Daily monitoring setup
☐ Weekly backup schedule
☐ Monthly review planned
☐ Auto-backup trigger setup (opsional)
```

---

## 10. Troubleshooting

### 10.1. Masalah Umum & Solusi

#### **Problem: "URL belum dikonfigurasi"**

**Gejala:**
- Console browser menampilkan warning
- Submit tidak berfungsi

**Solusi:**
```
1. Edit script.js
2. Cari line: WEB_APP_URL: 'PASTE_YOUR...'
3. Ganti dengan URL Web App yang benar
4. Save
5. Hard refresh browser (Ctrl+Shift+R)
```

#### **Problem: "CORS Error"**

**Gejala:**
- Error di console: "Access to fetch... has been blocked by CORS policy"
- Submit tidak berfungsi

**Solusi:**
```
1. Buka Apps Script
2. Deploy → Manage deployments
3. Click Edit (icon pensil)
4. Pastikan "Who has access" = Anyone
5. Deploy
6. Copy URL baru
7. Update script.js dengan URL baru
```

#### **Problem: "NISN tidak terdaftar" padahal sudah ada**

**Gejala:**
- NISN ada di DataSiswa tapi tetap error

**Solusi:**
```
1. Buka sheet DataSiswa
2. Cek NISN, pastikan:
   - Tidak ada spasi
   - Tidak ada karakter tersembunyi
   - Format cell = "Plain text" atau "Number"
3. Gunakan formula TRIM untuk hapus spasi:
   =TRIM(A2)
4. Copy hasil → Paste Special → Values only
```

#### **Problem: Data tidak masuk ke Sheets**

**Gejala:**
- Submit sukses tapi data tidak muncul di sheet

**Solusi:**
```
1. Cek nama sheet persis "DataAbsensiPerpus" (case-sensitive)
2. Cek Apps Script execution log:
   - Apps Script → View → Executions
   - Lihat error message
3. Re-authorize Apps Script:
   - Run function testAbsensi()
   - Authorize ulang jika diminta
4. Cek quota Apps Script:
   - Mungkin sudah exceed daily limit
```

#### **Problem: Status tidak berganti**

**Gejala:**
- Submit berkali-kali tapi status tetap MASUK

**Solusi:**
```
1. Cek function getLastStatus() di Apps Script
2. Test dengan testAbsensi():
   - Run 2x, cek apakah status berganti
3. Cek data di sheet:
   - Pastikan ada kolom Status
   - Pastikan data terurut by timestamp
4. Clear cache browser dan test lagi
```

#### **Problem: Nama tidak muncul**

**Gejala:**
- Feedback tidak menampilkan nama siswa

**Solusi:**
```
1. Cek Apps Script sudah diupdate dengan kode terbaru
2. Re-deploy Web App:
   - Deploy → Manage deployments → Edit
   - Version: New version
   - Deploy
3. Update script.js dengan URL baru
4. Hard refresh browser (Ctrl+Shift+R)
```

#### **Problem: Website lambat**

**Gejala:**
- Loading > 5 detik
- Timeout error

**Solusi:**
```
1. Cek koneksi internet
2. Cek Apps Script quota:
   - Mungkin sudah exceed limit
3. Optimize Apps Script:
   - Kurangi logging
   - Optimize query
4. Gunakan CDN untuk hosting
```

### 10.2. Debug Mode

**Enable debug di browser:**

1. **Buka Console**
   - F12 → Console tab

2. **Lihat Network**
   - F12 → Network tab
   - Submit NISN
   - Lihat request/response

3. **Cek Error**
   - Lihat error message di console
   - Lihat response dari server

**Enable debug di Apps Script:**

1. **Tambahkan Logging**
   ```javascript
   Logger.log('Debug: NISN = ' + nisn);
   Logger.log('Debug: Nama = ' + namaSiswa);
   ```

2. **View Logs**
   - View → Logs
   - Atau View → Executions

### 10.3. Kontak Support

**Jika masalah tidak terselesaikan:**

1. **Cek Dokumentasi**
   - Baca semua file .md
   - Cek QUICK_REFERENCE.md

2. **Cek Execution Log**
   - Apps Script → View → Executions
   - Screenshot error

3. **Hubungi Developer**
   - Email: [your-email]
   - Phone: [your-phone]
   - Include:
     - Screenshot error
     - Execution log
     - Langkah yang sudah dicoba

---

## 📋 Final Checklist

### Setup Complete Checklist

```
☐ Google Sheets dibuat dengan 3 sheet:
  ☐ DataSiswa (dengan data siswa)
  ☐ DataAbsensiPerpus
  ☐ RekapBulanan

☐ Google Apps Script:
  ☐ Kode di-paste
  ☐ Project di-save
  ☐ Authorization done
  ☐ Test function berhasil

☐ Web App:
  ☐ Deployed
  ☐ URL di-copy
  ☐ Test URL berhasil

☐ Frontend:
  ☐ script.js diupdate dengan URL
  ☐ test.html diupdate (opsional)
  ☐ File di-save

☐ Testing Lokal:
  ☐ test.html passed semua test
  ☐ index.html berfungsi
  ☐ Data masuk ke sheets

☐ Hosting:
  ☐ Deploy ke GitHub Pages/Netlify/Vercel
  ☐ URL production didapat
  ☐ Test production berhasil

☐ Production Testing:
  ☐ Test dari desktop
  ☐ Test dari mobile
  ☐ Add to home screen
  ☐ Test dari berbagai browser

☐ Documentation:
  ☐ URL dicatat
  ☐ Credentials disimpan
  ☐ Panduan user disiapkan

☐ Training:
  ☐ Petugas perpustakaan trained
  ☐ Siswa informed
  ☐ QR code dibuat & ditempel

☐ Monitoring:
  ☐ Daily check setup
  ☐ Backup schedule
  ☐ Auto-backup (opsional)
```

---

## 🎉 Selamat!

Jika semua checklist di atas sudah ✅, maka sistem absensi perpustakaan Anda **SIAP DIGUNAKAN**! 🚀

### Next Steps:

1. **Inform Users**
   - Buat pengumuman ke siswa
   - Buat panduan singkat
   - Print QR code

2. **Monitor Usage**
   - Cek data setiap hari
   - Collect feedback
   - Fix issues

3. **Continuous Improvement**
   - Tambah fitur baru
   - Optimize performance
   - Update documentation

---

## 📞 Support & Resources

### Dokumentasi
- `README.md` - Overview proyek
- `SETUP_INSTRUCTIONS.md` - Setup detail
- `QUICK_REFERENCE.md` - Quick reference
- `UPDATE_NAMA_SISWA.md` - Fitur nama siswa
- `PANDUAN_PENGGUNA.md` - User guide
- `GOOGLE_SHEETS_FORMULAS.md` - Formula & functions

### Links
- Google Sheets: [URL Anda]
- Apps Script: [URL Anda]
- Web App: [URL Anda]
- Production: [URL Anda]

### Contact
- Developer: [Email/Phone]
- IT Support: [Email/Phone]
- Admin: [Email/Phone]

---

**Version**: 1.1.0  
**Last Updated**: 2025-12-11  
**Status**: ✅ Production Ready

---

_Terima kasih telah menggunakan Sistem Absensi Perpustakaan!_ 📚✨
