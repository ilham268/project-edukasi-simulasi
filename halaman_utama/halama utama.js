// Menunggu hingga seluruh konten HTML selesai dimuat sebelum menjalankan script
document.addEventListener('DOMContentLoaded', function() {
            
    // Simulasi Angin
    const sliderAngin = document.getElementById('slider-angin');
    const valAngin = document.getElementById('angin-val');
    const sliderArah = document.getElementById('slider-arah');
    const valArah = document.getElementById('arah-val');
    const visualAngin = document.getElementById('visual-angin');

    // Cek apakah elemen ada sebelum menambahkan event listener
    if (sliderAngin) {
        sliderAngin.addEventListener('input', function() {
            valAngin.textContent = `${this.value} km/h`;
        });
    }
    
    if (sliderArah) {
        sliderArah.addEventListener('input', function() {
            valArah.textContent = `${this.value}°`;
            visualAngin.style.transform = `rotate(${this.value}deg)`;
        });
    }

    // Simulasi Hujan
    const sliderHujan = document.getElementById('slider-hujan');
    const valHujan = document.getElementById('hujan-val');
    const visualHujan = document.getElementById('visual-hujan');

    if (sliderHujan) {
        sliderHujan.addEventListener('input', function() {
            valHujan.textContent = `${this.value} mm/jam`;
            visualHujan.style.opacity = 0.1 + (this.value / 100) * 0.9;
        });
    }

    // Simulasi Gempa
    const sliderGempa = document.getElementById('slider-gempa');
    const valGempa = document.getElementById('gempa-val');
    const visualGempaDot = document.getElementById('visual-gempa-dot');
    const gempaDampak = document.getElementById('gempa-dampak');

    const dampakList = {
        1: "Tidak terasa.",
        2: "Dirasakan oleh beberapa orang.",
        3: "Getaran ringan, seperti truk lewat.",
        4: "Benda-benda tergantung bergoyang.",
        5: "Kerusakan ringan pada bangunan.",
        6: "Kerusakan sedang, plester retak.",
        7: "Kerusakan signifikan, bangunan roboh.",
        8: "Kerusakan parah, jembatan runtuh.",
        9: "Guncangan dahsyat, kerusakan luas dan potensi tsunami."
    };

    if (sliderGempa) {
        sliderGempa.addEventListener('input', function() {
            const magnitude = parseFloat(this.value);
            valGempa.textContent = `${magnitude.toFixed(1)} M`;
            
            // Gerakan sederhana
            const shake = (magnitude - 1) / 8; // Normalisasi 0-1
            const randomX = (Math.random() - 0.5) * 2 * (shake * 10);
            const randomY = 50 + (Math.random() - 0.5) * 2 * (shake * 10);
            
            if (visualGempaDot) {
                visualGempaDot.style.transform = `translate(${randomX}px, ${randomY}%)`;
            }

            if (gempaDampak) {
                gempaDampak.textContent = dampakList[Math.round(magnitude)];
            }
        });
        
        // Inisialisasi dampak gempa saat halaman dimuat
        if (gempaDampak) {
            gempaDampak.textContent = dampakList[Math.round(sliderGempa.value)];
        }
    }
});