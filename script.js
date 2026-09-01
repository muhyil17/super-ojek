const prefix = "SUPERoJEK | ";
let runningText = "Layanan Ojek Lokal Andalan Anda ";

setInterval(function() {
  runningText = runningText.substring(1) + runningText.substring(0, 1);
  document.title = prefix + runningText;
}, 200);

function openModal(type) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modalTitle');
  const text = document.getElementById('modalText');
  const wa = document.getElementById('modalWa');

  if(type === 'gabungan') {
    title.innerText = 'Pesanan Gabungan';
    text.innerHTML = `
      <b>
      <p>Silahkan Tentukan Lokasi Via Whatsapp Admin.</p>
      <ul style="padding-left: 1.2rem;">
        <li>✅ Titik Lokasi Ke 1 , Toko/Resto</li>
        <li>✅ Titik Lokasi Ke 2 , Toko/Resto</li>
        <li>✅ Titik Pengantaran Pesanan</li>
      </ul>
      <b>
      <p>Chat Admin ya!☺️🙏🏻</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text="Halo%20admin%20Superojek, Saya%20Mau%20Order%20Gabungan%20nih....';
  }

  if(type === 'daftarmember') {
    title.innerText = 'Daftar Member';
    text.innerHTML = `
      <b>
      <p>Member SuperClub.</p>
      <ul style="padding-left: 1.2rem;">
        <li>✅ Prioritas alokasi driver saat jam sibuk</li>
        <li>✅ Akses semua layanan (Food, Belanja, Ride).</li>
        <li>✅ Diskon Ongkir minimal Order 4 Pesanan sekaligus.</li>
        <li>✅ Daftar Member Antar Jemput periode tertentu untuk mendapatkan Ongkir yang lebih murah.</li>
      </ul>
      <b>
      <p>Untuk daftar member dan syaratnya silakan chat admin.☺️🙏🏻</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20ingin%20daftar%20Member%20SuperClub%20nih...';
  }

  if(type === 'layanan') {
    title.innerText = 'Layanan SuperOjek';
    text.innerHTML = `
      <p><b>1. OjekRide</p>
      <p><b>2. OjekFood</p>
      <p><b>3. Pesanan Gabungan</p>
      <p><b>4. Member SuperClub</p>
      <p style="font-size: 0.75rem; color: #6b7280;">*Cek tarif bisa chat admin, tarif dapat berubah sesuai jarak & waktu pengantaran</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20mau%20tanya%20detail%20TARIF%20%26%20LAYANAN';
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

document.getElementById('modal').addEventListener('click', function(e) {
  if(e.target === this) closeModal();
});
