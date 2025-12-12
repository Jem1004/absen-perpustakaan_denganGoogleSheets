# ✅ Checklist Implementasi Sistem Absensi Perpustakaan

## 📋 Perumusan Persyaratan Fungsional (Requirement)

| ID | Persyaratan | Detail Teknis | Status |
|----|-------------|---------------|--------|
| R1 | Input Tunggal NISN | Formulir HTML dengan satu kolom input angka | ✅ Selesai |
| R2 | Otomasi Status | Logika Google Apps Script untuk cek status terakhir | ✅ Selesai |
| R3 | Pencatatan Waktu | Timestamp otomatis dari server Google | ✅ Selesai |
| R4 | Penyimpanan Data | Integrasi Google Apps Script dengan Google Sheets | ✅ Selesai |
| R5 | Validasi Dasar | Validasi sisi klien (JavaScript) | ✅ Selesai |
| R6 | Umpan Balik | Pesan konfirmasi setelah submit | ✅ Selesai |

---

## 🏗️ Desain Arsitektur Sistem

| Komponen | Alat yang Digunakan | Peran | Status |
|----------|---------------------|-------|--------|
| Frontend | HTML/CSS/JavaScript | Interface pengguna | ✅ Selesai |
| Database | Google Sheets | Penyimpanan data | ⏳ Perlu Setup |
| Backend | Google Apps Script | Logic & API | ⏳ Perlu Deploy |
| Hosting | GitHub Pages/Netlify | Akses publik | ⏳ Perlu Deploy |

---

## 🚀 Langkah Implementasi

### 1️⃣ Penyiapan Google Sheets

- [ ] Buat Google Sheets baru dengan nama "Absensi Perpustakaan"
- [ ] Buat sheet `DataAbsensiPerpus`
- [ ] Setup header kolom:
  - [ ] A1: Timestamp
  - [ ] B1: NISN
  - [ ] C1: Status
- [ ] Buat sheet `RekapBulanan`
- [ ] Setup header kolom rekap:
  - [ ] A1: Tanggal
  - [ ] B1: NISN
  - [ ] C1: Waktu Masuk
  - [ ] D1: Waktu Keluar
  - [ ] E1: Durasi (menit)
- [ ] Format header dengan warna dan bold

### 2️⃣ Pengembangan Backend (Google Apps Script)

- [ ] Buka Extensions → Apps Script di Google Sheets
- [ ] Copy kode dari `google-apps-script.gs`
- [ ] Paste ke Apps Script editor
- [ ] Save project dengan nama "Absensi Perpustakaan Backend"
- [ ] Test function `setupSpreadsheet()`
- [ ] Authorize permissions
- [ ] Test function `testAbsensi()`
- [ ] Verifikasi data masuk ke Google Sheets

### 3️⃣ Deploy Web App

- [ ] Klik Deploy → New deployment
- [ ] Pilih type: Web app
- [ ] Set "Execute as": Me
- [ ] Set "Who has access": Anyone
- [ ] Klik Deploy
- [ ] Authorize access
- [ ] Copy Web App URL
- [ ] Test URL di browser
- [ ] Simpan URL untuk langkah berikutnya

### 4️⃣ Konfigurasi Frontend

- [ ] Buka file `script.js`
- [ ] Ganti `WEB_APP_URL` dengan URL dari langkah 3
- [ ] Save file
- [ ] Buka `test.html` di browser
- [ ] Ganti URL di `test.html` juga
- [ ] Save file

### 5️⃣ Testing Lokal

- [ ] Buka `test.html` di browser
- [ ] Verifikasi URL status: "Configured"
- [ ] Run Test 1: NISN baru → Status MASUK
- [ ] Run Test 2: NISN sama → Status KELUAR
- [ ] Run Test 3: NISN sama → Status MASUK
- [ ] Run Test 4: NISN kosong → Error
- [ ] Run Test 5: NISN dengan huruf → Error
- [ ] Run Test 6: Multiple NISN
- [ ] Cek Google Sheets untuk semua data test
- [ ] Buka `index.html` di browser
- [ ] Test submit dengan NISN test
- [ ] Verifikasi pesan sukses muncul
- [ ] Cek data di Google Sheets

### 6️⃣ Setup Dashboard Rekap (Opsional)

- [ ] Copy function `generateRekap()` dari `GOOGLE_SHEETS_FORMULAS.md`
- [ ] Paste ke Apps Script
- [ ] Copy function `setupAutoRekap()` dan `removeAutoRekap()`
- [ ] Update function `onOpen()` dengan menu baru
- [ ] Save Apps Script
- [ ] Refresh Google Sheets
- [ ] Klik menu "📚 Absensi Perpustakaan" → "📊 Generate Rekap Manual"
- [ ] Verifikasi data rekap ter-generate
- [ ] (Opsional) Klik "⚡ Aktifkan Auto-Rekap"
- [ ] Test auto-rekap dengan submit data baru

### 7️⃣ Deploy ke Hosting

#### Opsi A: GitHub Pages
- [ ] Create GitHub repository
- [ ] Initialize git di folder proyek
- [ ] Add dan commit semua file
- [ ] Push ke GitHub
- [ ] Enable GitHub Pages di repository settings
- [ ] Tunggu deployment selesai
- [ ] Test URL GitHub Pages
- [ ] Bookmark URL untuk akses mudah

