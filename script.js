// Splash di halaman depan
document.addEventListener('DOMContentLoaded', () => {
  const btnBuka = document.getElementById('btnBuka');
  const notifSound = document.getElementById('notifSound');
  if (!btnBuka) return;

  btnBuka.addEventListener('click', () => {
    if (notifSound) {
      notifSound.currentTime = 0;
      notifSound.volume = 1;
      notifSound.play().catch(() => {});
    }
    // Kasih izin masuk ke /akses/
    sessionStorage.setItem('superojek_akses', '1');
    sessionStorage.setItem('superojek_masuk', Date.now().toString());

    // Kasih jeda dikit biar suara kedengeran, baru pindah
    setTimeout(() => {
      window.location.href = '/akses/';
    }, 400);
  });
});

// Judul berjalan
const prefix = "SUPERoJEK | ";
let runningText = "Layanan Ojek Lokal Andalan Anda ";
setInterval(function() {
  runningText = runningText.substring(1) + runningText.substring(0, 1);
  document.title = prefix + runningText;
}, 200);
