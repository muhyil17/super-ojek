// ===== 0. SETTING IDLE =====
// BUAT NGETES: ganti jadi 10 * 1000 dulu kalau mau ngetes cepet
// Kalau udah jalan, balikin lagi ke 5 * 60 * 1000
const IDLE_LIMIT = 5 * 60 * 1000; // 5 menit
let lastActivity = Date.now();
let hiddenStart = null;
let idleTimer = null;

function resetActivity() {
  lastActivity = Date.now();
  // console.log('[Idle] Aktivitas, timer reset');
}

function kembaliKeSplash() {
  const splash = document.getElementById('splash');
  const mainContent = document.getElementById('mainContent');
  if (!splash || !mainContent) return;

  // FIX: ceknya dari mainContent, bukan dari style.display
  // Kalau mainContent gak ada class 'show', berarti posisi masih di Splash
  if (!mainContent.classList.contains('show')) {
    console.log('[Idle] Udah di Splash, skip');
    return;
  }

  console.log('[Idle] 5 menit tidak aktif, balik ke Splash!');
  mainContent.classList.remove('show');

  // Munculin splash lagi
  splash.style.display = 'flex';
  // Paksa browser baca ulang layout biar transisi jalan
  void splash.offsetWidth;
  splash.classList.remove('door-close');

  resetActivity();
}

function cekIdle() {
  if (document.hidden) return;
  const diamBerapaLama = Date.now() - lastActivity;
  console.log('[Idle] Cek, diem selama: ' + Math.floor(diamBerapaLama / 1000) + ' detik');
  if (diamBerapaLama >= IDLE_LIMIT) {
    kembaliKeSplash();
  }
}

function startIdleWatcher() {
  const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel', 'click'];
  events.forEach(ev => {
    document.addEventListener(ev, resetActivity, { passive: true });
  });

  if (idleTimer) clearInterval(idleTimer);
  idleTimer = setInterval(cekIdle, 10000); // cek tiap 10 detik biar keliatan di console

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenStart = Date.now();
      console.log('[Idle] Tab disembunyiin');
    } else {
      console.log('[Idle] Balik ke tab');
      if (hiddenStart) {
        const lamaPergi = Date.now() - hiddenStart;
        hiddenStart = null;
        console.log('[Idle] Pergi selama: ' + Math.floor(lamaPergi / 1000) + ' detik');
        if (lamaPergi >= IDLE_LIMIT) {
          kembaliKeSplash();
          return;
        }
      }
      resetActivity();
    }
  });
}

startIdleWatcher();

// ===== 1. SPLASH + SOUND FIX =====
document.addEventListener('DOMContentLoaded', () => {
  const btnBuka = document.getElementById('btnBuka');
  const splash = document.getElementById('splash');
  const mainContent = document.getElementById('mainContent');
  const notifSound = document.getElementById('notifSound');

  if (!btnBuka || !splash || !mainContent) return;

  function unlockAudio() {
    if (!notifSound) return;
    notifSound.muted = true;
    notifSound.play().then(() => {
      notifSound.pause();
      notifSound.currentTime = 0;
      notifSound.muted = false;
    }).catch(() => {});
    document.removeEventListener('touchstart', unlockAudio);
    document.removeEventListener('click', unlockAudio);
  }
  document.addEventListener('touchstart', unlockAudio, { passive: true });
  document.addEventListener('click', unlockAudio);

  btnBuka.addEventListener('click', () => {
    if (notifSound) {
      notifSound.currentTime = 0;
      notifSound.volume = 1;
      notifSound.muted = false;
      notifSound.play().catch(e => console.log('[Audio] Gagal bunyi:', e));
    }
    splash.classList.add('door-close');
    resetActivity();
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
