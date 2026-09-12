// ===== AUTO RELOAD v1.0 =====
(function() {
  let lastVersion = localStorage.getItem('webVersion'); 
  
  async function cekUpdate() {
    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if (!res.ok) return; 
      
      const versionBaru = (await res.text()).trim();
      
      if (lastVersion && lastVersion !== versionBaru) {
        localStorage.setItem('webVersion', versionBaru);
        if(confirm('Ada update baru. Reload halaman?')){
          location.reload(true); 
        }
        return;
      }
      
      localStorage.setItem('webVersion', versionBaru); 
      lastVersion = versionBaru;
    } catch(err) { 
      console.log('Gagal cek update:', err); 
    }
  }
  
  // Cek tiap 60 detik
  setInterval(cekUpdate, 60000); 
  cekUpdate(); // cek pas pertama load
})();
