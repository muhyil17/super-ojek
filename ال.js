const prefix = "SUPERoJEK | ";
let runningText = "Layanan Ojek Lokal Andalan Anda ";

// 1. Animasi Teks Judul Browser
setInterval(function() {
  runningText = runningText.substring(1) + runningText.substring(0, 1);
  document.title = prefix + runningText;
}, 200);

// 2. Fungsi Buka Modal
function openModal(type) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modalTitle');
  const text = document.getElementById('modalText');
  const wa = document.getElementById('modalWa');

  if (!modal) return; // Mencegah error jika elemen modal tidak ditemukan

  if (type === 'gabungan') {
    title.innerText = 'Pesanan Gabungan';
    text.innerHTML = `
      <p class="font-bold">Silahkan Tentukan Lokasi Via Whatsapp Admin.</p>
      <ul style="padding-left: 1.2rem;">
        <li>✅ Titik Lokasi Ke 1 , Toko/Resto</li>
        <li>✅ Titik Lokasi Ke 2 , Toko/Resto</li>
        <li>✅ Titik Pengantaran Pesanan</li>
      </ul>
      <br>
      <p class="font-bold">Chat Admin ya!☺️🙏🏻</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20admin%20Superojek%2C%20Saya%20Mau%20Order%20Gabungan%20nih....';
  }

  if (type === 'daftarmember') {
    title.innerText = 'Daftar Member';
    text.innerHTML = `
      <p class="font-bold">Member SuperClub.</p>
      <ul style="padding-left: 1.2rem;">
        <li>✅ Prioritas alokasi driver saat jam sibuk</li>
        <li>✅ Akses semua layanan (Food, Belanja, Ride).</li>
        <li>✅ Diskon Ongkir minimal Order 4 Pesanan sekaligus.</li>
        <li>✅ Daftar Member Antar Jemput periode tertentu untuk mendapatkan Ongkir yang lebih murah.</li>
      </ul>
      <br>
      <p class="font-bold">Untuk daftar member dan syaratnya silakan chat admin.☺️🙏🏻</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20ingin%20daftar%20Member%20SuperClub%20nih...';
  }

  if (type === 'layanan') {
    title.innerText = 'Layanan SuperOjek';
    text.innerHTML = `
      <p><b>1. OjekRide</b></p>
      <p><b>2. OjekFood</b></p>
      <p><b>3. Pesanan Gabungan</b></p>
      <p><b>4. Member SuperClub</b></p>
      <br>
      <p style="font-size: 0.75rem; color: #6b7280;">*Cek tarif bisa chat admin, tarif dapat berubah sesuai jarak & waktu pengantaran</p>
      <br>
      <p class="text-xs text-gray-500 flex items-center gap-1.5">
      <img width="25" height="25" src="icons8-get-cash.gif" alt="Gif">
      <span>Pembayaran bisa dengan Tunai & QRIS</span></p>      
    `;
      
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20mau%20tanya%20detail%20TARIF%20%26%20LAYANAN';
  }

  modal.classList.remove('hidden');
}

// 3. Fungsi Tutup Modal
function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

// 4. Event Listener (Memastikan DOM Sudah Selesai Dimuat Sebelum Dipanggil)
document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === this) closeModal();
    });
  }
});

<!-- SCRIPT SPLASH TANPA AUTO SKIP -->
 
    const btnBuka = document.getElementById('btnBuka');
    const splash = document.getElementById('splash');
    const mainContent = document.getElementById('mainContent');
    const notifSound = document.getElementById('notifSound');

    btnBuka.addEventListener('click', () => {
      notifSound.play().catch(e => console.log('Audio gagal:', e));
      splash.classList.add('door-close');
      setTimeout(() => {
        splash.style.display = 'none';
        mainContent.classList.add('show');
      }, 1000);
    });
  
