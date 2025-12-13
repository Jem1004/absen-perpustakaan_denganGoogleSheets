// ===================================
// GOOGLE APPS SCRIPT - BACKEND LOGIC
// ===================================

/**
 * Konfigurasi Spreadsheet
 * PENTING: Ganti dengan nama sheet Anda
 */
const SHEET_CONFIG = {
  DATA_SHEET_NAME: 'DataAbsensiPerpus',
  REKAP_SHEET_NAME: 'RekapBulanan',
  SISWA_SHEET_NAME: 'DataSiswa'  // Sheet master data siswa
};

/**
 * Kolom index (0-based) untuk DataAbsensiPerpus
 */
const COLUMNS = {
  TIMESTAMP: 0,
  NISN: 1,
  NAMA: 2,
  STATUS: 3,
  TUJUAN: 4
};

/**
 * Kolom index untuk DataSiswa
 */
const SISWA_COLUMNS = {
  NISN: 0,
  NAMA: 1
};

/**
 * Status constants
 */
const STATUS = {
  MASUK: 'MASUK',
  KELUAR: 'KELUAR'
};

// ===================================
// MAIN FUNCTIONS
// ===================================

/**
 * Handle GET request - untuk testing
 * Akses: [WEB_APP_URL]?nisn=1234567890
 */
