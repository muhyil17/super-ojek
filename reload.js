// ===== AUTO RELOAD v2.0 - Console + Toast =====
(function() {
  let lastVersion = localStorage.getItem('webVersion');
  let isChecking = false;

  // Fungsi bikin toast notifikasi
  function showToast(msg, type = 'info') {
    let toast = document.getElementById('autoReloadToast');
    if(!toast){
      toast = document.createElement('div');
      toast.id = 'autoReloadToast';
      document.body.appendChild(toast);
    }

    let bg = type === 'update'? 'bg-blue-600' : type === 'error'? 'bg-red-600' : 'bg-gray-700';
    toast.className = `fixed top-5 right-5 ${bg} text-white px-4 py-3 rounded-lg shadow-lg z-[9999] transition-all duration-300`;
    toast.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
        <span>${msg}</span>
      </div>
    `;
    toast.style.opacity = '1';
    setTimeout(()=>{ toast.style.opacity = '0'; }, 4000);
  }

  async function cekUpdate() {
    if(isChecking) return;
    isChecking = true;

    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if (!res.ok) throw new Error('Fetch gagal: ' + res.status);

      const versionBaru = (await res.text()).trim();
      console.log(`[AutoReload] Cek versi... Server: ${versionBaru} | Lokal: ${lastVersion || 'kosong'}`);

      if (lastVersion && lastVersion!== versionBaru) {
        console.warn(`[AutoReload] UPDATE TERDETEKSI! ${lastVersion} → ${versionBaru}`);
        showToast(`Update baru tersedia! Reload 5 detik lagi...`, 'update');

        localStorage.setItem('webVersion', versionBaru);

        // Kasih waktu 5 detik buat baca toast, baru reload
        setTimeout(()=>{
          console.log('[AutoReload] Reload halaman sekarang');
          location.reload(true);
        }, 5000);
        return;
      }

      if(!lastVersion) console.log('[AutoReload] Versi pertama disimpan:', versionBaru);
      localStorage.setItem('webVersion', versionBaru);
      lastVersion = versionBaru;

    } catch(err) {
      console.error('[AutoReload] Gagal cek update:', err);
      showToast('Gagal cek update', 'error');
    }
    isChecking = false;
  }

  // Jalan pas load + tiap 60 detik
  document.addEventListener('DOMContentLoaded', ()=>{
    console.log('[AutoReload] Script aktif');
    cekUpdate();
    setInterval(cekUpdate, 60000);
  });
})();
