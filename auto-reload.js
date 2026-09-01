// auto-reload.js - Cek update otomatis senyap
(function() {
  let lastVersion = localStorage.getItem('webVersion'); 

  async function cekUpdate() {
    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if (!res.ok) return; 
      const versionBaru = (await res.text()).trim();
      
      console.log('Cek versi:', versionBaru, '| Di HP:', lastVersion);

      // Kalau ada update langsung reload senyap
      if (lastVersion && lastVersion !== versionBaru) {
        console.log('Update ditemukan. Reload...');
        localStorage.setItem('webVersion', versionBaru); // update dulu biar gak reload terus
        location.reload(); // reload langsung
        return;
      }
      
      // Simpan versi baru
      localStorage.setItem('webVersion', versionBaru); 
      lastVersion = versionBaru;

    } catch(err) {
      console.log('Gagal cek update:', err);
    }
  }

  // Cek setiap 10 detik
  setInterval(cekUpdate, 60000); 
  cekUpdate();
})();

const prefix = "SUPERoJEK | ";
let runningText = "Layanan Ojek Lokal Andalan Anda ";

setInterval(function() {
  runningText = runningText.substring(1) + runningText.substring(0, 1);
  document.title = prefix + runningText;
}, 200);
