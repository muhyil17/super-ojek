document.addEventListener('DOMContentLoaded', () => {
  const btnBuka = document.getElementById('btnBuka');
  const splash = document.getElementById('splash');
  const mainContent = document.getElementById('mainContent');
  const notifSound = document.getElementById('notifSound');

  // Kalau elemen tidak ada, stop
  if (!btnBuka || !splash || !mainContent) return;

  btnBuka.addEventListener('click', () => {
    // 1. Mainkan suara
    if (notifSound) {
      notifSound.play().catch(e => console.log('Audio gagal:', e));
    }

    // 2. Kasih animasi buka
    splash.classList.add('door-close');

    // 3. Setelah 1 detik, munculin konten utama
    setTimeout(() => {
      splash.style.display = 'none';
      mainContent.classList.add('show');
    }, 1000);
  });
});
