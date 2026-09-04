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

// ===== SCRIPT 2: SUPERoJEK CRUD =====
(() => { 
  const SO_API_URL = "https://script.google.com/macros/s/AKfycbxIEv51_ioXSMDAQ4DSdxTwumQgKjyGNN2Qn6aL15b8Z3bCwlRj00QyycU2G6e2NlCd/exec"; 
  let so_semuaData = [];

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
      if (!res.ok) throw new Error('Gagal fetch');
      let data = await res.json();
      console.log("Data dari sheet:", data); // buat debug
      so_showLoadingTabel(false);
      return data;
    } catch (err) {
      console.error(err);
      so_showToast("Gagal memuat data!", "bg-red-600");
      so_showLoadingTabel(false);
      return [];
    }
  }

  async function so_kirimData(payload) {
    so_showLoadingSimpan(true);
    try {
      await fetch(SO_API_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(payload) });
      so_showToast("Data berhasil disimpan!");
    } catch (err) {
      so_showToast("Gagal menyimpan data!", "bg-red-600");
    }
    so_showLoadingSimpan(false);
  }

  async function so_renderTabel() {
    if(so_semuaData.length === 0){ // biar gak fetch terus pas search
      so_semuaData = await so_getData();
    }
    
    let tbody = document.getElementById('tbodyResto');
    let filter = document.getElementById('searchInput').value.toLowerCase().trim(); // tambahin trim
    tbody.innerHTML = '';

    let hasilFilter = so_semuaData.filter(r =>
      (r.nama && r.nama.toLowerCase().includes(filter)) || // kasih cek r.nama ada gak
      (r.alamat && r.alamat.toLowerCase().includes(filter)) ||
      (r.wa && r.wa.includes(filter))
    );

    if(hasilFilter.length === 0){
      tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-500">Data tidak ditemukan</td></tr>`;
      return;
    }

    hasilFilter.forEach((r, i) => {
      tbody.innerHTML += `
        <tr class="hover:bg-gray-50">
          <td class="px-4 py-3">${i+1}</td>
          <td class="px-4 py-3 font-semibold">${r.nama}</td>
          <td class="px-4 py-3"><a href="https://wa.me/${r.wa}" target="_blank" class="text-green-600 hover:underline">${r.wa}</a></td>
          <td class="px-4 py-3">${r.alamat}</td>
          <td class="px-4 py-3"><a href="${r.maps}" target="_blank" class="text-blue-600 hover:underline">Lihat Maps</a></td>
          <td class="px-4 py-3">${r.jam}</td>
          <td class="px-4 py-3 text-center">
            <button data-id="${r.id}" class="so-btn-edit text-blue-600 hover:underline mr-2">Edit</button>
            <button data-id="${r.id}" class="so-btn-hapus text-red-600 hover:underline">Hapus</button>
          </td>
        </tr>
      `;
    });
  }

  function so_bukaModal(id = null) { /* ... sama seperti sebelumnya ... */
    document.getElementById('modal').classList.remove('hidden');
    document.getElementById('formResto').reset();
    if(id !== null) {
      let data = so_semuaData.find(d => d.id === id);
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
      so_semuaData = []; // reset biar fetch ulang
      so_renderTabel();
    }
  }

  // Event Listeners
  document.getElementById('btnTambah').addEventListener('click', () => so_bukaModal());
  document.getElementById('btnBatal').addEventListener('click', so_tutupModal);
  document.getElementById('searchInput').addEventListener('keyup', so_renderTabel); 

  document.getElementById('tbodyResto').addEventListener('click', (e) => {
    if(e.target.classList.contains('so-btn-edit')){ so_bukaModal(parseInt(e.target.dataset.id)); }
    if(e.target.classList.contains('so-btn-hapus')){ so_hapusResto(parseInt(e.target.dataset.id)); }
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
    if(id !== '') payload.id = parseInt(id);
    await so_kirimData(payload);
    so_semuaData = []; // reset biar fetch ulang
    so_renderTabel();
    so_tutupModal();
  });

  so_renderTabel(); // jalan pertama
})();
  so_renderTabel(); 
})();
