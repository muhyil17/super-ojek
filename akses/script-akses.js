// ===== PENGAMAN AKSES =====
// Kalau buka /akses/ langsung tanpa klik BUKA, tendang balik ke depan
(function() {
  const boleh = sessionStorage.getItem('superojek_akses');
  const masukKapan = parseInt(sessionStorage.getItem('superojek_masuk') || '0', 10);
  const sudahLama = Date.now() - masukKapan > 5 * 60 * 1000;

  if (boleh !== '1' || sudahLama) {
    sessionStorage.removeItem('superojek_akses');
    window.location.replace('/');
    return;
  }
})();

// ===== IDLE 5 MENIT -> BALIK KE DEPAN =====
const IDLE_LIMIT = 5 * 60 * 1000;
let lastActivity = Date.now();
let hiddenStart = null;

function resetActivity() { lastActivity = Date.now(); }

function balikKeDepan() {
  sessionStorage.removeItem('superojek_akses');
  sessionStorage.removeItem('superojek_masuk');
  window.location.replace('/');
}

setInterval(() => {
  if (document.hidden) return;
  if (Date.now() - lastActivity >= IDLE_LIMIT) balikKeDepan();
}, 10000);

['mousemove','mousedown','keydown','touchstart','scroll','wheel','click'].forEach(ev => {
  document.addEventListener(ev, resetActivity, { passive: true });
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenStart = Date.now(); }
  else {
    if (hiddenStart && Date.now() - hiddenStart >= IDLE_LIMIT) { balikKeDepan(); return; }
    hiddenStart = null;
    resetActivity();
  }
});

// ===== MODAL (sama kayak lama) =====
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
    text.innerHTML = `<p><b>1. OjekRide</b></p><p><b>2. OjekFood</b></p><p><b>3. Pesanan Gabungan</b></p><p><b>4. Member SuperClub</b></p><br><p style="font-size:12px;color:#666">*Cek tarif bisa chat admin, tarif dapat berubah sesuai jarak & waktu pengantaran</p><br><p style="display:flex;align-items:center;gap:8px"><img width="25" height="25" src="/icons8-get-cash.gif" alt=""><span>Pembayaran bisa dengan Tunai & QRIS</span></p>`;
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
  if (modal) modal.addEventListener('click', function(e) { if (e.target === this) closeModal(); });
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeModal(); });
});
