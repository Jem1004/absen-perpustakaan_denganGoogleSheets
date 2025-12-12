# 📊 Formula Google Sheets untuk Dashboard Rekap

## Sheet: RekapBulanan

### Metode 1: Formula Otomatis dengan QUERY

Paste formula ini di cell A2 di sheet `RekapBulanan`:

```
=ARRAYFORMULA(
  IF(
    LEN(DataAbsensiPerpus!B2:B),
    IF(
      DataAbsensiPerpus!C2:C="MASUK",
      {
        TEXT(DataAbsensiPerpus!A2:A,"dd/MM/yyyy"),
        DataAbsensiPerpus!B2:B,
        TEXT(DataAbsensiPerpus!A2:A,"HH:mm:ss"),
        IFERROR(
          VLOOKUP(
            DataAbsensiPerpus!B2:B&ROW(DataAbsensiPerpus!B2:B),
            {
              DataAbsensiPerpus!B2:B&ROW(DataAbsensiPerpus!B2:B),
              TEXT(DataAbsensiPerpus!A2:A,"HH:mm:ss")
            },
            2,
            FALSE
          ),
          "-"
        ),
        ""
      },
      ""
    ),
    ""
  )
)
```

**Catatan**: Formula ini kompleks dan mungkin tidak bekerja sempurna untuk semua kasus. Disarankan menggunakan Apps Script untuk hasil terbaik.

---

## Metode 2: Apps Script (RECOMMENDED)

### Function untuk Generate Rekap Otomatis

Tambahkan function ini ke `google-apps-script.gs`:

