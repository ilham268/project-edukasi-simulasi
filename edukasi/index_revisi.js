let semuaMateri = [];

document.addEventListener('DOMContentLoaded', () => {
    loadMateriDB();
});

/* ================= LOAD DATA DARI DATABASE ================= */
function loadMateriDB() {
    fetch('index_revisi.php?getMateri=1')
        .then(res => res.json())
        .then(data => {
            console.log(data);
            semuaMateri = data;
            renderMateri('semua');
        })
        .catch(err => console.error(err));
}

/* ================= FILTER ================= */
function filterMateri(kategori) {
    renderMateri(kategori);
    updateActiveButton(kategori);
}

/* ================= RENDER CARD ================= */
function renderMateri(filterKategori) {
    const container = document.getElementById('materi-container');
    const emptyState = document.getElementById('empty-state');
    container.innerHTML = '';

    let list = semuaMateri;
    if (filterKategori !== 'semua') {
        list = semuaMateri.filter(m => m.kategori === filterKategori);
    }

    if (list.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    // 🔹 Biar 1 konten tidak melebar
    container.style.justifyContent = list.length === 1 ? 'flex-start' : '';

    list.forEach(item => {

        /* ================= THUMBNAIL ================= */
        let thumb = '';
        if (item.cover) {
            thumb = `<img src="../login/uploads/${item.cover}" alt="${item.judul}">`;
        } else {
            thumb = `
                <div style="height:180px;display:flex;
                            align-items:center;justify-content:center;
                            background:#f1f1f1;border-radius:10px;">
                    <small>Tidak ada cover</small>
                </div>`;
        }

        container.innerHTML += `
           <div class="content-card"
     style="max-width:360px; cursor:pointer;"
     onclick="bukaMateri('${item.file_materi}')">
                <div class="media-wrapper">${thumb}</div>
                <div class="content-text">
                    <span class="badge ${item.kategori}">${item.kategori}</span>
                    <h4>${item.judul}</h4>
                    <p>${item.deskripsi ?? ''}</p>
                </div>
            </div>
        `;
    });
}

function bukaMateri(file) {
    if (!file) {
        alert('File materi tidak tersedia');
        return;
    }
    window.open('../login/uploads/' + file, '_blank');
}

/* ================= TAB ACTIVE ================= */
function updateActiveButton(kategori) {
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    if (kategori === 'semua') buttons[0].classList.add('active');
    if (kategori === 'cuaca') buttons[1].classList.add('active');
    if (kategori === 'iklim') buttons[2].classList.add('active');
    if (kategori === 'gempa') buttons[3].classList.add('active');
}
