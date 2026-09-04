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

// ===== SCRIPT 2: SUPERoJEK CRUD - VERSI FIX FINAL =====
(() => { 
  function _0x5abf(_0x121e3d,_0x5b9618){_0x121e3d=_0x121e3d-0x173;const _0x515040=_0x5150();let _0x5abf04=_0x515040[_0x121e3d];return _0x5abf04;}function _0x5150(){const _0x44bfd2=['298624TjuZRa','23551726vigJmn','979350tKIexf','45OwFVzU','4098tpgRrb','18voqDTN','1070050IkNhkT','https://script.google.com/macros/s/AKfycbypE8_YRka_s9L2vzo-l7HRoifVfYM_6Lti4BiDIPVaPjb1IQW31b72VXC1oM3ECpgf/exec','4432516wINbIV','105yRpHkW','3975yPLarq','88841EvxRBO'];_0x5150=function(){return _0x44bfd2;};return _0x5150();}const _0x411c07=_0x5abf;(function(_0x4b253f,_0x252160){const _0x3cefe9=_0x5abf,_0x3931cb=_0x4b253f();while(!![]){try{const _0x51b776=parseInt(_0x3cefe9(0x174))/0x1*(parseInt(_0x3cefe9(0x17a))/0x2)+parseInt(_0x3cefe9(0x177))/0x3+parseInt(_0x3cefe9(0x17d))/0x4+parseInt(_0x3cefe9(0x173))/0x5*(parseInt(_0x3cefe9(0x179))/0x6)+parseInt(_0x3cefe9(0x17e))/0x7*(-parseInt(_0x3cefe9(0x175))/0x8)+parseInt(_0x3cefe9(0x178))/0x9*(parseInt(_0x3cefe9(0x17b))/0xa)+-parseInt(_0x3cefe9(0x176))/0xb;if(_0x51b776===_0x252160)break;else _0x3931cb['push'](_0x3931cb['shift']());}catch(_0x5c9563){_0x3931cb['push'](_0x3931cb['shift']());}}}(_0x5150,0x95364));const SO_API_URL=_0x411c07(0x17c);let so_semuaData=[];
  function so_showLoadingSimpan(show) {
    document.getElementById('loading').classList.toggle('hidden', !show);
  }
  function so_showLoadingTabel(show) {
    document.getElementById('loadingTabel').classList.toggle('hidden', !show);
  }

  function so_showToast(pesan, warna = 'bg-green-600') {
    let toast = document.getElementById('toast');
    toast.innerText = pesan;
    toast.className = `fixed top-5 right-5 ${warna} text-white px-4 py-3 rounded-lg shadow-lg z-40`;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
  }

  async function so_getData() {
    so_showLoadingTabel(true);
    try {
      let res = await fetch(SO_API_URL);
      let json = await res.json();
      console.log("Data dari sheet:", json);
      
      // FIX: Tangani kalau return nya {data: [...]} atau langsung [...]
      let data = Array.isArray(json) ? json : json.data || [];
      
      so_showLoadingTabel(false);
      return data;
    } catch (err) {
      console.error("Error fetch:", err);
      so_showToast("Gagal memuat data! Cek Apps Script", "bg-red-600");
      so_showLoadingTabel(false);
      return [];
    }
  }

  async function so_kirimData(payload) {
    so_showLoadingSimpan(true);
    try {
      await fetch(SO_API_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(payload) });
      so_showToast("Data berhasil disimpan!");
      so_semuaData = []; // reset cache biar reload data baru
    } catch (err) {
      so_showToast("Gagal menyimpan data!", "bg-red-600");
    }
    so_showLoadingSimpan(false);
  }

  async function so_renderTabel() {
    if(so_semuaData.length === 0){
      so_semuaData = await so_getData();
    }
    
    let tbody = document.getElementById('tbodyResto');
    let filter = document.getElementById('searchInput').value.toLowerCase().trim();
    tbody.innerHTML = '';

    if(!Array.isArray(so_semuaData)){
      tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-red-500">Error: Data bukan array</td></tr>`;
      return;
    }

    // FIX UTAMA: Kasih kurung di tiap kondisi OR
    let hasilFilter = so_semuaData.filter(r => {
      if(!r) return false;
      let nama = (r.nama || '').toLowerCase();
      let alamat = (r.alamat || '').toLowerCase();
      let wa = (r.wa || '').toString();
      return nama.includes(filter) || alamat.includes(filter) || wa.includes(filter);
    });

    if(hasilFilter.length === 0){
      tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-500">Data tidak ditemukan</td></tr>`;
      return;
    }

    hasilFilter.forEach((r, i) => {
      tbody.innerHTML += `
        <tr class="hover:bg-gray-50">
          <td class="px-4 py-3">${i+1}</td>
          <td class="px-4 py-3 font-semibold">${r.nama || '-'}</td>
          <td class="px-4 py-3"><a href="https://wa.me/${r.wa}" target="_blank" class="text-green-600 hover:underline">${r.wa || '-'}</a></td>
          <td class="px-4 py-3">${r.alamat || '-'}</td>
          <td class="px-4 py-3">${r.maps ? `<a href="${r.maps}" target="_blank" class="text-blue-600 hover:underline">Lihat Maps</a>` : '-'}</td>
          <td class="px-4 py-3">${r.jam || '-'}</td>
          <td class="px-4 py-3 text-center">
            <button data-id="${r.id}" class="so-btn-edit text-blue-600 hover:underline mr-2">Edit</button>
            <button data-id="${r.id}" class="so-btn-hapus text-red-600 hover:underline">Hapus</button>
          </td>
        </tr>
      `;
    });
  }

  function so_bukaModal(id = null) {
    document.getElementById('modal').classList.remove('hidden');
    document.getElementById('formResto').reset();
    if(id !== null) {
      let data = so_semuaData.find(d => d.id == id); // pake == biar aman string/number
      if(!data) return;
      document.getElementById('modalTitle').innerText = 'Edit Resto';
      document.getElementById('editId').value = id;
      document.getElementById('nama').value = data.nama;
      document.getElementById('wa').value = data.wa;
      document.getElementById('alamat').value = data.alamat;
      document.getElementById('maps').value = data.maps;
      document.getElementById('jam').value = data.jam;
    } else {
      document.getElementById('modalTitle').innerText = 'Tambah Resto';
      document.getElementById('editId').value = '';
    }
  }
  function so_tutupModal() { document.getElementById('modal').classList.add('hidden'); }
  
  async function so_hapusResto(id) {
    if(confirm('Yakin mau hapus resto ini?')) {
      await so_kirimData({action: "delete", id: id});
      so_renderTabel();
    }
  }

  // Event Listeners
  document.getElementById('btnTambah').addEventListener('click', () => so_bukaModal());
  document.getElementById('btnBatal').addEventListener('click', so_tutupModal);
  document.getElementById('searchInput').addEventListener('input', so_renderTabel); // ganti ke input biar real-time

  document.getElementById('tbodyResto').addEventListener('click', (e) => {
    if(e.target.classList.contains('so-btn-edit')){ so_bukaModal(e.target.dataset.id); }
    if(e.target.classList.contains('so-btn-hapus')){ so_hapusResto(e.target.dataset.id); }
  });

  document.getElementById('formResto').addEventListener('submit', async function(e) {
    e.preventDefault();
    let id = document.getElementById('editId').value;
    let payload = {
      nama: document.getElementById('nama').value,
      wa: document.getElementById('wa').value,
      alamat: document.getElementById('alamat').value,
      maps: document.getElementById('maps').value,
      jam: document.getElementById('jam').value,
    };
    payload.action = id === '' ? "add" : "edit";
    if(id !== '') payload.id = id;

    await so_kirimData(payload);
    so_renderTabel();
    so_tutupModal();
  });

  so_renderTabel(); 
})();