function doGet(e) {
  // Handle jika dipanggil langsung dari editor (e undefined)
  if (!e || !e.parameter) {
    return HtmlService.createHtmlOutput(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Test Absensi API</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              max-width: 600px; 
              margin: 50px auto; 
              padding: 20px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
            }
            .container {
              background: white;
              color: #333;
              padding: 30px;
              border-radius: 16px;
              box-shadow: 0 8px 32px rgba(0,0,0,0.2);
            }
            h1 { color: #667eea; margin-top: 0; }
            input { 
              padding: 10px; 
              font-size: 16px; 
              width: 100%; 
              margin: 10px 0;
              border: 2px solid #e2e8f0;
              border-radius: 8px;
            }
            input:focus {
              outline: none;
              border-color: #667eea;
            }
            button { 
              padding: 12px 24px; 
              font-size: 16px; 
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white; 
              border: none; 
              cursor: pointer;
              border-radius: 8px;
              width: 100%;
              font-weight: bold;
            }
            button:hover { 
              opacity: 0.9;
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
            }
            .result { 
              margin-top: 20px; 
              padding: 15px; 
              background: #f7fafc; 
              border-radius: 8px;
              border-left: 4px solid #667eea;
            }
            pre {
              background: #1a202c;
              color: #e2e8f0;
              padding: 15px;
              border-radius: 8px;
              overflow-x: auto;
            }
            .info {
              background: #fff3cd;
              border: 1px solid #ffc107;
              padding: 15px;
              border-radius: 8px;
              margin-bottom: 20px;
              color: #856404;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>🧪 Test Absensi API</h1>
            <div class="info">
              <strong>ℹ️ Info:</strong> Halaman ini untuk testing Web App. 
              Masukkan NISN untuk test submit absensi.
            </div>
            <input type="number" id="nisn" placeholder="Masukkan NISN (contoh: 1234567890)" />
            <button onclick="testSubmit()">Submit Test</button>
            <div id="result" class="result" style="display:none;"></div>
          </div>
          
          <script>
            function testSubmit() {
              const nisn = document.getElementById('nisn').value;
              const resultDiv = document.getElementById('result');
              
              if (!nisn) {
                alert('Masukkan NISN!');
                return;
              }
              
              resultDiv.style.display = 'block';
              resultDiv.innerHTML = '⏳ Loading...';
              
              const formData = new FormData();
              formData.append('nisn', nisn);
              
              fetch(window.location.href, {
                method: 'POST',
                body: formData
              })
              .then(response => response.json())
              .then(data => {
                if (data.error) {
                  resultDiv.innerHTML = '<strong style="color: #dc3545;">❌ Error:</strong><pre>' + JSON.stringify(data, null, 2) + '</pre>';
                } else {
                  resultDiv.innerHTML = '<strong style="color: #28a745;">✅ Success:</strong><pre>' + JSON.stringify(data, null, 2) + '</pre>';
                }
              })
              .catch(error => {
                resultDiv.innerHTML = '<strong style="color: #dc3545;">❌ Error:</strong> ' + error.message;
              });
            }
          </script>
        </body>
      </html>
    `);
  }
  
  const params = e.parameter;
  
  if (params.nisn) {
    // Testing mode dengan parameter NISN
    return ContentService.createTextOutput(
      JSON.stringify({
        message: 'GET request received',
        nisn: params.nisn,
        note: 'Use POST request for actual submission'
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  
  // Return HTML form untuk testing (jika tidak ada parameter)
  return HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Test Absensi API</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            max-width: 600px; 
            margin: 50px auto; 
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
          }
          .container {
            background: white;
            color: #333;
            padding: 30px;
            border-radius: 16px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.2);
          }
          h1 { color: #667eea; margin-top: 0; }
          input { 
            padding: 10px; 
            font-size: 16px; 
            width: 100%; 
            margin: 10px 0;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
          }
          input:focus {
            outline: none;
            border-color: #667eea;
          }
          button { 
            padding: 12px 24px; 
            font-size: 16px; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white; 
            border: none; 
            cursor: pointer;
            border-radius: 8px;
            width: 100%;
            font-weight: bold;
          }
          button:hover { 
            opacity: 0.9;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
          }
          .result { 
            margin-top: 20px; 
            padding: 15px; 
            background: #f7fafc; 
            border-radius: 8px;
            border-left: 4px solid #667eea;
          }
          pre {
            background: #1a202c;
            color: #e2e8f0;
            padding: 15px;
            border-radius: 8px;
            overflow-x: auto;
          }
          .info {
            background: #fff3cd;
            border: 1px solid #ffc107;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            color: #856404;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🧪 Test Absensi API</h1>
          <div class="info">
            <strong>ℹ️ Info:</strong> Halaman ini untuk testing Web App. 
            Masukkan NISN untuk test submit absensi.
          </div>
          <input type="number" id="nisn" placeholder="Masukkan NISN (contoh: 1234567890)" />
          <button onclick="testSubmit()">Submit Test</button>
          <div id="result" class="result" style="display:none;"></div>
        </div>
        
        <script>
          function testSubmit() {
            const nisn = document.getElementById('nisn').value;
            const resultDiv = document.getElementById('result');
            
            if (!nisn) {
              alert('Masukkan NISN!');
              return;
            }
            
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = '⏳ Loading...';
            
            const formData = new FormData();
            formData.append('nisn', nisn);
            
            fetch(window.location.href, {
              method: 'POST',
              body: formData
            })
            .then(response => response.json())
            .then(data => {
              if (data.error) {
                resultDiv.innerHTML = '<strong style="color: #dc3545;">❌ Error:</strong><pre>' + JSON.stringify(data, null, 2) + '</pre>';
              } else {
                resultDiv.innerHTML = '<strong style="color: #28a745;">✅ Success:</strong><pre>' + JSON.stringify(data, null, 2) + '</pre>';
              }
            })
            .catch(error => {
              resultDiv.innerHTML = '<strong style="color: #dc3545;">❌ Error:</strong> ' + error.message;
            });
          }
        </script>
      </body>
    </html>
  `);
}

/**
 * Handle OPTIONS request - untuk CORS Preflight
 * PENTING: Diperlukan agar fetch dari domain lain tidak error
 */
function doOptions(e) {
  var headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  return ContentService.createTextOutput("").setMimeType(ContentService.MimeType.TEXT).setHeaders(headers);
}

/**
 * Handle POST request - main endpoint
 * Menerima data dari web form dan mencatat ke Google Sheets
 */
function doPost(e) {
  // Lock untuk mencegah race condition (double submit)
  const lock = LockService.getScriptLock();
  
  try {
    // Tunggu max 10 detik untuk lock
    lock.waitLock(10000);
  } catch (e) {
    return createJsonResponse({
      error: 'Server sedang sibuk. Silakan coba lagi sebentar lagi.'
    }, 503);
  }

  try {
    // 1. Ekstrak parameter NISN dengan robust
    let nisn = '';
    
    if (e && e.parameter && e.parameter.nisn) {
      // Standard form data
      nisn = e.parameter.nisn;
    } else if (e && e.postData && e.postData.contents) {
      // Fallback: Coba parse JSON body (jika dikirim sebagai raw JSON)
      try {
        const json = JSON.parse(e.postData.contents);
        if (json.nisn) nisn = json.nisn;
      } catch (err) {
        // Bukan JSON valid, abaikan
      }
    }
    
    // Normalize input
    nisn = nisn ? nisn.toString().trim() : '';
    
    // Ambil parameter tujuan
    let tujuan = '';
    if (e && e.parameter && e.parameter.tujuan) {
      tujuan = e.parameter.tujuan;
    } else if (e && e.postData && e.postData.contents) {
      try {
        const json = JSON.parse(e.postData.contents);
        if (json.tujuan) tujuan = json.tujuan;
      } catch (err) {}
    }
    tujuan = tujuan ? tujuan.trim() : '-';

    // 2. Validasi Input
    if (nisn === '') {
      return createJsonResponse({ error: 'NISN tidak boleh kosong' }, 400);
    }
    
    if (!/^\d+$/.test(nisn)) {
      return createJsonResponse({ error: 'NISN hanya boleh berisi angka' }, 400);
    }
    
    // 3. Cek Database Siswa
    const namaSiswa = getNamaSiswa(nisn);
    
    if (!namaSiswa) {
      return createJsonResponse({
        error: 'NISN tidak terdaftar di sistem. Hubungi petugas perpustakaan.'
      }, 404);
    }
    
    // 4. Logic Status (Masuk/Keluar)
    const lastStatus = getLastStatus(nisn);
    
    let newStatus;
    // Jika status terakhir MASUK, maka sekarang KELUAR
    // Jika status terakhir KELUAR atau null (belum ada record), maka sekarang MASUK
    if (lastStatus === STATUS.MASUK) {
      newStatus = STATUS.KELUAR;
    } else {
      newStatus = STATUS.MASUK;
    }
    
    // 5. Simpan ke Database
    const timestamp = new Date();
    const success = recordAbsensi(nisn, namaSiswa, newStatus, tujuan, timestamp);
    
    if (!success) {
      return createJsonResponse({
        error: 'Gagal menulis ke database. Silakan coba lagi.'
      }, 500);
    }
    
    // 6. Return Success Response
    return createJsonResponse({
      success: true,
      nisn: nisn,
      nama: namaSiswa,
      status: newStatus, // Penting: Script JS mengharapkan ini
      tujuan: tujuan,
      timestamp: timestamp.toISOString(),
      message: `Berhasil mencatat status: ${newStatus} (${tujuan})`
    });
    
  } catch (error) {
    Logger.log('FATAL ERROR in doPost: ' + error.toString());
    return createJsonResponse({
      error: 'Terjadi kesalahan sistem: ' + error.message
    }, 500);
    
  } finally {
    // Selalu release lock
    lock.releaseLock();
  }
}

// ===================================
// HELPER FUNCTIONS (OPTIMIZED WITH CACHE)
// ===================================

/**
 * Dapatkan nama siswa (Cek Cache dulu, baru Sheet)
 * @param {string} nisn 
 */
function getNamaSiswa(nisn) {
  const cache = CacheService.getScriptCache();
  const cacheKey = 'nama_' + nisn;
  
  // 1. Coba ambil dari Cache (Cepat)
  const cachedName = cache.get(cacheKey);
  if (cachedName) return cachedName;
  
  // 2. Jika tidak ada di cache, ambil dari Sheet (Lambat)
  try {
    const siswaSheet = getSiswaSheet();
    const data = siswaSheet.getDataRange().getValues();
    const targetNisn = nisn.toString().trim();
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const rowNisn = row[SISWA_COLUMNS.NISN].toString().trim();
      
      if (rowNisn === targetNisn) {
        const nama = row[SISWA_COLUMNS.NAMA];
        // Simpan ke cache selama 6 jam (21600 detik)
        cache.put(cacheKey, nama, 21600); 
        return nama;
      }
    }
    return null;
  } catch (error) {
    Logger.log('Error in getNamaSiswa: ' + error.toString());
    return null;
  }
}

/**
 * Dapatkan status terakhir (Cek Cache dulu, baru Sheet)
 * @param {string} nisn 
 */
function getLastStatus(nisn) {
  const cache = CacheService.getScriptCache();
  const cacheKey = 'status_' + nisn;
  
  // 1. Coba ambil dari Cache
  const cachedStatus = cache.get(cacheKey);
  if (cachedStatus) return cachedStatus;
  
  // 2. Jika miss, cari di Sheet (Optimized: hanya baca 2000 baris terakhir)
  try {
    const sheet = getDataSheet();
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) return null;
    
    let startRow = 2;
    if (lastRow > 2000) startRow = lastRow - 2000;
    
    const data = sheet.getRange(startRow, 1, lastRow - startRow + 1, 4).getValues();
    const targetNisn = nisn.toString().trim();
    
    for (let i = data.length - 1; i >= 0; i--) {
      const row = data[i];
      const rowNisn = row[COLUMNS.NISN].toString().trim();
      
      if (rowNisn === targetNisn) {
        const status = row[COLUMNS.STATUS];
        // Simpan ke cache biar next time cepat
        cache.put(cacheKey, status, 21600);
        return status;
      }
    }
    return null;
  } catch (error) {
    Logger.log('Error in getLastStatus: ' + error.toString());
    return null;
  }
}

