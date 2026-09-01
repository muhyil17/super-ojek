<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SUPERoJEK | Layanan Ojek Lokal Andalan Anda </title>

  <!-- Pelindung dari pembatasan CSP Browser -->
  <meta http-equiv="Content-Security-Policy" content="default-src 'self' https: 'unsafe-inline' 'unsafe-eval';">

  <!-- 1. Perbaikan Tailwind CSS (Gunakan CDN CSS Murni v3) -->
  <link rel="stylesheet" href="style.css">

  <!-- Favicon & Web Manifest -->
  <link rel="icon" type="image/png" href="favicon-96x96.png" sizes="96x96">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="shortcut icon" href="favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
  <link rel="manifest" href="site.webmanifest">

  <!-- 2. Perbaikan Script JS Lokal (Gunakan type & defer) -->
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4" defer></script>
  <script type="text/javascript" src="script.js?v=<?php echo filemtime('script.js'); ?>" defer></script>
  <script type="text/javascript" src="auto-reload.js" defer></script>
</head>
<body>

  <main class="container">
    
    <header class="header">
      <div class="logo">
        <img src="cropped_circle_image.svg" alt="SuperOjek Logo" class="w-full h-full object-cover rounded-full" width="96" height="96" fetchpriority="high">
      </div>
      <h1>SUPERoJEK</h1>
      <h2>OjekRide, OjekFood, Pesanan Gabungan</h2>
      <p class="location" style="display: flex; gap: 10px; align-items: center; justify-content: center;">
      <img width="15" height="15" src="https://img.icons8.com/color/48/map-pin.png" alt="map-pin"/> Blitar Kota & Sekitarnya </p>
      <p class="location" style="display: flex; gap: 10px; align-items: center; justify-content: center;">
      <img width="15" height="15" src="https://img.icons8.com/color/48/map-pin.png" alt="map-pin"/> Selorejo & Sekitarnya </p>
    </header>

    <div class="menu-list">
      
      <a href="https://wa.me/6285136734468?text=Halo%20admin%20Superojek,%20Saya%20Mau%20Order%20OjekRide%20nih...." target="_blank" rel="noopener" class="menu-card">
        <div class="menu-icon"><img width="64" height="64" src="https://img.icons8.com/external-good-lines-kalash/64/external-motorbike-transport-and-logistics-good-lines-kalash-2.png" alt="external-motorbike-transport-and-logistics-good-lines-kalash-2"/></div>
        <div><h3>OjekRide</h3><p>Jasa Antar Dengan Motor</p></div>
      </a>

      <a href="https://wa.me/6285136734468?text=Halo%20admin%20Superojek,%20Saya%20Mau%20Order%20OjekFood...." target="_blank" rel="noopener" class="menu-card" style="position: relative; overflow: hidden;">
  
      <span style="position: absolute; top: 10px; right: 10px; font-size: 10px; font-weight: 700; background: #ff3b30; color: #fff; padding: 4px 10px; border-radius: 9999px; z-index: 2;">Promo Jastip</span>
  
      <div class="menu-icon menu-icon-double">
      <span><img width="64" height="64" src="https://img.icons8.com/external-good-lines-kalash/64/external-motorbike-transport-and-logistics-good-lines-kalash.png" alt=""/></span>
      </div>
      <div style="padding-top: 10px;">
      <h3>OjekFood</h3>
      <p>Pesanan Makanan & Barang</p>
      </div>
      </a>

      <button type="button" onclick="openModal('gabungan')" class="menu-card">
        <div class="menu-icon menu-icon-double">
          <span><img src="icons8-sort-right-48.gif" alt="Dua Arah"></span>
        </div>
        <div><h3>Pesanan Gabungan</h3><p>Layanan Gabungan Lokasi</p></div>
      </button>
      
      <button type="button" onclick="openModal('daftarmember')" class="menu-card">
        <div class="menu-icon"><img width="64" height="64" src="https://img.icons8.com/sf-black/64/identification-documents.png" alt="identification-documents"/></div>
        <div><h3>Member SuperClub</h3><p>Layanan Member Eksklusif</p></div>
      </button>

      <button type="button" onclick="openModal('layanan')" class="menu-card">
        <div class="menu-icon"><img width="30" height="30" src="https://img.icons8.com/ultraviolet/40/purchase-order.png" alt="purchase-order"/></div>
        <div><h3>Layanan</h3></div>
      </button>

    </div>

    <footer class="footer">
      <a href="https://wa.me/6285136734468?text=Halo%20Admin%20SuperOjek" target="_blank" rel="noopener" class="btn-wa">
        <img width="40" height="40" src="https://img.icons8.com/ultraviolet/40/communication.png" alt="communication"/> Chat Admin
      </a>
      <br>
      <br>
      <br>
      <p><div><marquee> Layanan Ojek Lokal Andalan Anda | SUPERoJEK © 2026 </marquee></div></p>
    </footer>

  </main>

  <!-- MODAL POPUP -->
  <div id="modal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-content">
      <h2 id="modalTitle"></h2>
      <div id="modalText"></div>
      <div class="modal-buttons">
        <button type="button" onclick="closeModal()" class="btn-close">Tutup</button>
        <a id="modalWa" href="#" target="_blank" rel="noopener" class="btn-wa">Chat Admin</a>
      </div>
    </div>
  </div>
</body>
</html>
