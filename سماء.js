// ===== AUTO RELOAD v2.2 - SILENT MODE 5 MENIT =====
(function() {
  let lastVersion = localStorage.getItem('webVersion');
  let isChecking = false;
  const CHECK_INTERVAL = 300000; // 5 menit = 300000ms

  async function cekUpdate() {
    if(isChecking) return;
    isChecking = true;

    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if (!res.ok) throw new Error('Fetch gagal: ' + res.status);

      const versionBaru = (await res.text()).trim();
      console.log(`[AutoReload] Cek versi terbaru Server dari: ${versionBaru} | Lokal: ${lastVersion || 'kosong'}`);

      if (lastVersion && lastVersion!== versionBaru) {
        console.warn(`[AutoReload] UPDATE TERDETEKSI! ${lastVersion} → ${versionBaru}`);
        console.log(`[AutoReload] Reload otomatis dalam 3 detik...`);

        localStorage.setItem('webVersion', versionBaru);

        // Auto reload senyap 3 detik kemudian
        setTimeout(()=>{
          console.log('[AutoReload] Reload halaman sekarang');
          location.reload(true);
        }, 3000);
        return;
      }

      if(!lastVersion) {
        console.log('[AutoReload] Versi pertama disimpan:', versionBaru);
      } else {
        console.log('[AutoReload] Versi masih sama.');
      }

      localStorage.setItem('webVersion', versionBaru);
      lastVersion = versionBaru;

    } catch(err) {
      console.error('[AutoReload] Gagal cek update:', err);
    }
    isChecking = false;
  }

  // Jalan pas load + tiap 5 menit
  document.addEventListener('DOMContentLoaded', ()=>{
    console.log(`[AutoReload] Server Terhubung. Data Terbaru Masuk Setiap ${CHECK_INTERVAL/1000/60} menit`);
    cekUpdate(); // cek langsung pas pertama load
    setInterval(cekUpdate, CHECK_INTERVAL);
  });
})();