/**
 * Catat absensi dan update Cache
 */
function recordAbsensi(nisn, nama, status, tujuan, timestamp) {
  try {
    const sheet = getDataSheet();
    
    // 1. Tulis ke Sheet (Operasi Fisik - Wajib)
    const finalTujuan = tujuan ? String(tujuan) : '-';
    Logger.log(`Writing row: ${nisn}, ${status}, ${finalTujuan}`);
    
    sheet.appendRow([
      timestamp,
      "'" + nisn.toString(),
      nama,
      status,
      finalTujuan
    ]);
    
    // 2. Update Cache (Agar request berikutnya instan)
    const cache = CacheService.getScriptCache();
    cache.put('status_' + nisn, status, 21600); // Update status terakhir
    cache.put('nama_' + nisn, nama, 21600);     // Refresh nama juga
    
    return true;
  } catch (error) {
    Logger.log('Error in recordAbsensi: ' + error.toString());
    return false;
  }
}

/**
 * Dapatkan sheet data absensi
 * @returns {Sheet} - Google Sheets object
 */
function getDataSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_CONFIG.DATA_SHEET_NAME);
  
  // Jika sheet belum ada, buat baru
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_CONFIG.DATA_SHEET_NAME);
    
    // Setup header
    const headers = ['Timestamp', 'NISN', 'Nama', 'Status'];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format header
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#667eea');
    headerRange.setFontColor('#ffffff');
    
    // Freeze header row
    sheet.setFrozenRows(1);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
  }
  
  return sheet;
}

