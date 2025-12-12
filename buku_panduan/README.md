# 📚 Sistem Absensi Perpustakaan

Sistem absensi berbasis web untuk perpustakaan dengan deteksi otomatis status Masuk/Keluar menggunakan NISN.

## ✨ Fitur

- ✅ Input tunggal NISN (tanpa pilih Masuk/Keluar)
- ✅ Deteksi otomatis status Masuk/Keluar
- ✅ Pencatatan timestamp akurat
- ✅ Penyimpanan real-time ke Google Sheets
- ✅ Validasi input NISN
- ✅ Umpan balik visual yang jelas
- ✅ Desain modern dan responsif
- ✅ Mobile-friendly

## 🚀 Quick Start

### 1. Setup Google Sheets

1. Buat Google Sheets baru dengan nama "Absensi Perpustakaan"
2. Buat sheet `DataSiswa` dengan header:
   - A1: `NISN`
   - B1: `Nama`
   - Isi dengan data siswa sekolah Anda
3. Buat sheet `DataAbsensiPerpus` dengan header:
   - A1: `Timestamp`
   - B1: `NISN`
   - C1: `Nama`
   - D1: `Status`
4. Buat sheet `RekapBulanan` dengan header:
   - A1: `Tanggal`
   - B1: `NISN`
   - C1: `Waktu Masuk`
   - D1: `Waktu Keluar`
   - E1: `Durasi (menit)`

### 2. Setup Google Apps Script

1. Di Google Sheets: Extensions → Apps Script
2. Copy kode dari `google-apps-script.gs`
3. Paste ke Apps Script editor
4. Save project
5. Deploy → New deployment → Web app
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy Web App URL

### 3. Konfigurasi Frontend

1. Edit `script.js`
2. Ganti `WEB_APP_URL` dengan URL dari langkah 2.6
3. Save file

### 4. Deploy

Upload file `index.html`, `styles.css`, dan `script.js` ke hosting pilihan Anda:
- GitHub Pages
- Netlify
- Vercel
- Atau hosting lainnya

## 📁 Struktur File

```
absen-perpus-busora/
├── index.html              # Frontend HTML
├── styles.css              # Styling dengan desain modern
├── script.js               # Logic frontend & AJAX
├── google-apps-script.gs   # Backend logic (untuk Apps Script)
├── SETUP_INSTRUCTIONS.md   # Panduan setup lengkap
└── README.md               # File ini
```

## 🎯 Cara Kerja

1. **Siswa memasukkan NISN** di form web
2. **Frontend mengirim data** ke Google Apps Script via AJAX
3. **Backend mengecek status terakhir** NISN di Google Sheets
4. **Sistem menentukan status baru**:
   - Jika terakhir MASUK → status baru KELUAR
   - Jika terakhir KELUAR atau tidak ada data → status baru MASUK
5. **Data dicatat** ke Google Sheets dengan timestamp
6. **Feedback ditampilkan** ke siswa

## 📊 Data yang Dicatat

### Sheet: DataSiswa (Master Data)
| NISN | Nama |
|------|------|
| 1234567890 | Ahmad Fauzi |
| 0987654321 | Siti Nurhaliza |

### Sheet: DataAbsensiPerpus
| Timestamp | NISN | Nama | Status |
|-----------|------|------|--------|
| 2025-12-11 08:30:15 | 1234567890 | Ahmad Fauzi | MASUK |
| 2025-12-11 10:45:30 | 1234567890 | Ahmad Fauzi | KELUAR |

### Sheet: RekapBulanan (Opsional)
| Tanggal | NISN | Waktu Masuk | Waktu Keluar | Durasi (menit) |
|---------|------|-------------|--------------|----------------|
| 11/12/2025 | 1234567890 | 08:30:15 | 10:45:30 | 135 |

## 🎨 Teknologi

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Google Apps Script
- **Database**: Google Sheets
- **Hosting**: GitHub Pages / Netlify / Vercel

## 📱 Mobile Support

Sistem ini fully responsive dan dapat diakses dari:
- ✅ Desktop
- ✅ Tablet
- ✅ Smartphone

Untuk pengalaman terbaik di mobile, gunakan fitur "Add to Home Screen".

## 🔒 Keamanan

- Validasi input di sisi client dan server
- NISN hanya berisi angka
- Rate limiting bisa ditambahkan di Apps Script
- Data tersimpan aman di Google Sheets

## 📖 Dokumentasi Lengkap

Lihat [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md) untuk:
- Panduan setup step-by-step
- Troubleshooting
- Kustomisasi
- Deploy ke hosting
- Setup dashboard rekap

## 🤝 Kontribusi

Proyek ini open untuk improvement. Silakan:
1. Fork repository
2. Buat branch baru
3. Commit changes
4. Push ke branch
5. Create Pull Request

## 📝 Lisensi

Free to use untuk keperluan pendidikan.

## 🎓 Dibuat Untuk

Proyek ini dibuat untuk memenuhi kebutuhan sistem absensi perpustakaan sekolah yang:
- Mudah digunakan
- Tidak memerlukan infrastruktur kompleks
- Gratis
- Real-time
- Mobile-friendly

---

**Happy Coding! 🚀**
