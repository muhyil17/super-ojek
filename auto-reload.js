// ===== SCRIPT 1: AUTO RELOAD =====
(function() {
  let lastVersion = localStorage.getItem('webVersion'); 
  async function cekUpdate() {
    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if (!res.ok) return; 
      const versionBaru = (await res.text()).trim();
      if (lastVersion && lastVersion !== versionBaru) {
        localStorage.setItem('webVersion', versionBaru);
        location.reload(); 
        return;
      }
      localStorage.setItem('webVersion', versionBaru); 
      lastVersion = versionBaru;
    } catch(err) { console.log('Gagal cek update:', err); }
  }
  setInterval(cekUpdate, 60000); 
  cekUpdate();
})();

