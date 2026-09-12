// ===== RESTO APP v1.0 =====
(function(){
  const _0x33e170='https://script.google.com/macros/s/AKfycbwCmS8vGWMN0UN8Qd5xGhmyi0PGb0k25Bn7lV6yh6u3oj6KnS73GCoRktUtceN78rAtGQ/exec';
  let _0x5c358f=[];
  
  // Ambil element, kalau gak ada jadiin null aman
  const _0x3e751e={
    'loadingSimpan':document.getElementById('loadingSimpan'),
    'loadingTabel':document.getElementById('loadingTabel'),
    'toast':document.getElementById('toast'),
    'tbody':document.getElementById('tbodyResto'),
    'search':document.getElementById('searchInput'),
    'modal':document.getElementById('modal'),
    'form':document.getElementById('formResto')
  };

  // Fungsi helper biar gak error kalau null
  function safeToggle(el, className, state){
    if(el) el.classList.toggle(className, state);
  }
  function safeSetHTML(el, html){
    if(el) el.innerHTML = html;
  }

  function _0x3e6ac9(_0x2c3031){ safeToggle(_0x3e751e.loadingSimpan, 'hidden', !_0x2c3031); }
  function _0x5a04e2(_0x1ba1c9){ safeToggle(_0x3e751e.loadingTabel, 'hidden', !_0x1ba1c9); }
  
  function _0x33b7ce(_0x18641f,_0x4736dd='bg-green-600'){
    if(!_0x3e751e.toast) return;
    _0x3e751e.toast.innerText=_0x18641f;
    _0x3e751e.toast.className=`fixed top-5 right-5 ${_0x4736dd} text-white px-4 py-3 rounded-lg shadow-lg z-40`;
    safeToggle(_0x3e751e.toast, 'hidden', false);
    setTimeout(()=>safeToggle(_0x3e751e.toast, 'hidden', true), 3000);
  }

  async function _0x3bdfcb(){
    _0x5a04e2(true);
    try{
      let _0x454a40=await fetch(_0x33e170+'?t='+Date.now());
      let _0x435960=await _0x454a40.json();
      let _0x48a867=Array.isArray(_0x435960)?_0x435960:_0x435960.data||[];
      _0x5a04e2(false);
      return _0x48a867;
    }catch(_0x3dc1fd){
      console.error('Error fetch:',_0x3dc1fd);
      _0x33b7ce('Gagal memuat data!','bg-red-600');
      _0x5a04e2(false);
      return[];
    }
  }

  async function _0x2f1adb(_0x18d53d){
    _0x3e6ac9(true);
    try{
      await fetch(_0x33e170,{'method':'POST','mode':'no-cors','body':JSON.stringify(_0x18d53d)});
      _0x33b7ce('Data berhasil disimpan!');
      _0x5c358f=[];
    }catch(_0x197d49){
      _0x33b7ce('Gagal menyimpan data!','bg-red-600');
    }
    _0x3e6ac9(false);
  }

  async function _0x36d57f(){
    if(_0x5c358f.length===0) _0x5c358f=await _0x3bdfcb();
    let _0x4d5cd1=_0x3e751e.search ? _0x3e751e.search.value.toLowerCase() : '';
    safeSetHTML(_0x3e751e.tbody,'');
    
    let _0x58fa56=_0x5c358f.filter(_0x49eda2=>{
      if(!_0x49eda2) return false;
      const _0x372677=String(_0x49eda2.nama||'').toLowerCase();
      const _0xfa2fa4=String(_0x49eda2.alamat||'').toLowerCase();
      const _0x32c9d9=String(_0x49eda2.wa||'');
      return _0x372677.includes(_0x4d5cd1)||_0xfa2fa4.includes(_0x4d5cd1)||_0x32c9d9.includes(_0x4d5cd1);
    });

    if(_0x58fa56.length===0){
      safeSetHTML(_0x3e751e.tbody,'<tr><td colspan="7" class="text-center py-8 text-gray-500">Data tidak ditemukan</td></tr>');
      return;
    }
    
    safeSetHTML(_0x3e751e.tbody, _0x58fa56.map((_0x26214a,_0x15a1ba)=>`
      <tr class="hover:bg-gray-50">
        <td class="px-4 py-3">${_0x15a1ba+1}</td>
        <td class="px-4 py-3 font-semibold">${_0x26214a.nama||'-'}</td>
        <td class="px-4 py-3"><a href="https://wa.me/${_0x26214a.wa}" target="_blank" class="text-green-600 hover:underline">${_0x26214a.wa||'-'}</a></td>
        <td class="px-4 py-3">${_0x26214a.alamat||'-'}</td>
        <td class="px-4 py-3">${_0x26214a.maps?`<a href="${_0x26214a.maps}" target="_blank" class="text-blue-600 hover:underline">Lihat Maps</a>`:'-'}</td>
        <td class="px-4 py-3">${_0x26214a.jam||'-'}</td>
        <td class="px-4 py-3 text-center">
          <button data-id="${_0x26214a.id}" class="so-btn-edit text-blue-600 hover:underline mr-2">Edit</button>
          <button data-id="${_0x26214a.id}" class="so-btn-hapus text-red-600 hover:underline">Hapus</button>
        </td>
      </tr>
    `).join(''));
  }

  function _0x442052(_0x34257c=null){
    if(_0x3e751e.modal) safeToggle(_0x3e751e.modal, 'hidden', false);
    if(_0x3e751e.form) _0x3e751e.form.reset();
    // ...dst kode edit kamu
  }
  
  function _0x2cb9e0(){
    if(_0x3e751e.modal) safeToggle(_0x3e751e.modal, 'hidden', true);
  }
  
  async function _0x172ef7(_0x287f41){
    if(confirm('Yakin mau hapus resto ini?')){
      await _0x2f1adb({'action':'delete','id':_0x287f41});
      _0x36d57f();
    }
  }

  // Event Listener aman
  document.addEventListener('DOMContentLoaded', ()=>{
    if(document.getElementById('btnTambah')) document.getElementById('btnTambah').addEventListener('click',()=>_0x442052());
    if(document.getElementById('btnBatal')) document.getElementById('btnBatal').addEventListener('click',_0x2cb9e0);
    if(_0x3e751e.search) _0x3e751e.search.addEventListener('input',_0x36d57f);
    if(_0x3e751e.tbody) _0x3e751e.tbody.addEventListener('click',_0x6a8b9a=>{
      if(_0x6a8b9a.target.classList.contains('so-btn-edit')) _0x442052(_0x6a8b9a.target.dataset.id);
      if(_0x6a8b9a.target.classList.contains('so-btn-hapus')) _0x172ef7(_0x6a8b9a.target.dataset.id);
    });
    if(_0x3e751e.form) _0x3e751e.form.addEventListener('submit', async function(_0x278373){
      _0x278373.preventDefault();
      // ... kode submit kamu
      await _0x2f1adb(_0x59509d);
      _0x36d57f();
      _0x2cb9e0();
    });
    _0x36d57f();
  });

})();
