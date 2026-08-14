function openModal(type) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modalTitle');
  const text = document.getElementById('modalText');
  const wa = document.getElementById('modalWa');

  if(type === 'gabungan') {
    title.innerText = 'Pesanan Gabungan - Khusus Member';
    text.innerHTML = `
      <p>Layanan ini khusus untuk member SuperOjek.</p>
      <ul style="padding-left: 1.2rem;">
        <li>✅ Ongkir lebih hemat karena digabung</li>
        <li>✅ Min. order 2 titik</li>
        <li>✅ Jam: 10.00 - 16.00 WIB</li>
      </ul>
      <p>Daftar member via Chat Admin ya!☺️🙏🏻</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20ingin%20daftar%20MEMBER%20Pesanan%20Gabungan';
  }

  if(type === 'antarjemput') {
    title.innerText = 'Antar Jemput - Khusus Member';
    text.innerHTML = `
      <p>Layanan antar jemput khusus member SuperOjek.</p>
      <ul style="padding-left: 1.2rem;">
        <li>✅ Ongkir lebih hemat</li>
        <li>✅ Prioritas driver</li>
        <li>✅ Area: Blitar Kota & Selorejo</li>
      </ul>
      <p>Untuk daftar member dan syaratnya silakan chat admin.☺️🙏🏻</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20ingin%20daftar%20MEMBER%20Antar%20Jemput';
  }

  if(type === 'tarif') {
    title.innerText = 'Tarif & Layanan SuperOjek';
    text.innerHTML = `
      <p><b>1. Makanan & Minuman</b><br>Ongkir mulai 8rb. Estimasi 15-30 menit</p>
      <p><b>2. Belanja Barang</b><br>Ongkir mulai 7rb + jasa titip 3rb</p>
      <p><b>3. Pesanan Gabungan</b><br>Ongkir mulai 6rb. Khusus member</p>
      <p><b>4. Antar Jemput</b><br>Ongkir mulai 10rb. Khusus member</p>
      <p style="font-size: 0.75rem; color: #6b7280;">*Tarif bisa berubah tergantung jarak & waktu</p>
    `;
    wa.href = 'https://wa.me/6285136734468?text=Halo%20SuperOjek%2C%20saya%20mau%20tanya%20detail%20TARIF%20%26%20LAYAN';
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

document.getElementById('modal').addEventListener('click', function(e) {
  if(e.target === this) closeModal();
});
