<?php
include "../connect_database/connect.php";

// Endpoint JSON untuk JS (tanpa file tambahan)
if (isset($_GET['getMateri'])) {
    $q = mysqli_query($conn, "SELECT * FROM materi ORDER BY id DESC");
    $data = [];
    while ($row = mysqli_fetch_assoc($q)) {
        $data[] = $row;
    }
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data);
    exit;
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Materi Edukasi - GeoEdu</title>
    <link rel="stylesheet" href="index_revisi.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>

    <nav class="navbar">
        <div class="container nav-wrapper">
            <a href="../halaman_utama/halaman_utama.html" class="logo-bmkg">
                <img src="..//img/desain-poster-buku-tahunan.png" alt="Logo BMKG" style="height: 50px; width: auto;">
            </a>
            
            <ul class="nav-menu">
                <li><a href="../halaman_utama/halaman_utama.html">Beranda</a></li>
                <li><a href="index_revisi.php" class="active">Edukasi</a></li>
                <li><a href="../simulasi/gempa.html">Terjadinya Gempa</a></li>
                <li><a href="../simulasi/hujan.html">Proses Hujan</a></li>
                <li><a href="../login/login.php" class="btn-login">Login</a></li>
            </ul>
        </div>
    </nav>
    
    <section id="hero-edukasi">
        <h1>Pusat Belajar</h1>
        <p>Jelajahi materi terbaru tentang Cuaca, Iklim, dan Gempa Bumi.</p>
    </section>

    <div class="container main-content">

        <div class="tabs">
            <button class="tab-btn active" onclick="filterMateri('semua')">Semua</button>
            <button class="tab-btn" onclick="filterMateri('cuaca')">🌤️ Cuaca</button>
            <button class="tab-btn" onclick="filterMateri('iklim')">🌡️ Iklim</button>
            <button class="tab-btn" onclick="filterMateri('gempa')">🌍 Gempa</button>
        </div>

        <div id="materi-container" class="card-grid">
        </div>

        <div id="empty-state" style="display: none; text-align: center; padding: 3rem; width: 100%;">
            <i class="fas fa-folder-open" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
            <p style="color: #666;">Belum ada materi yang tersedia.</p>
        </div>

    </div>

    <footer>
        <div class="container footer-grid">
            <div class="footer-col">
                <h4>Tentang GeoEdu</h4>
                <p>Platform edukasi untuk memahami geofisika dan klimatologi secara komprehensif.</p>
            </div>
            <div class="footer-col">
                <h4>Navigasi</h4>
                <ul>
                    <li><a href="../halaman utama/halaman utama.html">Beranda</a></li>
                    <li><a href="halaman edukasi.html">Edukasi</a></li>
                    <li><a href="../tips/halaman tips.html">Tips</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Kontak</h4>
                <ul>
                    <li>📧 info@geoedu.id</li>
                    <li>📍 Jakarta, Indonesia</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2025 GeoEdu. Hak Cipta Dilindungi.</p>
        </div>
    </footer>

    <script src="index_revisi.js"></script>
</body>
</html>