/**
 * Dapatkan sheet data siswa
 * @returns {Sheet} - Google Sheets object
 */
function getSiswaSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_CONFIG.SISWA_SHEET_NAME);
  
  // Jika sheet belum ada, buat baru
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_CONFIG.SISWA_SHEET_NAME);
    
    // Setup header
    const headers = ['NISN', 'Nama'];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format header
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#00d4aa');
    headerRange.setFontColor('#ffffff');
    
    // Freeze header row
    sheet.setFrozenRows(1);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
    
    // Tambahkan data sample
    const sampleData = [
      ['1234567890', 'Ahmad Fauzi'],
      ['0987654321', 'Siti Nurhaliza'],
      ['1111111111', 'Budi Santoso']
    ];
    sheet.getRange(2, 1, sampleData.length, 2).setValues(sampleData);
  }
  
  return sheet;
}

/**
 * Create JSON response
 * @param {object} data - Data to return
 * @param {number} statusCode - HTTP status code (optional)
 * @returns {ContentService.TextOutput}
 */
function createJsonResponse(data, statusCode = 200) {
  const output = ContentService.createTextOutput(JSON.stringify(data));
  output.setMimeType(ContentService.MimeType.JSON);
  
  // Note: Apps Script tidak support custom HTTP status codes
  // Tapi kita tetap include untuk dokumentasi
  
  return output;
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * Setup initial spreadsheet structure
 * Jalankan sekali untuk setup awal
 */
function setupSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. Setup Data Siswa Sheet (PENTING: Setup dulu!)
  let siswaSheet = ss.getSheetByName(SHEET_CONFIG.SISWA_SHEET_NAME);
  if (!siswaSheet) {
    siswaSheet = ss.insertSheet(SHEET_CONFIG.SISWA_SHEET_NAME);
  }
  
  // Setup headers siswa
  const siswaHeaders = ['NISN', 'Nama'];
  siswaSheet.getRange(1, 1, 1, siswaHeaders.length).setValues([siswaHeaders]);
  
  // Format header siswa
  const siswaHeaderRange = siswaSheet.getRange(1, 1, 1, siswaHeaders.length);
  siswaHeaderRange.setFontWeight('bold');
  siswaHeaderRange.setBackground('#00d4aa');
  siswaHeaderRange.setFontColor('#ffffff');
  siswaHeaderRange.setHorizontalAlignment('center');
  
  // Freeze header
  siswaSheet.setFrozenRows(1);
  
  // Set column widths
  siswaSheet.setColumnWidth(1, 120); // NISN
  siswaSheet.setColumnWidth(2, 200); // Nama
  
  // Tambahkan data sample (GANTI dengan data siswa sebenarnya!)
  const sampleSiswa = [
    ['1234567890', 'Ahmad Fauzi'],
    ['0987654321', 'Siti Nurhaliza'],
    ['1111111111', 'Budi Santoso'],
    ['2222222222', 'Dewi Lestari'],
    ['3333333333', 'Eko Prasetyo']
  ];
  
  // Cek apakah sudah ada data (selain header)
  if (siswaSheet.getLastRow() === 1) {
    siswaSheet.getRange(2, 1, sampleSiswa.length, 2).setValues(sampleSiswa);
  }
  
  // 2. Setup Data Absensi Sheet
  let dataSheet = ss.getSheetByName(SHEET_CONFIG.DATA_SHEET_NAME);
  if (!dataSheet) {
    dataSheet = ss.insertSheet(SHEET_CONFIG.DATA_SHEET_NAME);
  }
  
  // Setup headers
  const headers = ['Timestamp', 'NISN', 'Nama', 'Status', 'Tujuan'];
  dataSheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format header
  const headerRange = dataSheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#667eea');
  headerRange.setFontColor('#ffffff');
  headerRange.setHorizontalAlignment('center');
  
  // Freeze header
  dataSheet.setFrozenRows(1);
  
  // Set column widths
  dataSheet.setColumnWidth(1, 180); // Timestamp
  dataSheet.setColumnWidth(2, 120); // NISN
  dataSheet.setColumnWidth(3, 200); // Nama
  dataSheet.setColumnWidth(4, 100); // Status
  dataSheet.setColumnWidth(5, 200); // Tujuan
  
  // 3. Setup Rekap Sheet
  let rekapSheet = ss.getSheetByName(SHEET_CONFIG.REKAP_SHEET_NAME);
  if (!rekapSheet) {
    rekapSheet = ss.insertSheet(SHEET_CONFIG.REKAP_SHEET_NAME);
  }
  
  // Setup rekap headers
  const rekapHeaders = ['Tanggal', 'NISN', 'Nama', 'Tujuan', 'Waktu Masuk', 'Waktu Keluar', 'Durasi (menit)'];
  rekapSheet.getRange(1, 1, 1, rekapHeaders.length).setValues([rekapHeaders]);
  
  // Format rekap header
  const rekapHeaderRange = rekapSheet.getRange(1, 1, 1, rekapHeaders.length);
  rekapHeaderRange.setFontWeight('bold');
  rekapHeaderRange.setBackground('#764ba2');
  rekapHeaderRange.setFontColor('#ffffff');
  rekapHeaderRange.setHorizontalAlignment('center');
  
  // Freeze header
  rekapSheet.setFrozenRows(1);
  
  // Set column widths
  rekapSheet.setColumnWidth(1, 100); // Tanggal
  rekapSheet.setColumnWidth(2, 120); // NISN
  rekapSheet.setColumnWidth(3, 150); // Nama
  rekapSheet.setColumnWidth(4, 150); // Tujuan
  rekapSheet.setColumnWidth(5, 100); // Masuk
  rekapSheet.setColumnWidth(6, 100); // Keluar
  rekapSheet.setColumnWidth(7, 100); // Durasi
  
  Logger.log('Spreadsheet setup complete!');
  SpreadsheetApp.getUi().alert(
    'Setup Selesai!',
    'Sheet berikut telah dibuat:\n\n' +
    '✅ ' + SHEET_CONFIG.SISWA_SHEET_NAME + ' (Master Data Siswa)\n' +
    '✅ ' + SHEET_CONFIG.DATA_SHEET_NAME + ' (Data Absensi)\n' +
    '✅ ' + SHEET_CONFIG.REKAP_SHEET_NAME + ' (Rekap Bulanan)\n\n' +
    'PENTING: Isi data siswa di sheet "' + SHEET_CONFIG.SISWA_SHEET_NAME + '" dengan NISN dan Nama yang benar!',
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}

/**
 * Test function - untuk testing di Apps Script editor
 */
function testAbsensi() {
  const testNisn = '1234567890';
  
  Logger.log('Testing with NISN: ' + testNisn);
  
  // Simulasi POST request
  const e = {
    parameter: {
      nisn: testNisn
    }
  };
  
  const result = doPost(e);
  Logger.log('Result: ' + result.getContent());
}

/**
 * Clear all data (untuk testing)
 * HATI-HATI: Ini akan menghapus semua data!
 */
function clearAllData() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert(
    'Konfirmasi',
    'Apakah Anda yakin ingin menghapus SEMUA data absensi?',
    ui.ButtonSet.YES_NO
  );
  
  if (response === ui.Button.YES) {
    const sheet = getDataSheet();
    const lastRow = sheet.getLastRow();
    
    if (lastRow > 1) {
      sheet.deleteRows(2, lastRow - 1);
      ui.alert('Data berhasil dihapus!');
    } else {
      ui.alert('Tidak ada data untuk dihapus.');
    }
  }
}

