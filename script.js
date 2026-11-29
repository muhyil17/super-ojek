// ===== 1. SPLASH =====
document.addEventListener('DOMContentLoaded', () => {
  const btnBuka = document.getElementById('btnBuka');
  const splash = document.getElementById('splash');
  const mainContent = document.getElementById('mainContent');
  const notifSound = document.getElementById('notifSound');

  if (window.location.search.includes('reload')) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  if (!btnBuka || !splash || !mainContent) return;

  btnBuka.addEventListener('click', () => {
    if (notifSound) notifSound.play().catch(e => console.log('Audio gagal:', e));
    splash.classList.add('door-close');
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

// ===== 4. AUTO RELOAD =====
(function() {
  let lastVersion = localStorage.getItem('webVersion');
  let isChecking = false;
  const CHECK_INTERVAL = 300000; // 5 menit

  async function cekUpdate() {
    if (isChecking) return;
    isChecking = true;
    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {
        cache: "no-store",
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        }
      });
      if (!res.ok) throw new Error('Fetch gagal: ' + res.status);

      const versionBaru = (await res.text()).trim();

      if (lastVersion && lastVersion !== versionBaru) {
        localStorage.setItem('webVersion', versionBaru);
        lastVersion = versionBaru;
        setTimeout(() => {
          window.location.reload();
        }, 3000);
        return;
      }

      localStorage.setItem('webVersion', versionBaru);
      lastVersion = versionBaru;
    } catch (err) {
      console.error('[AutoReload] Gagal cek:', err);
    } finally {
      isChecking = false;
    }
  }

  if (window.location.search.includes('reload')) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      cekUpdate();
      setInterval(cekUpdate, CHECK_INTERVAL);
    });
  } else {
    cekUpdate();
    setInterval(cekUpdate, CHECK_INTERVAL);
  }
})();
