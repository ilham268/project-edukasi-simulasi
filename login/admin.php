<?php
include "../connect_database/connect.php";

/* ================= AMBIL DATA ================= */
if (isset($_GET['getMateri'])) {
    $q = mysqli_query($conn, "SELECT * FROM materi ORDER BY id DESC");
    $data = [];
    while ($row = mysqli_fetch_assoc($q)) {
        $data[] = $row;
    }
    echo json_encode($data);
    exit;
}

/* ================= HAPUS DATA ================= */
if (isset($_GET['hapus'])) {
    $id = intval($_GET['hapus']);

    $q = mysqli_query($conn, "SELECT cover,file_materi FROM materi WHERE id=$id");
    $d = mysqli_fetch_assoc($q);

    if ($d) {
        if ($d['cover'] && file_exists("uploads/".$d['cover'])) {
            unlink("uploads/".$d['cover']);
        }
        if ($d['file_materi'] && file_exists("uploads/".$d['file_materi'])) {
            unlink("uploads/".$d['file_materi']);
        }
    }

    mysqli_query($conn, "DELETE FROM materi WHERE id=$id");
    exit;
}

/* ================= SIMPAN / UPDATE ================= */
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $id        = $_POST['id'] ?? '';
    $judul     = $_POST['judul'];
    $kategori  = $_POST['kategori'];
    $deskripsi = $_POST['deskripsi'];

    $folder = "uploads/";
    if (!is_dir($folder)) mkdir($folder);

    $cover = '';
    $file  = '';

    if (!empty($_FILES['cover']['name'])) {
        $cover = time() . "_cover_" . $_FILES['cover']['name'];
        move_uploaded_file($_FILES['cover']['tmp_name'], $folder.$cover);
    }

    if (!empty($_FILES['file_materi']['name'])) {
        $file = time() . "_file_" . $_FILES['file_materi']['name'];
        move_uploaded_file($_FILES['file_materi']['tmp_name'], $folder.$file);
    }

    if (!empty($id)) {
        $sql = "UPDATE materi SET 
                judul='$judul',
                kategori='$kategori',
                deskripsi='$deskripsi'";

        if ($cover) $sql .= ", cover='$cover'";
        if ($file)  $sql .= ", file_materi='$file'";

        $sql .= " WHERE id=$id";
        mysqli_query($conn, $sql);
    } else {
        mysqli_query($conn, "INSERT INTO materi 
            (judul,kategori,deskripsi,cover,file_materi)
            VALUES 
            ('$judul','$kategori','$deskripsi','$cover','$file')");
    }

    echo "OK";
    exit;
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Dashboard Admin - GeoEdu</title>
<link rel="stylesheet" href="../edukasi/index_revisi.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<style>
body { background-color:#f4f6f9; }
.dashboard-container { display:grid; grid-template-columns:1fr 2fr; gap:2rem; margin:2rem 0 4rem; }
.admin-card { background:#fff; padding:2rem; border-radius:10px; box-shadow:0 4px 15px rgba(0,0,0,.05); }
.admin-header { border-bottom:2px solid #f0f0f0; padding-bottom:1rem; margin-bottom:1.5rem; }
.admin-header h3 { margin:0; color:#0d2a4d; }
.form-group { margin-bottom:1.2rem; }
.form-group label { font-weight:bold; display:block; margin-bottom:5px; }
.form-group input,select,textarea { width:100%; padding:10px; border:1px solid #ddd; border-radius:5px; }
textarea { min-height:120px; resize:vertical; }

.btn-submit {
    background:#0d2a4d; color:#fff; width:100%; padding:12px;
    border:none; border-radius:5px; font-weight:bold;
}
.btn-submit:hover { background:#fecb3e; color:#0d2a4d; }

.btn-delete {
    background:#ffebee; color:#d9534f;
    border:none; padding:6px 12px; border-radius:5px;
}

.btn-edit {
    background:#fff3cd; color:#856404;
    border:none; padding:6px 12px; border-radius:5px;
    margin-right:5px;
}

table { width:100%; border-collapse:collapse; }
th,td { padding:12px; border-bottom:1px solid #eee; }
th { background:#f8f9fa; color:#0d2a4d; }

@media(max-width:900px){
    .dashboard-container { grid-template-columns:1fr; }
}
</style>
</head>

<body>

<nav class="navbar">
<div class="container nav-wrapper">
<a class="logo"><span>G</span> Admin Panel</a>
<ul>
<li><a href="../edukasi/index_revisi.php" target="_blank">Lihat Website</a></li>
<li><a href="login.php" style="color:#fecb3e;">Logout</a></li>
</ul>
</div>
</nav>

<div class="container">
<div class="dashboard-container">

<!-- FORM -->
<div class="admin-card">
<div class="admin-header">
<h3><i class="fas fa-plus-circle"></i> Tambah Materi</h3>
</div>

<form id="materiForm" enctype="multipart/form-data">
<input type="hidden" id="id">

<div class="form-group">
<label>Judul</label>
<input type="text" id="judul" required>
</div>

<div class="form-group">
<label>Cover Materi</label>
<input type="file" id="cover" accept="image/*">
</div>

<div class="form-group">
<label>Kategori</label>
<select id="kategori">
<option value="cuaca">Cuaca</option>
<option value="iklim">Iklim</option>
<option value="gempa">Gempa</option>
</select>
</div>

<div class="form-group">
<label>Deskripsi Materi</label>
<textarea id="deskripsi"></textarea>
</div>

<div class="form-group">
<label>File Materi</label>
<input type="file" id="file_materi">
</div>

<button class="btn-submit">Simpan</button>
</form>
</div>

<!-- TABLE -->
<div class="admin-card">
<div class="admin-header">
<h3><i class="fas fa-list"></i> Daftar Materi</h3>
</div>

<table>
<thead>
<tr>
<th>Judul</th>
<th>Kategori</th>
<th>Deskripsi</th>
<th>File</th>
<th>Aksi</th>
</tr>
</thead>
<tbody id="tableBody"></tbody>
</table>
</div>

</div>
</div>

<script>
document.addEventListener('DOMContentLoaded', loadMateriList);

materiForm.addEventListener('submit', e => {
    e.preventDefault();

    const data = new FormData();
    data.append('id', id.value);
    data.append('judul', judul.value);
    data.append('kategori', kategori.value);
    data.append('deskripsi', deskripsi.value);

    if (cover.files[0]) data.append('cover', cover.files[0]);
    if (file_materi.files[0]) data.append('file_materi', file_materi.files[0]);

    fetch('admin.php', { method:'POST', body:data })
        .then(r=>r.text())
        .then(r=>{
            if(r.trim()==='OK'){
                alert('Data berhasil disimpan');
                materiForm.reset();
                id.value='';
                loadMateriList();
            }
        });
});

function loadMateriList(){
    fetch('admin.php?getMateri=1')
        .then(r=>r.json())
        .then(data=>{
            tableBody.innerHTML='';
            data.forEach(d=>{
                tableBody.innerHTML+=`
                <tr>
                    <td>${d.judul}</td>
                    <td>${d.kategori}</td>
                    <td>${d.deskripsi.substring(0,60)}...</td>
                    <td><a href="uploads/${d.file_materi}" target="_blank">Lihat</a></td>
                    <td>
                        <button class="btn-edit" onclick='edit(${JSON.stringify(d)})'>Edit</button>
                        <button class="btn-delete" onclick='hapus(${d.id})'>Hapus</button>
                    </td>
                </tr>`;
            });
        });
}

function edit(d){
    id.value = d.id;
    judul.value = d.judul;
    kategori.value = d.kategori;
    deskripsi.value = d.deskripsi;
    window.scrollTo({top:0,behavior:'smooth'});
}

function hapus(id){
    if(confirm('Hapus materi ini?')){
        fetch('admin.php?hapus='+id).then(loadMateriList);
    }
}
</script>

</body>
</html>
