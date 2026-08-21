// AUTO RELOAD JIKA ADA UPDATE
(function(){
  let lastVersion = localStorage.getItem('webVersion');

  async function cekUpdate() {
    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if(!res.ok) return; // kalau 404 diem aja
      const versionBaru = (await res.text()).trim();

      console.log('Cek versi:', versionBaru);

      if(!lastVersion){
        localStorage.setItem('webVersion', versionBaru);
        lastVersion = versionBaru;
        return;
      }

      if (lastVersion!== versionBaru) {
        console.log('UPDATE DITEMUKAN! RELOAD SEKARANG');
        localStorage.setItem('webVersion', versionBaru);
        window.location.reload(true); // reload kasar
      }
    } catch(err) {
      console.error('ERROR CEK UPDATE:', err);
    }
  }

  setInterval(cekUpdate, 10000);
  cekUpdate();
})();
