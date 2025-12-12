# 📖 Panduan Pengguna - Sistem Absensi Perpustakaan

## Untuk Siswa

### Cara Mencatat Kehadiran

1. **Buka Website Absensi**
   - Scan QR Code yang tersedia di perpustakaan, ATAU
   - Buka link: [URL_WEBSITE_ANDA]
   - Bookmark untuk akses lebih mudah

2. **Masukkan NISN**
   - Ketik NISN Anda (10 digit angka)
   - Contoh: `1234567890`
   - Pastikan angka yang dimasukkan benar

3. **Klik "Catat Kehadiran"**
   - Sistem akan otomatis mendeteksi apakah Anda MASUK atau KELUAR
   - Tunggu beberapa detik

4. **Lihat Konfirmasi**
   - Akan muncul pesan:
     - 🟢 "MASUK Tercatat!" jika Anda baru masuk
     - 🔴 "KELUAR Tercatat!" jika Anda keluar
   - Pesan akan menampilkan NISN dan waktu pencatatan

### Tips
- ✅ Catat kehadiran saat MASUK perpustakaan
- ✅ Catat kehadiran saat KELUAR perpustakaan
- ✅ Pastikan NISN yang dimasukkan benar
- ❌ Jangan lupa catat saat keluar
- ❌ Jangan catat untuk teman lain

### Troubleshooting
- **"NISN tidak boleh kosong"** → Masukkan NISN Anda
- **"NISN hanya boleh berisi angka"** → Hapus huruf/karakter khusus
- **"Terjadi kesalahan"** → Coba lagi atau hubungi petugas

---

## Untuk Petugas Perpustakaan

### Monitoring Data

1. **Akses Google Sheets**
   - Buka: [LINK_GOOGLE_SHEETS_ANDA]
   - Login dengan akun yang diberi akses

2. **Lihat Data Real-time**
   - Sheet `DataAbsensiPerpus`: Data mentah semua absensi
   - Sheet `RekapBulanan`: Rekap dengan durasi kunjungan

3. **Generate Rekap Log Kunjungan**
   - Klik menu "📚 Absensi Perpustakaan"
   - Pilih "📊 Generate Rekap Manual (Log)"
   - Sheet `RekapBulanan` akan ter-update dengan daftar kunjungan detail

4. **Generate Laporan Bulanan** (Baru!)
   - Klik menu "📚 Absensi Perpustakaan"
   - Pilih "📈 Generate Laporan Bulanan"
   - Masukkan Bulan dan Tahun (misal: 12/2025)
   - Sheet baru `Laporan_Desember_2025` akan dibuat berisi statistik per siswa

### Export Data

1. **Export ke Excel**
   - File → Download → Microsoft Excel (.xlsx)
   
2. **Export ke PDF**
   - File → Download → PDF Document (.pdf)

3. **Export ke CSV**
   - File → Download → Comma Separated Values (.csv)

### Filter Data

1. **Filter per Tanggal**
   - Klik header "Timestamp"
   - Pilih "Create a filter"
   - Filter by condition → Date

2. **Filter per NISN**
   - Klik header "NISN"
   - Pilih "Create a filter"
   - Filter by values → Pilih NISN

3. **Filter per Status**
   - Klik header "Status"
   - Pilih "Create a filter"
   - Filter by values → MASUK atau KELUAR

### Statistik

**Total Kunjungan Hari Ini:**
```
=COUNTIF(DataAbsensiPerpus!C:C,"MASUK")
```

**Total Siswa Unik:**
```
=COUNTA(UNIQUE(DataAbsensiPerpus!B:B))
```

**Rata-rata Durasi:**
```
=AVERAGE(RekapBulanan!E:E)
```

---

## Untuk Admin/Kepala Perpustakaan

### Setup Awal

Lihat file `SETUP_INSTRUCTIONS.md` untuk panduan lengkap.

### Maintenance Rutin

**Harian:**
- ✅ Cek data masuk dengan benar
- ✅ Monitor untuk error/anomali

**Mingguan:**
- ✅ Generate rekap mingguan
- ✅ Backup Google Sheets

**Bulanan:**
- ✅ Analisis statistik kunjungan
- ✅ Export data untuk arsip
- ✅ Review dan improvement

### Backup Data

1. **Manual Backup**
   - Buka Google Sheets
   - File → Make a copy
   - Rename dengan tanggal: "Absensi Perpustakaan - Backup 2025-12-11"

2. **Auto Backup (Recommended)**
   - Install Google Sheets add-on "Backup Scheduler"
   - Setup auto-backup harian/mingguan

### Troubleshooting

**Data tidak masuk:**
1. Cek koneksi internet
2. Cek Apps Script deployment
3. Cek authorization
4. Lihat Apps Script execution log

**Status tidak berganti:**
1. Cek function `getLastStatus()` di Apps Script
2. Cek nama sheet harus persis `DataAbsensiPerpus`
3. Test dengan `testAbsensi()` function

**Website tidak bisa diakses:**
1. Cek hosting status (GitHub Pages/Netlify/Vercel)
2. Cek URL masih aktif
3. Cek DNS settings (jika pakai custom domain)

### Kontak Support

- **Developer**: [EMAIL/PHONE]
- **IT Support**: [EMAIL/PHONE]
- **Emergency**: [PHONE]

---

## FAQ (Frequently Asked Questions)

### Q: Apakah saya harus pilih MASUK atau KELUAR?
**A:** Tidak! Sistem akan otomatis mendeteksi. Anda hanya perlu masukkan NISN.

### Q: Bagaimana jika saya lupa catat saat keluar?
**A:** Hubungi petugas perpustakaan untuk manual entry atau catat saat Anda masuk lagi nanti.

### Q: Apakah bisa catat untuk teman?
**A:** Tidak boleh. Setiap siswa harus catat kehadiran sendiri dengan NISN masing-masing.

### Q: Bagaimana jika NISN saya salah?
**A:** Hubungi petugas perpustakaan untuk koreksi data di Google Sheets.

### Q: Apakah data aman?
**A:** Ya, data tersimpan di Google Sheets dengan akses terbatas hanya untuk petugas yang diberi izin.

### Q: Bisa akses dari HP?
**A:** Ya! Website ini mobile-friendly dan bisa diakses dari smartphone.

### Q: Bagaimana cara bookmark di HP?
**A:** 
- **iOS**: Safari → Share → Add to Home Screen
- **Android**: Chrome → Menu (⋮) → Add to Home Screen

### Q: Apakah perlu install aplikasi?
**A:** Tidak perlu. Cukup buka di browser atau add to home screen.

### Q: Bagaimana jika internet lambat?
**A:** Sistem akan menunggu hingga 10 detik. Jika timeout, coba lagi.

### Q: Data tersimpan di mana?
**A:** Data tersimpan di Google Sheets yang aman dan ter-backup otomatis oleh Google.

---

## Jam Operasional Perpustakaan

📅 **Senin - Jumat**: 07:00 - 16:00  
📅 **Sabtu**: 08:00 - 12:00  
📅 **Minggu & Libur**: Tutup

---

## Kontak

📧 **Email**: perpustakaan@sekolah.sch.id  
📞 **Telepon**: (021) 1234-5678  
📍 **Lokasi**: Gedung Perpustakaan, Lantai 2

---

## QR Code

[TEMPAT QR CODE - Generate di https://www.qr-code-generator.com/]

Scan QR Code untuk akses cepat ke sistem absensi!

---

**Terima kasih telah menggunakan Sistem Absensi Perpustakaan! 📚**

_Versi 1.0 - Desember 2025_