/**
 * Generate rekap harian dari data absensi
 * Mencocokkan MASUK dengan KELUAR terdekat dan menghitung durasi
 */
/**
 * Generate rekap harian dari data absensi
 * Mencocokkan MASUK dengan KELUAR terdekat dan menghitung durasi
 * UPDATED: Added sorting and robust matching
 */
function generateRekap() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dataSheet = ss.getSheetByName(SHEET_CONFIG.DATA_SHEET_NAME);
  const rekapSheet = ss.getSheetByName(SHEET_CONFIG.REKAP_SHEET_NAME);
  
  if (!dataSheet || !rekapSheet) {
    SpreadsheetApp.getUi().alert('Sheet tidak ditemukan! Jalankan setupSpreadsheet() terlebih dahulu.');
    return;
  }
  
  // 0. Update Headers di Rekap Sheet (to ensure 'Tujuan' exists)
  const rekapHeaders = ['Tanggal', 'NISN', 'Nama', 'Tujuan', 'Waktu Masuk', 'Waktu Keluar', 'Durasi (menit)'];
  rekapSheet.getRange(1, 1, 1, rekapHeaders.length).setValues([rekapHeaders]);
  const rekapHeaderRange = rekapSheet.getRange(1, 1, 1, rekapHeaders.length);
  rekapHeaderRange.setFontWeight('bold').setBackground('#764ba2').setFontColor('#ffffff');

  // Clear existing data (except header)
  const lastRow = rekapSheet.getLastRow();
  if (lastRow > 1) {
    rekapSheet.deleteRows(2, lastRow - 1);
  }
  
  // Get all data from DataAbsensiPerpus
  let rawData = dataSheet.getDataRange().getValues();
  if (rawData.length <= 1) return; // No data
  
  // Pisahkan header dan content
  const header = rawData[0];
  let content = rawData.slice(1);
  
  // 1. SORT DATA BY TIMESTAMP (Ascending)
  content.sort((a, b) => {
    const dateA = new Date(a[COLUMNS.TIMESTAMP]);
    const dateB = new Date(b[COLUMNS.TIMESTAMP]);
    return dateA - dateB;
  });
  
  const rekapData = [];
  const processedIndices = new Set();
  
  // Process data
  for (let i = 0; i < content.length; i++) {
    if (processedIndices.has(i)) continue;
    
    const row = content[i];
    const timestamp = new Date(row[COLUMNS.TIMESTAMP]);
    const nisn = row[COLUMNS.NISN];
    const nama = row[COLUMNS.NAMA];
    const status = row[COLUMNS.STATUS];
    const tujuan = row[COLUMNS.TUJUAN] || '-'; // Capture purpose
    
    // Skip if not MASUK or empty
    if (status !== STATUS.MASUK || !nisn) continue;
    
    // Find matching KELUAR for this NISN
    let keluarTime = null;
    let keluarIndex = -1;
    
    for (let j = i + 1; j < content.length; j++) {
      if (processedIndices.has(j)) continue;
      
      const nextRow = content[j];
      const nextNisn = nextRow[COLUMNS.NISN];
      const nextStatus = nextRow[COLUMNS.STATUS];
      
      // Found matching KELUAR for same NISN
      if (String(nextNisn).trim() === String(nisn).trim() && nextStatus === STATUS.KELUAR) {
        keluarTime = new Date(nextRow[COLUMNS.TIMESTAMP]);
        keluarIndex = j;
        break;
      }
    }
    
    // Calculate duration in minutes
    let duration = '';
    if (keluarTime && timestamp && keluarTime > timestamp) {
      const diff = (keluarTime - timestamp) / (1000 * 60); // convert to minutes
      duration = Math.round(diff);
      
      if (duration > 720) {
        duration = 'Invalid (>12h)';
      }
    }
    
    // Add to rekap data
    rekapData.push([
      Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'dd/MM/yyyy'),
      nisn.toString(),
      nama || '',
      tujuan,
      Utilities.formatDate(timestamp, Session.getScriptTimeZone(), 'HH:mm:ss'),
      keluarTime ? Utilities.formatDate(keluarTime, Session.getScriptTimeZone(), 'HH:mm:ss') : '-',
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
    rekapSheet.getRange(2, 1, rekapData.length, rekapData[0].length).setValues(rekapData);
    
    // Format columns to center
    rekapSheet.getRange(2, 1, rekapData.length, rekapData[0].length).setHorizontalAlignment('center');
    // Align Nama and Tujuan to Left
    rekapSheet.getRange(2, 3, rekapData.length, 2).setHorizontalAlignment('left'); 
  }
  
  SpreadsheetApp.getUi().alert(
    'Rekap Berhasil!\n\n' +
    'Total entri: ' + rekapData.length + '\n' +
    'Metode: Sorted Chronological Linking with Purpose'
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
  // Delete existing triggers for this function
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
  
  SpreadsheetApp.getUi().alert(
    'Auto-Rekap Berhasil Diaktifkan!\n\n' +
    'Rekap akan otomatis di-generate setiap ada perubahan data di sheet "' + SHEET_CONFIG.DATA_SHEET_NAME + '".\n\n' +
    'Untuk menonaktifkan, pilih menu "Nonaktifkan Auto-Rekap".'
  );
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
  
  SpreadsheetApp.getUi().alert(
    'Auto-Rekap Berhasil Dinonaktifkan!\n\n' +
    'Trigger yang dihapus: ' + count + '\n\n' +
    'Anda masih bisa generate rekap manual dengan menu "Generate Rekap Manual".'
  );
}

/**
 * Create custom menu
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('📚 Absensi Perpustakaan')
    .addItem('🔧 Setup Spreadsheet', 'setupSpreadsheet')
    .addSeparator()
    .addItem('📊 Generate Rekap Manual (Log)', 'generateRekap')
    .addItem('📈 Generate Laporan Bulanan', 'generateMonthlyStats')
    .addItem('⚡ Aktifkan Auto-Rekap', 'setupAutoRekap')
    .addItem('🔴 Nonaktifkan Auto-Rekap', 'removeAutoRekap')
    .addSeparator()
    .addItem('🧪 Test Absensi', 'testAbsensi')
    .addItem('🗑️ Clear All Data', 'clearAllData')
    .addToUi();
}

// ===================================
// MONTHLY REPORT FUNCTIONS
// ===================================

/**
 * Generate Laporan Statistik Bulanan
 * Menghitung total kunjungan dan durasi per siswa untuk bulan tertentu
 */
function generateMonthlyStats() {
  const ui = SpreadsheetApp.getUi();
  
  // Prompt for month and year
  const today = new Date();
  const defaultMonth = today.getMonth() + 1; // 1-12
  const defaultYear = today.getFullYear();
  
  const response = ui.prompt(
    'Generate Laporan Bulanan',
    'Masukkan Bulan dan Tahun (format: MM/YYYY)\nContoh: ' + defaultMonth + '/' + defaultYear,
    ui.ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() !== ui.Button.OK) {
    return;
  }
  
  const input = response.getResponseText().trim();
  const parts = input.split('/');
  
  if (parts.length !== 2) {
    ui.alert('Format salah! Gunakan format MM/YYYY (contoh: 12/2025)');
    return;
  }
  
  const month = parseInt(parts[0], 10);
  const year = parseInt(parts[1], 10);
  
  if (isNaN(month) || isNaN(year) || month < 1 || month > 12) {
    ui.alert('Bulan atau tahun tidak valid!');
    return;
  }
  
  processMonthlyStats(month, year);
}

/**
 * Process and write monthly stats
 */
/**
 * Process and write monthly stats
 * UPDATED: Added sorting and robust matching
 */
function processMonthlyStats(month, year) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dataSheet = getDataSheet();
  
  if (!dataSheet) {
    SpreadsheetApp.getUi().alert('Sheet ' + SHEET_CONFIG.DATA_SHEET_NAME + ' tidak ditemukan!');
    return;
  }
  
  // Get Raw Data
  let rawData = dataSheet.getDataRange().getValues();
  
  // Pisahkan header dan content
  const header = rawData[0];
  let content = rawData.slice(1);
  
  // 1. SORT DATA BY TIMESTAMP (Ascending) 
  content.sort((a, b) => {
    const dateA = new Date(a[COLUMNS.TIMESTAMP]);
    const dateB = new Date(b[COLUMNS.TIMESTAMP]);
    return dateA - dateB;
  });
  
  const stats = {};
  const processedIndices = new Set();
  
  // Process data (now sorted)
  for (let i = 0; i < content.length; i++) {
    if (processedIndices.has(i)) continue;
    
    const row = content[i];
    const timestamp = new Date(row[COLUMNS.TIMESTAMP]);
    
    // Validasi timestamp object
    if (Object.prototype.toString.call(timestamp) !== '[object Date]' || isNaN(timestamp.getTime())) {
      continue;
    }
    
    // Filter by month/year (month is 1-based from prompt, Date.getMonth is 0-based)
    if (timestamp.getMonth() + 1 !== month || timestamp.getFullYear() !== year) {
      continue;
    }
    
    const nisn = row[COLUMNS.NISN];
    const nama = row[COLUMNS.NAMA];
    const status = row[COLUMNS.STATUS];
    
    // Skip if not MASUK or empty
    if (status !== STATUS.MASUK || !nisn) continue;
    
    // Find matching KELUAR
    let keluarTime = null;
    let keluarIndex = -1;
    
    for (let j = i + 1; j < content.length; j++) {
      if (processedIndices.has(j)) continue;
      
      const nextRow = content[j];
      const nextNisn = nextRow[COLUMNS.NISN];
      const nextStatus = nextRow[COLUMNS.STATUS];
      
      // Found matching KELUAR for same NISN
      // Gunakan String() untuk antisipasi perbedaan tipe data
      if (String(nextNisn).trim() === String(nisn).trim() && nextStatus === STATUS.KELUAR) {
        keluarTime = new Date(nextRow[COLUMNS.TIMESTAMP]);
        keluarIndex = j;
        break;
      }
    }
    
    // Calculate duration in minutes
    let duration = 0;
    if (keluarTime && timestamp && !isNaN(keluarTime.getTime()) && keluarTime > timestamp) {
      const diff = (keluarTime - timestamp) / (1000 * 60); // minutes
      duration = Math.round(diff);
      
      // Sanity Check (> 12 jam skip)
      if (duration > 720) duration = 0;
    }
    
    // Aggregate stats
    const nisnStr = nisn.toString();
    if (!stats[nisnStr]) {
      stats[nisnStr] = {
        nama: nama || 'Tanpa Nama',
        visits: 0,
        totalDuration: 0
      };
    }
    
    stats[nisnStr].visits++;
    stats[nisnStr].totalDuration += duration;
    
    // Mark processed
    processedIndices.add(i);
    if (keluarIndex !== -1) processedIndices.add(keluarIndex);
  }
  
  // Create report sheet
  // Format month name
  const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const monthName = monthNames[month - 1];
  
  const sheetName = `Laporan_${monthName}_${year}`;
  let reportSheet = ss.getSheetByName(sheetName);
  
  if (reportSheet) {
    reportSheet.clear();
  } else {
    reportSheet = ss.insertSheet(sheetName);
  }
  
  // Headers
  const headers = ['No', 'NISN', 'Nama Siswa', 'Total Kunjungan', 'Total Durasi (Menit)', 'Rata-rata Durasi (Menit)'];
  reportSheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // Format Header
  const headerRange = reportSheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#2d3748');
  headerRange.setFontColor('#ffffff');
  headerRange.setHorizontalAlignment('center');
  
  // Convert stats to array and sort by Total Kunjungan DESC
  const reportData = Object.keys(stats).map(nisn => {
    const s = stats[nisn];
    return [
      nisn,
      s.nama,
      s.visits,
      s.totalDuration,
      s.visits > 0 ? Math.round(s.totalDuration / s.visits) : 0
    ];
  });
  
  // Sort by visits desc
  reportData.sort((a, b) => b[2] - a[2]);
  
  // Add No index
  const finalData = reportData.map((row, index) => [index + 1, ...row]);
  
  // Write data
  if (finalData.length > 0) {
    reportSheet.getRange(2, 1, finalData.length, headers.length).setValues(finalData);
    
    // Center align numerical columns (No, NISN is text, Visits, Duration, Avg)
    reportSheet.getRange(2, 1, finalData.length, 1).setHorizontalAlignment('center'); // No
    reportSheet.getRange(2, 4, finalData.length, 3).setHorizontalAlignment('center'); // Stats
    
    reportSheet.autoResizeColumns(1, headers.length);
  } else {
    reportSheet.getRange(2, 1).setValue("Tidak ada data untuk periode ini.");
  }
  
  SpreadsheetApp.getUi().alert(
    `Laporan Berhasil!\n\n` +
    `Periode: ${monthName} ${year}\n` +
    `Total Siswa: ${finalData.length}\n` +
    `Sheet: ${sheetName}`
  );
}
