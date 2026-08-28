<?php
date_default_timezone_set('Asia/Jakarta');
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Test GitHub ke Vercel</title>
    <style>
        body { font-family: sans-serif; text-align: center; padding-top: 50px; background: #0d1117; color: #c9d1d9; }
        .card { background: #161b22; padding: 30px; border-radius: 12px; display: inline-block; border: 1px solid #30363d; }
        .ok { color: #3fb950; font-weight: bold; font-size: 24px; }
    </style>
</head>
<body>
    <div class="card">
        <h1 class="ok">✅ KONEK</h1>
        <h2>Deploy dari GitHub ke Vercel Berhasil</h2>
        <p><b>Domain:</b> <?= $_SERVER['HTTP_HOST'] ?></p>
        <p><b>Waktu Server:</b> <?= date('d M Y H:i:s') ?> WIB</p>
        <p><b>PHP Version:</b> <?= phpversion() ?></p>
        <hr>
        <p>Kalau halaman ini muncul, berarti Vercel udah narik kode dari GitHub kamu</p>
    </div>
</body>
</html>
