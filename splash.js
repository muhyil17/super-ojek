document.addEventListener('DOMContentLoaded', () => {
  const btnBuka = document.getElementById('btnBuka');
  const splash = document.getElementById('splash');
  const mainContent = document.getElementById('mainContent');
  const notifSound = document.getElementById('notifSound');

  if (!btnBuka ||!splash ||!mainContent) return;

  btnBuka.addEventListener('click', () => {
    if (notifSound) {
      notifSound.play().catch(e => console.log('Audio gagal:', e));
    }

    splash.classList.add('door-close');

    setTimeout(() => {
      splash.style.display = 'none';
      mainContent.classList.add('show');
    }, 1000);
  });
});
