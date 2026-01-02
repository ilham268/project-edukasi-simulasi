<?php
include "../connect_database/connect.php";

$error = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Gunakan prepared statement untuk keamanan jika memungkinkan, 
    // namun ini disesuaikan dengan struktur asli Anda.
    $query = mysqli_query($conn, "SELECT * FROM users WHERE username='$username'");
    $user  = mysqli_fetch_assoc($query);

    if ($user && $password === $user['password']) {
        header("Location: admin.php");
        exit;
    } else {
        $error = "Username atau password salah!";
    }
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Admin - GeoEdu</title>
    <link rel="stylesheet" href="edukasi.css"> 
    <style>
        /* Style Khusus Halaman Login */
        body {
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0;
            background: linear-gradient(135deg, #0d2a4d 0%, #1a4b7c 100%);
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .login-card {
            background: white;
            padding: 2.5rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            width: 100%;
            max-width: 400px;
            text-align: center;
        }
        
        /* Penyesuaian Logo BMKG */
        .login-logo img {
            width: 150px; /* Ukuran diperbesar dari sebelumnya 80px */
            height: auto;
            margin-bottom: 1rem;
            display: block;
            margin-left: auto;
         margin-right: auto;
        }

        .login-header h2 { color: #0d2a4d; margin: 0.5rem 0; }
        .login-header p { color: #666; font-size: 0.9rem; margin-bottom: 2rem; }
        
        .form-group { margin-bottom: 1.5rem; text-align: left; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #333; }
        .form-group input {
            width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 1rem;
            box-sizing: border-box;
        }
        .form-group input:focus { border-color: #0d2a4d; outline: none; box-shadow: 0 0 5px rgba(13,42,77,0.2); }
        
        .error {
            background: #ffebee;
            color: #c62828;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 1rem;
            font-size: 0.9rem;
            border: 1px solid #ffcdd2;
        }

        .btn-submit {
            width: 100%; padding: 12px; background: #0d2a4d; color: white; border: none;
            border-radius: 8px; font-size: 1rem; font-weight: bold; cursor: pointer; transition: 0.3s;
        }
        .btn-submit:hover { background: #fecb3e; color: #0d2a4d; }
        
        .back-link { display: block; margin-top: 1.5rem; color: #666; text-decoration: none; font-size: 0.9rem; }
        .back-link:hover { text-decoration: underline; color: #0d2a4d; }
    </style>
</head>
<body>

  <div class="login-card">
    <div class="login-logo">
        <img src="../img/versi-gelap.png" alt="Logo BMKG">
    </div>

    <div class="login-header">
        <h2>Selamat Datang</h2>
        <p>Silakan login untuk mengelola materi.</p>
    </div>

    <?php if ($error): ?>
        <div class="error"><?= $error ?></div>
    <?php endif; ?>

    <form method="POST">
        <div class="form-group">
            <label>Username</label>
            <input type="text" name="username" placeholder="Masukkan username" required>
        </div>

        <div class="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Masukkan password" required>
        </div>

        <button type="submit" class="btn-submit">Masuk</button>
    </form>

    <a href="../edukasi/index_revisi.php" class="back-link">← Kembali ke Edukasi</a>
</div>

</body>
</html>