#### Opsi B: Netlify
- [ ] Buka netlify.com
- [ ] Login/Sign up
- [ ] Drag & drop folder proyek
- [ ] Tunggu deployment selesai
- [ ] Copy URL yang diberikan
- [ ] (Opsional) Setup custom domain
- [ ] Test URL Netlify
- [ ] Bookmark URL

#### Opsi C: Vercel
- [ ] Install Vercel CLI: `npm install -g vercel`
- [ ] Jalankan `vercel` di folder proyek
- [ ] Follow prompts
- [ ] Copy URL yang diberikan
- [ ] Test URL Vercel
- [ ] Bookmark URL

### 8️⃣ Testing Production

- [ ] Akses URL production di desktop browser
- [ ] Test submit dengan NISN baru
- [ ] Verifikasi data masuk ke Google Sheets
- [ ] Test submit dengan NISN yang sama
- [ ] Verifikasi status berganti
- [ ] Akses URL di mobile browser
- [ ] Test responsiveness
- [ ] Test submit dari mobile
- [ ] Add to Home Screen di mobile
- [ ] Test dari Home Screen icon

### 9️⃣ Dokumentasi & Training

- [ ] Buat panduan singkat untuk siswa
- [ ] Buat panduan untuk admin/guru
- [ ] Print QR code untuk akses mudah
- [ ] Tempel QR code di area perpustakaan
- [ ] Training untuk petugas perpustakaan
- [ ] Training untuk siswa (demo)
- [ ] Siapkan FAQ untuk troubleshooting

### 🔟 Monitoring & Maintenance

- [ ] Setup Google Sheets notification (optional)
- [ ] Buat backup Google Sheets secara berkala
- [ ] Monitor usage dan performance
- [ ] Collect feedback dari pengguna
- [ ] Iterasi dan improvement

---

## 🎯 Kriteria Sukses

### Fungsional
- ✅ Siswa dapat submit NISN dengan mudah
- ✅ Status MASUK/KELUAR terdeteksi otomatis
- ✅ Data tersimpan real-time ke Google Sheets
- ✅ Timestamp akurat
- ✅ Validasi input berfungsi
- ✅ Feedback jelas dan informatif

### Non-Fungsional
- ✅ Interface modern dan menarik
- ✅ Responsive di semua device
- ✅ Loading time < 3 detik
- ✅ Mudah digunakan (user-friendly)
- ✅ Reliable (99% uptime)

---

## 📊 Peningkatan Data (Dashboard Rekapitulasi)

### Sheet: RekapBulanan
- [ ] Setup formula atau Apps Script untuk auto-generate
- [ ] Cocokkan MASUK dengan KELUAR
- [ ] Hitung durasi kunjungan
- [ ] Format dengan conditional formatting
- [ ] Buat chart untuk visualisasi

### Sheet: Statistik (Opsional)
- [ ] Total kunjungan hari ini
- [ ] Total siswa unik
- [ ] Rata-rata durasi kunjungan
- [ ] Siswa dengan kunjungan terbanyak
- [ ] Chart kunjungan per hari
- [ ] Chart kunjungan per jam

---

## 🔒 Security Checklist

- [ ] Validasi input di client-side
- [ ] Validasi input di server-side (Apps Script)
- [ ] Sanitize data sebelum disimpan
- [ ] Protect Google Sheets dari edit manual
- [ ] Backup data secara berkala
- [ ] Monitor untuk aktivitas mencurigakan

---

## 📱 Mobile Optimization

- [ ] Test di berbagai ukuran layar
- [ ] Test di iOS Safari
- [ ] Test di Android Chrome
- [ ] Optimize touch targets (min 44x44px)
- [ ] Test keyboard input di mobile
- [ ] Test Add to Home Screen
- [ ] Optimize loading speed

---

## 🎨 Customization (Opsional)

- [ ] Ganti warna sesuai brand sekolah
- [ ] Tambahkan logo sekolah
- [ ] Ubah teks sesuai kebutuhan
- [ ] Tambahkan informasi kontak
- [ ] Tambahkan jam operasional perpustakaan

---

## 📈 Future Enhancements (Roadmap)

### Phase 2
- [ ] Export data ke Excel
- [ ] Filter data per tanggal/siswa
- [ ] Notifikasi email untuk admin
- [ ] Dashboard analytics

### Phase 3
- [ ] QR Code untuk setiap siswa
- [ ] Scan QR Code untuk absensi
- [ ] Integrasi dengan sistem sekolah
- [ ] Mobile app (PWA)

### Phase 4
- [ ] Multi-library support
- [ ] Role-based access (admin/user)
- [ ] Advanced analytics
- [ ] API untuk integrasi eksternal

---

## 📞 Troubleshooting Checklist

Jika ada masalah, cek:
- [ ] URL Web App sudah benar di `script.js`
- [ ] Deployment setting "Who has access" = Anyone
- [ ] Nama sheet persis `DataAbsensiPerpus`
- [ ] Authorization sudah dilakukan
- [ ] Browser tidak block CORS
- [ ] Internet connection stabil
- [ ] Google Sheets tidak dalam mode offline
- [ ] Apps Script execution log untuk error details

---

## ✅ Sign-off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Developer | __________ | __________ | ______ |
| Tester | __________ | __________ | ______ |
| Admin Perpustakaan | __________ | __________ | ______ |
| Kepala Sekolah | __________ | __________ | ______ |

---

**Status Proyek**: 🟢 Ready for Implementation

**Estimasi Waktu Setup**: 2-3 jam

**Estimasi Waktu Testing**: 1-2 jam

**Total**: 3-5 jam

---

_Last Updated: 2025-12-11_
