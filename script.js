// ===== 0. SETTING IDLE =====
const IDLE_LIMIT = 15 * 60 * 1000; // 15 menit
let lastActivity = Date.now();
let hiddenStart = null;
let idleTimer = null;

function resetActivity() {
  lastActivity = Date.now();
}

function kembaliKeSplash() {
  const splash = document.getElementById('splash');
  const mainContent = document.getElementById('mainContent');
  if (!splash || !mainContent) return;

  // Kalau posisi udah di splash, nggak usah ngapa-ngapain
  if (splash.style.display !== 'none') return;

  console.log('[Idle] 15 menit tidak aktif, balik ke Splash');
  splash.style.display = 'flex';
  // Kasih jeda dikit biar transisi kebaca, baru hapus animasi tutup
  requestAnimationFrame(() => {
    splash.classList.remove('door-close');
  });
  mainContent.classList.remove('show');
  // Reset timer biar nggak langsung ke-trigger lagi
  resetActivity();
}

function cekIdle() {
  const sekarang = Date.now();
  // Kalau tab lagi disembunyiin, jangan dihitung dari sini
  // karena dihitung lewat visibilitychange
  if (document.hidden) return;
  if (sekarang - lastActivity >= IDLE_LIMIT) {
    kembaliKeSplash();
  }
}

function startIdleWatcher() {
  // Reset tiap ada aktivitas
  const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel', 'click'];
  events.forEach(ev => {
    document.addEventListener(ev, resetActivity, { passive: true });
  });

  // Cek tiap 30 detik
  if (idleTimer) clearInterval(idleTimer);
  idleTimer = setInterval(cekIdle, 30000);

  // Kalau pindah tab / minimize / lock HP
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenStart = Date.now();
    } else {
      // Baru balik ke tab
      if (hiddenStart) {
        const lamaPergi = Date.now() - hiddenStart;
        hiddenStart = null;
        if (lamaPergi >= IDLE_LIMIT) {
          kembaliKeSplash();
          return;
        }
      }
      resetActivity();
    }
  });
}

// Jalankan watcher secepatnya
startIdleWatcher();

// ===== 1. SPLASH =====
document.addEventListener('DOMContentLoaded', () => {
  const btnBuka = document.getElementById('btnBuka');
  const splash = document.getElementById('splash');
  const mainContent = document.getElementById('mainContent');
  const notifSound = document.getElementById('notifSound');

  if (!btnBuka || !splash || !mainContent) return;

  btnBuka.addEventListener('click', () => {
    if (notifSound) notifSound.play().catch(e => console.log('Audio gagal:', e));
    splash.classList.add('door-close');
    resetActivity(); // User aktif lagi, reset timer 15 menit
    setTimeout(() => {
      splash.style.display = 'none';
      mainContent.classList.add('show');
    }, 800);
  });
});

// ===== 2. JUDUL BERJALAN =====
const prefix = "SUPERoJEK | ";
let runningText = "Layanan Ojek Lokal Andalan Anda ";
setInterval(function() {
  runningText = runningText.substring(1) + runningText.substring(0, 1);
  document.title = prefix + runningText;
}, 200);

// ===== 3. MODAL =====
function openModal(type) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modalTitle');
  const text = document.getElementById('modalText');
  const wa = document.getElementById('modalWa');
  if (!modal) return;

  // Buka modal juga dihitung aktivitas
  resetActivity();

  if (type === 'gabungan') {
    title.innerText = 'Pesanan Gabungan';
    text.innerHTML = `<p><b>Silahkan Tentukan Lokasi Via Whatsapp Admin.</b></p><ul><li>✅ Titik Lokasi Ke 1, Toko/Resto</li><li>✅ Titik Lokasi Ke 2, Toko/Resto</li><li>✅ Titik Pengantaran Pesanan</li></ul><br><p><b>Chat Admin ya! ☺️🙏🏻</b></p>`;
    wa.href = 'https://wa.me/628133324466?text=Halo%20admin%20Superojek%2C%20Saya%20Mau%20Order%20Gabungan%20nih....';
  }

  if (type === 'daftarmember') {
    title.innerText = 'Daftar Member';
    text.innerHTML = `<p><b>Member SuperClub.</b></p><ul><li>✅ Prioritas alokasi driver saat jam sibuk</li><li>✅ Akses semua layanan (Food, Belanja, Ride).</li><li>✅ Diskon Ongkir minimal Order 4 Pesanan sekaligus.</li><li>✅ Daftar Member Antar Jemput periode tertentu untuk mendapatkan Ongkir yang lebih murah.</li></ul><br><p><b>Untuk daftar member dan syaratnya silakan chat admin. ☺️🙏🏻</b></p>`;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20ingin%20daftar%20Member%20SuperClub%20nih...';
  }

  if (type === 'layanan') {
    title.innerText = 'Layanan SuperOjek';
    text.innerHTML = `<p><b>1. OjekRide</b></p><p><b>2. OjekFood</b></p><p><b>3. Pesanan Gabungan</b></p><p><b>4. Member SuperClub</b></p><br><p style="font-size:12px;color:#666">*Cek tarif bisa chat admin, tarif dapat berubah sesuai jarak & waktu pengantaran</p><br><p style="display:flex;align-items:center;gap:8px"><img width="25" height="25" src="icons8-get-cash.gif" alt=""><span>Pembayaran bisa dengan Tunai & QRIS</span></p>`;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20mau%20tanya%20detail%20TARIF%20%26%20LAYANAN';
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('modal');
  if (modal) modal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
  });
});
