// auto-reload.js - Cek update otomatis senyap
(function() {
  let lastVersion = localStorage.getItem('webVersion'); 

  async function cekUpdate() {
    try {
      const res = await fetch('/version.txt?t=' + Date.now(), {cache: "no-store"});
      if (!res.ok) return; 
      const versionBaru = (await res.text()).trim();
      
      console.log('Cek versi:', versionBaru, '| Di HP:', lastVersion);

      // Kalau ada update langsung reload senyap
      if (lastVersion && lastVersion !== versionBaru) {
        console.log('Update ditemukan. Reload...');
        localStorage.setItem('webVersion', versionBaru); // update dulu biar gak reload terus
        location.reload(); // reload langsung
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
  setInterval(cekUpdate, 60000); 
  cekUpdate();
})();

const API_URL = "https://script.google.com/macros/s/AKfycbxIEv51_ioXSMDAQ4DSdxTwumQgKjyGNN2Qn6aL15b8Z3bCwlRj00QyycU2G6e2NlCd/exec"; // PENTING: ganti ini
    let semuaData = [];

    function showLoading(show) {
      document.getElementById('loading').classList.toggle('hidden', !show);
    }

    function showToast(pesan, warna = 'bg-green-600') {
      let toast = document.getElementById('toast');
      toast.innerText = pesan;
      toast.className = `fixed top-5 right-5 ${warna} text-white px-4 py-3 rounded-lg shadow-lg z-40`;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3000); // ilang 3 detik
    }

    async function getData() {
      let res = await fetch(API_URL);
      return await res.json();
    }

    async function kirimData(payload) {
      showLoading(true);
      try {
        await fetch(API_URL, {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify(payload)
        });
        showToast("Data berhasil disimpan!");
      } catch (err) {
        showToast("Gagal menyimpan data!", "bg-red-600");
      }
      showLoading(false);
    }

    async function renderTabel() {
      showLoading(true);
      semuaData = await getData();
      let tbody = document.getElementById('tbodyResto');
      let filter = document.getElementById('searchInput').value.toLowerCase();
      tbody.innerHTML = '';

      semuaData.filter(r =>
        r.nama.toLowerCase().includes(filter) ||
        r.alamat.toLowerCase().includes(filter) ||
        r.wa.includes(filter)
      ).forEach((r, i) => {
        tbody.innerHTML += `
          <tr class="hover:bg-gray-50">
            <td class="px-4 py-3">${i+1}</td>
            <td class="px-4 py-3 font-semibold">${r.nama}</td>
            <td class="px-4 py-3"><a href="https://wa.me/${r.wa}" target="_blank" class="text-green-600 hover:underline">${r.wa}</a></td>
            <td class="px-4 py-3">${r.alamat}</td>
            <td class="px-4 py-3"><a href="${r.maps}" target="_blank" class="text-blue-600 hover:underline">Lihat Maps</a></td>
            <td class="px-4 py-3">${r.jam}</td>
            <td class="px-4 py-3 text-center">
              <button onclick="editResto(${r.id})" class="text-blue-600 hover:underline mr-2">Edit</button>
              <button onclick="hapusResto(${r.id})" class="text-red-600 hover:underline">Hapus</button>
            </td>
          </tr>
        `;
      });
      showLoading(false);
    }

    function bukaModal(id = null) {
      document.getElementById('modal').classList.remove('hidden');
      document.getElementById('formResto').reset();
      if(id!== null) {
        let data = semuaData.find(d => d.id === id);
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

    function tutupModal() {
      document.getElementById('modal').classList.add('hidden');
    }

    function editResto(id) {
      bukaModal(id);
    }

    async function hapusResto(id) {
      if(confirm('Yakin mau hapus resto ini?')) {
        await kirimData({action: "delete", id: id});
        renderTabel();
      }
    }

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

      if(id === '') {
        payload.action = "add";
      } else {
        payload.action = "edit";
        payload.id = parseInt(id);
      }

      await kirimData(payload);
      renderTabel();
      tutupModal();
    });

    renderTabel();

