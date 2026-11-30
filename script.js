// SUPERoJEK - Splash Depan
// BUKA -> Loading 5 detik + Sound -> pindah ke /akses/

document.addEventListener('DOMContentLoaded', () => {
  const btnBuka = document.getElementById('btnBuka');
  const notifSound = document.getElementById('notifSound');
  if (!btnBuka) return;

  let lagiLoading = false;

  btnBuka.addEventListener('click', () => {
    if (lagiLoading) return;
    lagiLoading = true;

    // 1. Ubah tombol jadi loading
    btnBuka.disabled = true;
    btnBuka.innerHTML = '<span class="spinner"></span><span>MEMBUKA...</span>';

    // 2. Putar suara
    if (notifSound) {
      notifSound.currentTime = 0;
      notifSound.volume = 1;
      notifSound.play().catch(() => {});
    }

    // 3. Kasih izin masuk ke /akses/
    sessionStorage.setItem('superojek_akses', '1');
    sessionStorage.setItem('superojek_masuk', Date.now().toString());

    // 4. Tunggu 5 detik, baru pindah
    setTimeout(() => {
      window.location.href = '/akses/';
    }, 5000);
  });
});

// Judul berjalan
const prefix = "SUPERoJEK | ";
let runningText = "Layanan Ojek Lokal Andalan Anda ";
setInterval(function() {
  runningText = runningText.substring(1) + runningText.substring(0, 1);
  document.title = prefix + runningText;
}, 200);
