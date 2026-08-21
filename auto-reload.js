// auto-reload.js - Cek update otomatis dari version.txt
(function() {
  let lastVersion = localStorage.getItem('webVersion'); 

  async function cekUpdate() {
    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if (!res.ok) return; // kalau 404 diem aja biar gak error terus
      const versionBaru = (await res.text()).trim();
      
      console.log('Versi sekarang:', versionBaru, '| Versi di HP:', lastVersion);

      // Kalau udah ada versi sebelumnya DAN beda = reload
      if (lastVersion && lastVersion !== versionBaru) {
        console.log('Ada update baru. Reload...');
        alert('Ada update baru! Halaman akan di-refresh');
        localStorage.setItem('webVersion', versionBaru); // update dulu biar gak reload terus
        location.reload();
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
  setInterval(cekUpdate, 10000); 
  cekUpdate(); // cek pertama kali pas load
})();
