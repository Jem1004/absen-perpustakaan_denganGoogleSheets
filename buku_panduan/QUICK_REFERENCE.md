# ⚡ Quick Reference - Sistem Absensi Perpustakaan

## 🚀 Quick Start (5 Menit)

### 1. Setup Google Sheets
```
1. Buat Google Sheets baru
2. Rename Sheet1 → DataAbsensiPerpus
3. Header: Timestamp | NISN | Status
4. Buat sheet baru → RekapBulanan
5. Header: Tanggal | NISN | Waktu Masuk | Waktu Keluar | Durasi
```

### 2. Deploy Apps Script
```
1. Extensions → Apps Script
2. Copy kode dari google-apps-script.gs
3. Deploy → Web app
4. Execute as: Me
5. Who has access: Anyone
6. Copy URL
```

### 3. Configure Frontend
```
1. Edit script.js
2. Ganti WEB_APP_URL dengan URL dari step 2
3. Save
```

### 4. Test
```
1. Buka index.html di browser
2. Masukkan NISN test
3. Submit
4. Cek Google Sheets
```

---

## 📝 Cheat Sheet

### File Locations
```
Frontend:
  - index.html      → Main interface
  - styles.css      → Styling
  - script.js       → Logic (EDIT URL HERE!)
  
Backend:
  - google-apps-script.gs → Copy to Apps Script
  
Docs:
  - SETUP_INSTRUCTIONS.md → Full setup guide
  - PANDUAN_PENGGUNA.md   → User guide
```

### Important URLs
```
Google Sheets: [PASTE_YOUR_SHEETS_URL]
Web App URL:   [PASTE_YOUR_WEB_APP_URL]
Website URL:   [PASTE_YOUR_WEBSITE_URL]
```

### Configuration
```javascript
// script.js - Line 8
WEB_APP_URL: 'https://script.google.com/macros/s/YOUR_ID/exec'

// google-apps-script.gs - Line 6-8
SHEET_CONFIG = {
  DATA_SHEET_NAME: 'DataAbsensiPerpus',
  REKAP_SHEET_NAME: 'RekapBulanan'
}
```

---

## 🔧 Common Commands

### Local Development
```bash
# Start local server
npm run dev

# Open test page
npm run test

# Or without npm
open index.html
```

