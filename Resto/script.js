(() => { 
  const SO_API_URL = "https://script.google.com/macros/s/AKfycbwCmS8vGWMN0UN8Qd5xGhmyi0PGb0k25Bn7lV6yh6u3oj6KnS73GCoRktUtceN78rAtGQ/exec"; // ganti ini
  let so_semuaData = [];

  const el = {
    loadingSimpan: document.getElementById('loading'),
    loadingTabel: document.getElementById('loadingTabel'),
    toast: document.getElementById('toast'),
    tbody: document.getElementById('tbodyResto'),
    search: document.getElementById('searchInput'),
    modal: document.getElementById('modal'),
    form: document.getElementById('formResto')
  };

  function so_showLoadingSimpan(show) { el.loadingSimpan.classList.toggle('hidden',!show); }
  function so_showLoadingTabel(show) { el.loadingTabel.classList.toggle('hidden',!show); }
  function so_showToast(pesan, warna = 'bg-green-600') {
    el.toast.innerText = pesan;
    el.toast.className = `fixed top-5 right-5 ${warna} text-white px-4 py-3 rounded-lg shadow-lg z-40`;
    el.toast.classList.remove('hidden');
    setTimeout(() => el.toast.classList.add('hidden'), 3000);
  }

  async function so_getData() {
    so_showLoadingTabel(true);
    try {
      let res = await fetch(SO_API_URL + '?t=' + Date.now());
      let json = await res.json();
      console.log("Data dari sheet:", json);
      let data = Array.isArray(json)? json : json.data || [];
      so_showLoadingTabel(false);
      return data;
    } catch (err) {
      console.error("Error fetch:", err);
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
      so_semuaData = [];
    } catch (err) {
      so_showToast("Gagal menyimpan data!", "bg-red-600");
    }
    so_showLoadingSimpan(false);
  }

  async function so_renderTabel() {
    if(so_semuaData.length === 0){ so_semuaData = await so_getData(); }
    let filter = el.search.value.toLowerCase().trim();
    el.tbody.innerHTML = '';

    let hasilFilter = so_semuaData.filter(r => {
      if(!r) return false;
      const nama = String(r.nama || '').toLowerCase();
      const alamat = String(r.alamat || '').toLowerCase();
      const wa = String(r.wa || '');
      return nama.includes(filter) || alamat.includes(filter) || wa.includes(filter);
    });

    if(hasilFilter.length === 0){
      el.tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-500">Data tidak ditemukan</td></tr>`;
      return;
    }

    el.tbody.innerHTML = hasilFilter.map((r, i) => `
      <tr class="hover:bg-gray-50">
        <td class="px-4 py-3">${i+1}</td>
        <td class="px-4 py-3 font-semibold">${r.nama || '-'}</td>
        <td class="px-4 py-3"><a href="https://wa.me/${r.wa}" target="_blank" class="text-green-600 hover:underline">${r.wa || '-'}</a></td>
        <td class="px-4 py-3">${r.alamat || '-'}</td>
        <td class="px-4 py-3">${r.maps? `<a href="${r.maps}" target="_blank" class="text-blue-600 hover:underline">Lihat Maps</a>` : '-'}</td>
        <td class="px-4 py-3">${r.jam || '-'}</td>
        <td class="px-4 py-3 text-center">
          <button data-id="${r.id}" class="so-btn-edit text-blue-600 hover:underline mr-2">Edit</button>
          <button data-id="${r.id}" class="so-btn-hapus text-red-600 hover:underline">Hapus</button>
        </td>
      </tr>
    `).join('');
  }

  function so_bukaModal(id = null) {
    el.modal.classList.remove('hidden');
    el.form.reset();
    if(id!== null && id!== '') {
      let data = so_semuaData.find(d => String(d.id) === String(id));
      if(!data) return;
      document.getElementById('modalTitle').innerText = 'Edit Resto';
      document.getElementById('editId').value = data.id;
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
  
  function so_tutupModal() { el.modal.classList.add('hidden'); }
  async function so_hapusResto(id) {
    if(confirm('Yakin mau hapus resto ini?')) {
      await so_kirimData({action: "delete", id: id});
      so_renderTabel();
    }
  }

  document.getElementById('btnTambah').addEventListener('click', () => so_bukaModal());
  document.getElementById('btnBatal').addEventListener('click', so_tutupModal);
  el.search.addEventListener('input', so_renderTabel);
  el.tbody.addEventListener('click', (e) => {
    if(e.target.classList.contains('so-btn-edit')){ so_bukaModal(e.target.dataset.id); }
    if(e.target.classList.contains('so-btn-hapus')){ so_hapusResto(e.target.dataset.id); }
  });
  el.form.addEventListener('submit', async function(e) {
    e.preventDefault();
    let id = document.getElementById('editId').value;
    let payload = {
      nama: document.getElementById('nama').value,
      wa: document.getElementById('wa').value,
      alamat: document.getElementById('alamat').value,
      maps: document.getElementById('maps').value,
      jam: document.getElementById('jam').value,
    };
    payload.action = id === ''? "add" : "edit";
    if(id!== '') payload.id = id;
    await so_kirimData(payload);
    so_renderTabel();
    so_tutupModal();
  });

  so_renderTabel(); 
})();
