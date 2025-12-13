// ===================================
// CONFIGURATION
// ===================================
const CONFIG = {
    // IMPORTANT: Ganti dengan URL Web App Google Apps Script Anda
    WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbwjqFC00CZHz8K2Wq59L_kg6Kwn_5MJqY8Yed-42Fq0V5-PH-gVTN0ybR3_7pPLkINDaw/exec',

    // Timeout untuk request (dalam milidetik)
    REQUEST_TIMEOUT: 10000,

    // Durasi tampilan pesan (dalam milidetik)
    MESSAGE_DISPLAY_DURATION: 5000
};

// ===================================
// DOM ELEMENTS
// ===================================
const elements = {
    form: document.getElementById('absensiForm'),
    nisnInput: document.getElementById('nisn'),
    submitBtn: document.getElementById('submitBtn'),
    loadingState: document.getElementById('loadingState'),
    successMessage: document.getElementById('successMessage'),
    errorMessage: document.getElementById('errorMessage'),
    successTitle: document.getElementById('successTitle'),
    successText: document.getElementById('successText'),
    errorText: document.getElementById('errorText'),
    tujuanSelect: document.getElementById('tujuan'),
    tujuanLainnyaContainer: document.getElementById('tujuanLainnyaContainer'),
    tujuanLainnyaInput: document.getElementById('tujuanLainnya')
};

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * Validasi NISN
 * @param {string} nisn - Nomor NISN yang akan divalidasi
 * @returns {object} - { valid: boolean, message: string }
 */
function validateNISN(nisn) {
    // Hapus spasi
    nisn = nisn.trim();

    // Cek apakah kosong
    if (!nisn) {
        return {
            valid: false,
            message: 'NISN tidak boleh kosong'
        };
    }

    // Cek apakah hanya angka
    if (!/^\d+$/.test(nisn)) {
        return {
            valid: false,
            message: 'NISN hanya boleh berisi angka'
        };
    }

    // Cek panjang NISN (biasanya 10 digit)
    if (nisn.length < 8) {
        return {
            valid: false,
            message: 'NISN terlalu pendek (minimal 8 digit)'
        };
    }

    if (nisn.length > 12) {
        return {
            valid: false,
            message: 'NISN terlalu panjang (maksimal 12 digit)'
        };
    }

    return {
        valid: true,
        message: 'NISN valid'
    };
}

/**
 * Format timestamp ke format Indonesia
 * @param {string} timestamp - ISO timestamp
 * @returns {string} - Formatted timestamp
 */
function formatTimestamp(timestamp) {
    const date = new Date(timestamp);

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'Asia/Jakarta'
    };

    return date.toLocaleString('id-ID', options);
}

/**
 * Tampilkan loading state
 */
function showLoading() {
    elements.form.classList.add('hidden');
    elements.successMessage.classList.add('hidden');
    elements.errorMessage.classList.add('hidden');
    elements.loadingState.classList.remove('hidden');
    elements.submitBtn.disabled = true;
}

/**
 * Sembunyikan loading state
 */
function hideLoading() {
    elements.loadingState.classList.add('hidden');
    elements.form.classList.remove('hidden');
    elements.submitBtn.disabled = false;
}

/**
 * Tampilkan pesan sukses
 * @param {object} data - Data response dari server
 */
function showSuccess(data) {
    hideLoading();

    const statusText = data.status === 'MASUK' ? 'Masuk' : 'Keluar';
    const statusEmoji = data.status === 'MASUK' ? '🟢' : '🔴';

    elements.successTitle.textContent = `${statusEmoji} ${statusText} Tercatat!`;
    elements.successText.innerHTML = `
        <strong>Nama:</strong> ${data.nama}<br>
        <strong>NISN:</strong> ${data.nisn}<br>
        <strong>Status:</strong> ${statusText}<br>
        <strong>Tujuan:</strong> ${data.tujuan || '-'}<br>
        <strong>Waktu:</strong> ${formatTimestamp(data.timestamp)}
    `;

    elements.successMessage.classList.remove('hidden');

    // Reset form
    elements.form.reset();

    // Auto-hide setelah beberapa detik
    setTimeout(() => {
        elements.successMessage.classList.add('hidden');
    }, CONFIG.MESSAGE_DISPLAY_DURATION);

    // Fokus kembali ke input
    setTimeout(() => {
        elements.nisnInput.focus();
    }, 500);
}

/**
 * Tampilkan pesan error
 * @param {string} message - Pesan error
 */
function showError(message) {
    hideLoading();

    elements.errorText.textContent = message;
    elements.errorMessage.classList.remove('hidden');

    // Auto-hide setelah beberapa detik
    setTimeout(() => {
        elements.errorMessage.classList.add('hidden');
    }, CONFIG.MESSAGE_DISPLAY_DURATION);
}