### Git Commands
```bash
# Initialize
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

### Deploy to Netlify
```bash
# Drag & drop folder to netlify.com/drop
# Or use CLI
netlify deploy --prod
```

---

## 🐛 Troubleshooting

### "URL belum dikonfigurasi"
```
✅ Edit script.js line 8
✅ Paste Web App URL
✅ Save file
```

### "CORS Error"
```
✅ Apps Script → Deploy settings
✅ "Who has access" = Anyone
✅ Re-deploy
```

### "Data tidak masuk ke Sheets"
```
✅ Cek nama sheet: DataAbsensiPerpus (case-sensitive!)
✅ Cek Apps Script execution log
✅ Re-authorize Apps Script
```

### "Status tidak berganti"
```
✅ Test dengan testAbsensi() function
✅ Cek getLastStatus() function
✅ Lihat execution log untuk error
```

---

## 📊 Google Sheets Formulas

### Total Kunjungan Hari Ini
```
=COUNTIFS(DataAbsensiPerpus!A:A,">="&TODAY(),DataAbsensiPerpus!C:C,"MASUK")
```

### Total Siswa Unik
```
=COUNTA(UNIQUE(FILTER(DataAbsensiPerpus!B:B,DataAbsensiPerpus!B:B<>"")))
```

### Rata-rata Durasi
```
=AVERAGE(FILTER(RekapBulanan!E:E,ISNUMBER(RekapBulanan!E:E)))
```

---

## 🎨 Customization

### Change Colors
```css
/* styles.css - Line 18-20 */
--primary-color: #667eea;     /* Change this */
--secondary-color: #764ba2;   /* And this */
```

### Change Text
```html
<!-- index.html - Line 28 -->
<h1>Perpustakaan Digital</h1>  <!-- Change this -->
```

### Change Validation
```javascript
// script.js - Line 45-70
function validateNISN(nisn) {
  // Edit validation rules here
}
```

---

## 📱 Mobile Setup

### Add to Home Screen

**iOS (Safari):**
```
1. Tap Share button
2. Scroll down → "Add to Home Screen"
3. Tap "Add"
```

**Android (Chrome):**
```
1. Tap Menu (⋮)
2. "Add to Home Screen"
3. Tap "Add"
```

---

## 🔐 Security Checklist

- [ ] Web App URL configured
- [ ] "Who has access" = Anyone
- [ ] Google Sheets protected from edit
- [ ] Backup schedule setup
- [ ] HTTPS enabled (hosting)
- [ ] Input validation active
- [ ] Error logging enabled

---

## 📈 Monitoring

### Daily Check
```
✅ Cek data masuk hari ini
✅ Cek error di Apps Script log
✅ Monitor user feedback
```

### Weekly Tasks
```
✅ Generate rekap mingguan
✅ Backup Google Sheets
✅ Review statistics
```

### Monthly Tasks
```
✅ Export data untuk arsip
✅ Analisis trend kunjungan
✅ Update documentation
```

---

## 🆘 Emergency Contacts

```
Developer:  [NAME] - [PHONE] - [EMAIL]
IT Support: [NAME] - [PHONE] - [EMAIL]
Admin:      [NAME] - [PHONE] - [EMAIL]
```

---

## 📚 Quick Links

- [Google Sheets](https://sheets.google.com)
- [Apps Script](https://script.google.com)
- [GitHub Pages](https://pages.github.com)
- [Netlify](https://www.netlify.com)
- [Vercel](https://vercel.com)

---

## 🎯 Testing Checklist

```
✅ Test NISN baru → MASUK
✅ Test NISN sama → KELUAR
✅ Test NISN kosong → Error
✅ Test NISN dengan huruf → Error
✅ Test di desktop browser
✅ Test di mobile browser
✅ Test Add to Home Screen
✅ Cek data di Google Sheets
✅ Test generate rekap
```

---

## 💡 Tips & Tricks

### For Students
- 📌 Bookmark website untuk akses cepat
- 🔢 Hafalkan NISN Anda
- ⏰ Jangan lupa catat saat keluar

### For Staff
- 📊 Generate rekap setiap akhir hari
- 💾 Backup data setiap minggu
- 📧 Setup email notification (optional)

### For Developers
- 🧪 Always test in test.html first
- 📝 Check Apps Script logs for errors
- 🔄 Use version control (Git)

---

## 🎓 Learning Path

### Beginner
1. Understand HTML structure
2. Learn CSS basics
3. JavaScript fundamentals

### Intermediate
1. AJAX and Fetch API
2. Google Apps Script basics
3. Google Sheets API

### Advanced
1. Apps Script triggers
2. Custom functions
3. Advanced formulas

---

## 📦 Deployment Options

### Option 1: GitHub Pages (Free)
```
Pros: Free, easy, version control
Cons: Public repo (unless paid)
Setup: 5 minutes
```

### Option 2: Netlify (Free)
```
Pros: Free, CI/CD, custom domain
Cons: Build minutes limit
Setup: 2 minutes
```

### Option 3: Vercel (Free)
```
Pros: Free, fast, edge network
Cons: Bandwidth limit
Setup: 3 minutes
```

---

## 🔄 Update Procedure

### Update Frontend
```
1. Edit files locally
2. Test changes
3. Commit to Git
4. Push to repository
5. Auto-deploy (if CI/CD enabled)
```

### Update Backend
```
1. Edit Apps Script
2. Save
3. Deploy → Manage deployments
4. Create new version
5. Test new deployment
```

---

## 📊 Success Metrics

```
Target:
  - User adoption: 95%
  - Error rate: < 5%
  - Uptime: 99%
  - Response time: < 3s
  - User satisfaction: 90%
```

---

## 🎉 Launch Checklist

```
✅ Google Sheets setup complete
✅ Apps Script deployed
✅ Frontend configured
✅ Testing passed
✅ Hosted on production
✅ Documentation complete
✅ Users trained
✅ Backup system active
✅ Monitoring setup
✅ Support ready
```

---

**Version**: 1.0.0  
**Last Updated**: 2025-12-11  
**Status**: 🟢 Production Ready

---

_Keep this file handy for quick reference!_
