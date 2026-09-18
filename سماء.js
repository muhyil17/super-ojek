// ===== AUTO RELOAD v2.3 - CLEAN MODE =====
(function() {
  let lastVersion = localStorage.getItem('webVersion');
  let isChecking = false;
  const CHECK_INTERVAL = 300000; // 5 menit

  async function cekUpdate() {
    if(isChecking) return;
    isChecking = true;

    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {
        cache: "no-store",
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        }
      });
      if (!res.ok) throw new Error('Fetch gagal: ' + res.status);

      const versionBaru = (await res.text()).trim();
      console.log(`[AutoReload] Cek: Server ${versionBaru} | Lokal: ${lastVersion || 'kosong'}`);

      if (lastVersion && lastVersion!== versionBaru) {
        console.warn(`[AutoReload] UPDATE! ${lastVersion} → ${versionBaru}`);

        localStorage.setItem('webVersion', versionBaru);
        lastVersion = versionBaru;

        setTimeout(()=>{
          console.log('[AutoReload] Reload sekarang - CLEAN');
          // RELOAD BERSIH TANPA?reload=
          window.location.reload(true);
        }, 3000);
        return;
      }

      localStorage.setItem('webVersion', versionBaru);
      lastVersion = versionBaru;

    } catch(err) {
      console.error('[AutoReload] Gagal cek:', err);
    } finally {
      isChecking = false;
    }
  }

  // Bersihin sisa?reload= lama kalau ada
  if (window.location.search.includes('reload')) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      cekUpdate();
      setInterval(cekUpdate, CHECK_INTERVAL);
    });
  } else {
    cekUpdate();
    setInterval(cekUpdate, CHECK_INTERVAL);
  }
})();