```javascript
/**
 * Generate rekap harian dari data absensi
 * Mencocokkan MASUK dengan KELUAR terdekat
 */
function generateRekap() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dataSheet = ss.getSheetByName(SHEET_CONFIG.DATA_SHEET_NAME);
  const rekapSheet = ss.getSheetByName(SHEET_CONFIG.REKAP_SHEET_NAME);
  
  if (!dataSheet || !rekapSheet) {
    SpreadsheetApp.getUi().alert('Sheet tidak ditemukan! Jalankan setupSpreadsheet() terlebih dahulu.');
    return;
  }
  
  // Clear existing data (except header)
  const lastRow = rekapSheet.getLastRow();
  if (lastRow > 1) {
    rekapSheet.deleteRows(2, lastRow - 1);
  }
  
  // Get all data
  const data = dataSheet.getDataRange().getValues();
  const rekapData = [];
  const processedIndices = new Set();
  
  // Process data (skip header)
  for (let i = 1; i < data.length; i++) {
    if (processedIndices.has(i)) continue;
    
    const row = data[i];
    const timestamp = row[COLUMNS.TIMESTAMP];
    const nisn = row[COLUMNS.NISN];
    const status = row[COLUMNS.STATUS];
    
    // Skip if not MASUK or empty
    if (status !== STATUS.MASUK || !nisn) continue;
    
    // Find matching KELUAR
    let keluarTime = null;
    let keluarIndex = -1;
    
    for (let j = i + 1; j < data.length; j++) {
      if (processedIndices.has(j)) continue;
      
      const nextRow = data[j];
      const nextNisn = nextRow[COLUMNS.NISN];
      const nextStatus = nextRow[COLUMNS.STATUS];
      
      // Found matching KELUAR for same NISN
      if (nextNisn === nisn && nextStatus === STATUS.KELUAR) {
        keluarTime = nextRow[COLUMNS.TIMESTAMP];
        keluarIndex = j;
        break;
      }
    }
    
    // Calculate duration
    let duration = '';
    if (keluarTime && timestamp) {
      const diff = (keluarTime - timestamp) / (1000 * 60); // minutes
      duration = Math.round(diff);
    }
    
    // Add to rekap
    rekapData.push([
      Utilities.formatDate(new Date(timestamp), Session.getScriptTimeZone(), 'dd/MM/yyyy'),
      nisn.toString(),
      Utilities.formatDate(new Date(timestamp), Session.getScriptTimeZone(), 'HH:mm:ss'),
      keluarTime ? Utilities.formatDate(new Date(keluarTime), Session.getScriptTimeZone(), 'HH:mm:ss') : '-',
      duration || '-'
    ]);
    
    // Mark as processed
    processedIndices.add(i);
    if (keluarIndex !== -1) {
      processedIndices.add(keluarIndex);
    }
  }
  
  // Write to rekap sheet
  if (rekapData.length > 0) {
    rekapSheet.getRange(2, 1, rekapData.length, 5).setValues(rekapData);
    
    // Format columns
    const dataRange = rekapSheet.getRange(2, 1, rekapData.length, 5);
    
    // Center align all
    dataRange.setHorizontalAlignment('center');
    
    // Format duration column
    const durationRange = rekapSheet.getRange(2, 5, rekapData.length, 1);
    durationRange.setNumberFormat('0');
  }
  
  SpreadsheetApp.getUi().alert(
    'Rekap Berhasil!\n\n' +
    'Total entri: ' + rekapData.length + '\n' +
    'Data yang diproses: ' + (data.length - 1)
  );
}

/**
 * Generate rekap otomatis setiap kali ada data baru
 * Install trigger: Edit → Current project's triggers → Add trigger
 * - Function: autoGenerateRekap
 * - Event source: From spreadsheet
 * - Event type: On change
 */
function autoGenerateRekap(e) {
  // Only run if change is in data sheet
  const sheet = e.source.getActiveSheet();
  if (sheet.getName() === SHEET_CONFIG.DATA_SHEET_NAME) {
    generateRekap();
  }
}

/**
 * Setup trigger untuk auto-generate rekap
 */
function setupAutoRekap() {
  // Delete existing triggers
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === 'autoGenerateRekap') {
      ScriptApp.deleteTrigger(trigger);
    }
  });
  
  // Create new trigger
  ScriptApp.newTrigger('autoGenerateRekap')
    .forSpreadsheet(SpreadsheetApp.getActiveSpreadsheet())
    .onChange()
    .create();
  
  SpreadsheetApp.getUi().alert('Auto-rekap berhasil diaktifkan!\n\nRekap akan otomatis di-generate setiap ada perubahan data.');
}

/**
 * Hapus trigger auto-rekap
 */
function removeAutoRekap() {
  const triggers = ScriptApp.getProjectTriggers();
  let count = 0;
  
  triggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === 'autoGenerateRekap') {
      ScriptApp.deleteTrigger(trigger);
      count++;
    }
  });
  
  SpreadsheetApp.getUi().alert('Auto-rekap berhasil dinonaktifkan!\n\nTrigger yang dihapus: ' + count);
}
```

### Update Menu Custom

Ganti function `onOpen()` dengan yang ini:

```javascript
/**
 * Create custom menu
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('📚 Absensi Perpustakaan')
    .addItem('🔧 Setup Spreadsheet', 'setupSpreadsheet')
    .addSeparator()
    .addItem('📊 Generate Rekap Manual', 'generateRekap')
    .addItem('⚡ Aktifkan Auto-Rekap', 'setupAutoRekap')
    .addItem('🔴 Nonaktifkan Auto-Rekap', 'removeAutoRekap')
    .addSeparator()
    .addItem('🧪 Test Absensi', 'testAbsensi')
    .addItem('🗑️ Clear All Data', 'clearAllData')
    .addToUi();
}
```

---

## Metode 3: Conditional Formatting untuk Visual

### Highlight Status MASUK dan KELUAR