/**
 * Kirim data absensi ke Google Apps Script
 * @param {string} nisn - Nomor NISN
 * @returns {Promise} - Promise dengan response data
 */
async function submitAbsensi(nisn) {
    // Cek apakah URL sudah dikonfigurasi
    if (CONFIG.WEB_APP_URL === 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
        throw new Error('URL Google Apps Script belum dikonfigurasi. Silakan baca file SETUP_INSTRUCTIONS.md');
    }

    // Buat FormData
    const formData = new FormData();
    formData.append('nisn', nisn);

    // Logika pengambilan Tujuan
    const tujuanSelect = document.getElementById('tujuan');
    const tujuanLainnyaInput = document.getElementById('tujuanLainnya');

    let finalTujuan = tujuanSelect.value;

    // Jika pilih "Lainnya", ambil dari input teks
    if (finalTujuan === 'Lainnya') {
        finalTujuan = tujuanLainnyaInput.value.trim() || 'Lainnya (Tanpa Keterangan)';
    }

    formData.append('tujuan', finalTujuan);

    // Setup timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.REQUEST_TIMEOUT);

    try {
        // Kirim request
        const response = await fetch(CONFIG.WEB_APP_URL, {
            method: 'POST',
            body: formData,
            signal: controller.signal,
            mode: 'cors'
        });

        clearTimeout(timeoutId);

        // Cek status response
        if (!response.ok) {
            throw new Error(`Server error: ${response.status} ${response.statusText}`);
        }

        // Parse JSON response
        const data = await response.json();

        // Cek apakah ada error dari server
        if (data.error) {
            throw new Error(data.error);
        }

        return data;

    } catch (error) {
        clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
            throw new Error('Request timeout. Silakan coba lagi.');
        }

        throw error;
    }
}

// ===================================
// EVENT HANDLERS
// ===================================

/**
 * Handle form submission
 */
elements.form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Ambil nilai NISN
    const nisn = elements.nisnInput.value.trim();

    // Validasi NISN
    const validation = validateNISN(nisn);
    if (!validation.valid) {
        showError(validation.message);
        return;
    }

    // Tampilkan loading
    showLoading();

    try {
        // Kirim data
        const result = await submitAbsensi(nisn);

        // Tampilkan sukses
        showSuccess(result);

        // Log untuk debugging (hapus di production)
        console.log('Absensi berhasil:', result);

    } catch (error) {
        // Tampilkan error
        showError(error.message || 'Terjadi kesalahan. Silakan coba lagi.');

        // Log error untuk debugging
        console.error('Error submitting absensi:', error);
    }
});

/**
 * Auto-focus pada input saat halaman dimuat
 */
window.addEventListener('DOMContentLoaded', () => {
    elements.nisnInput.focus();

    // Tampilkan pesan jika URL belum dikonfigurasi
    if (CONFIG.WEB_APP_URL === 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
        console.warn('⚠️ PERHATIAN: URL Google Apps Script belum dikonfigurasi!');
        console.warn('📖 Silakan baca file SETUP_INSTRUCTIONS.md untuk panduan setup.');
    }
});

/**
 * Handle input NISN - hanya izinkan angka
 */
elements.nisnInput.addEventListener('input', (e) => {
    // Hapus karakter non-angka
    e.target.value = e.target.value.replace(/\D/g, '');
});

/**
 * Handle paste - hanya izinkan angka
 */
elements.nisnInput.addEventListener('paste', (e) => {
    e.preventDefault();
    const pastedText = (e.clipboardData || window.clipboardData).getData('text');
    const numbersOnly = pastedText.replace(/\D/g, '');
    e.target.value = numbersOnly;
});

/**
 * Handle perubahan dropdown tujuan
 */
elements.tujuanSelect.addEventListener('change', (e) => {
    if (e.target.value === 'Lainnya') {
        elements.tujuanLainnyaContainer.classList.remove('hidden');
        elements.tujuanLainnyaInput.focus();
        elements.tujuanLainnyaInput.required = true;
    } else {
        elements.tujuanLainnyaContainer.classList.add('hidden');
        elements.tujuanLainnyaInput.value = '';
        elements.tujuanLainnyaInput.required = false;
    }
});

// ===================================
// KEYBOARD SHORTCUTS
// ===================================

/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // ESC untuk menutup pesan
    if (e.key === 'Escape') {
        elements.successMessage.classList.add('hidden');
        elements.errorMessage.classList.add('hidden');
    }

    // Ctrl/Cmd + K untuk fokus ke input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        elements.nisnInput.focus();
        elements.nisnInput.select();
    }
});

// ===================================
// SERVICE WORKER (Optional - untuk PWA)
// ===================================

/**
 * Register service worker jika tersedia
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment jika Anda ingin menggunakan PWA
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}

// ===================================
// EXPORT UNTUK TESTING (Optional)
// ===================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateNISN,
        formatTimestamp,
        submitAbsensi
    };
}