1. **Pilih kolom Status** di sheet `DataAbsensiPerpus` (kolom C)
2. **Format → Conditional formatting**
3. **Aturan 1 - MASUK**:
   - Format cells if: `Text is exactly` → `MASUK`
   - Formatting style: Background color → Light Green (#d9ead3)
   - Text color → Dark Green (#38761d)
4. **Aturan 2 - KELUAR**:
   - Format cells if: `Text is exactly` → `KELUAR`
   - Formatting style: Background color → Light Red (#f4cccc)
   - Text color → Dark Red (#990000)

### Highlight Durasi Kunjungan

Di sheet `RekapBulanan`, kolom E (Durasi):

1. **Pilih kolom Durasi** (kolom E, mulai dari E2)
2. **Format → Conditional formatting**
3. **Aturan 1 - Kunjungan Pendek (< 30 menit)**:
   - Format cells if: `Less than` → `30`
   - Background: Light Orange (#fce5cd)
4. **Aturan 2 - Kunjungan Normal (30-120 menit)**:
   - Format cells if: `Between` → `30` and `120`
   - Background: Light Green (#d9ead3)
5. **Aturan 3 - Kunjungan Lama (> 120 menit)**:
   - Format cells if: `Greater than` → `120`
   - Background: Light Blue (#cfe2f3)

---

## Metode 4: Statistik Tambahan

### Sheet Baru: Statistik

Buat sheet baru bernama `Statistik` dengan formula berikut:

#### Total Kunjungan Hari Ini
```
=COUNTIF(DataAbsensiPerpus!C:C,"MASUK")
```

#### Total Siswa Unik
```
=COUNTA(UNIQUE(FILTER(DataAbsensiPerpus!B:B,DataAbsensiPerpus!B:B<>"")))
```

#### Rata-rata Durasi Kunjungan
```
=AVERAGE(FILTER(RekapBulanan!E:E,RekapBulanan!E:E<>"-",RekapBulanan!E:E<>""))
```

#### Siswa dengan Kunjungan Terbanyak
```
=INDEX(DataAbsensiPerpus!B:B,MODE(MATCH(DataAbsensiPerpus!B:B,DataAbsensiPerpus!B:B,0)))
```

#### Chart: Kunjungan per Hari

1. Buat pivot table dari `DataAbsensiPerpus`
2. Rows: Tanggal (dari Timestamp)
3. Values: COUNTA of NISN
4. Insert → Chart → Line chart

---

## Cara Menggunakan

### Setup Awal:
1. Copy semua function di atas ke `google-apps-script.gs`
2. Save dan refresh Google Sheets
3. Akan muncul menu baru "📚 Absensi Perpustakaan"
4. Klik "🔧 Setup Spreadsheet" untuk setup awal
5. Klik "⚡ Aktifkan Auto-Rekap" untuk auto-generate rekap

### Manual Generate:
1. Klik menu "📚 Absensi Perpustakaan"
2. Klik "📊 Generate Rekap Manual"
3. Rekap akan di-generate di sheet `RekapBulanan`

### Auto Generate:
1. Klik menu "📚 Absensi Perpustakaan"
2. Klik "⚡ Aktifkan Auto-Rekap"
3. Setiap ada data baru, rekap akan otomatis di-update

---

## Tips & Tricks

1. **Backup Data**: Buat copy Google Sheets secara berkala
2. **Filter Data**: Gunakan filter untuk melihat data per tanggal/siswa
3. **Export Data**: File → Download → Excel untuk analisis lebih lanjut
4. **Protect Sheets**: Protect header rows agar tidak terhapus
5. **Share Access**: Share dengan read-only untuk guru/admin

---

## Troubleshooting

### Rekap tidak ter-generate
- Cek apakah nama sheet sudah benar
- Cek Apps Script execution log
- Pastikan ada data MASUK di sheet data

### Durasi tidak akurat
- Pastikan timezone Apps Script sudah benar
- Cek format timestamp di sheet data

### Auto-rekap tidak jalan
- Cek trigger di Apps Script: Edit → Current project's triggers
- Pastikan trigger untuk `autoGenerateRekap` ada dan aktif

---

**Selamat menggunakan! 📊**
