document.addEventListener('DOMContentLoaded', () => {
    const scene = document.getElementById('scene');
    const navbar = document.getElementById('navbar');
    const navbarTrigger = document.getElementById('navbarTrigger');
    const infoPanel = document.getElementById('infoPanel');
    const plateLeft = document.getElementById('plateLeft');
    const plateRight = document.getElementById('plateRight');
    const faultLine = document.getElementById('faultLine');
    const magnitudeDisplay = document.getElementById('magnitudeDisplay');
    const startBtn = document.getElementById('startBtn');
    
    let isRunning = false;
    let currentStage = 0;
    let hideNavbarTimeout;

    // Navbar Show/Hide Logic
    function showNavbar() {
        clearTimeout(hideNavbarTimeout);
        navbar.classList.add('visible');
        infoPanel.classList.add('navbar-visible');
    }

    function hideNavbar() {
        hideNavbarTimeout = setTimeout(() => {
            navbar.classList.remove('visible');
            infoPanel.classList.remove('navbar-visible');
        }, 500);
    }

    navbarTrigger.addEventListener('mouseenter', showNavbar);
    navbar.addEventListener('mouseenter', showNavbar);
    navbar.addEventListener('mouseleave', hideNavbar);
    navbarTrigger.addEventListener('mouseleave', hideNavbar);

    // Event Listener untuk Tombol Mulai
    startBtn.addEventListener('click', startSimulation);

    function setActiveStage(stage) {
        for (let i = 1; i <= 4; i++) {
            document.getElementById(`stage${i}`).classList.remove('active');
        }
        if (stage > 0) {
            document.getElementById(`stage${stage}`).classList.add('active');
        }
        currentStage = stage;
    }

    function createLabel(text, x, y) {
        const label = document.createElement('div');
        label.className = 'process-label';
        label.textContent = text;
        label.style.left = x;
        label.style.top = y;
        scene.appendChild(label);
        
        setTimeout(() => label.remove(), 3000);
    }

    function createSeismicWaves() {
        const epicenter = document.createElement('div');
        epicenter.className = 'seismic-wave';
        scene.appendChild(epicenter);

        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const ring = document.createElement('div');
                ring.className = 'wave-ring';
                epicenter.appendChild(ring);
                
                setTimeout(() => ring.remove(), 2000);
            }, i * 400);
        }

        setTimeout(() => epicenter.remove(), 3000);
    }

    function shakeBuildings() {
        const buildings = document.querySelectorAll('.building');
        document.body.classList.add('shaking');
        
        buildings.forEach((building) => {
            const shakeInterval = setInterval(() => {
                const randomRotate = (Math.random() - 0.5) * 10;
                const randomTranslate = (Math.random() - 0.5) * 10;
                building.style.transform = `rotate(${randomRotate}deg) translateX(${randomTranslate}px)`;
            }, 50);

            setTimeout(() => {
                clearInterval(shakeInterval);
                if (Math.random() > 0.5) {
                    building.classList.add('collapsed');
                } else {
                    building.style.transform = 'rotate(0deg) translateX(0)';
                }
            }, 3000);
        });

        setTimeout(() => {
            document.body.classList.remove('shaking');
        }, 3000);
    }

    async function startSimulation() {
        // Reset dulu sebelum mulai
        resetSimulation();
        
        // Tunggu sebentar agar transisi reset terlihat
        await new Promise(resolve => setTimeout(resolve, 100));
        
        isRunning = true;
        startBtn.disabled = true;
        
        // Stage 1: Tekanan Lempeng
        setActiveStage(1);
        createLabel('TEKANAN LEMPENG', '45%', '40%');
        
        // Lempeng bergerak saling mendekat
        plateLeft.style.transform = 'translateX(100px)';
        plateRight.style.transform = 'translateX(-100px)';
        
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Stage 2: Pembentukan Patahan
        setActiveStage(2);
        createLabel('PATAHAN TERBENTUK', '45%', '55%');
        
        faultLine.classList.add('visible');
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Stage 3: Pelepasan Energi
        setActiveStage(3);
        createLabel('PELEPASAN ENERGI', '43%', '50%');
        
        // Lempeng kembali dengan cepat (rebound)
        plateLeft.style.transition = 'transform 0.5s ease';
        plateRight.style.transition = 'transform 0.5s ease';
        plateLeft.style.transform = 'translateX(0)';
        plateRight.style.transform = 'translateX(0)';
        
        createSeismicWaves();
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Stage 4: Gempa Bumi
        setActiveStage(4);
        createLabel('GEMPA BUMI!', '45%', '30%');
        
        // Tampilkan magnitude
        magnitudeDisplay.classList.add('visible');
        
        shakeBuildings();
        
        await new Promise(resolve => setTimeout(resolve, 4000));
        
        magnitudeDisplay.classList.remove('visible');
        
        // Selesai
        isRunning = false;
        startBtn.disabled = false;
    }

    function resetSimulation() {
        isRunning = false;
        
        // Reset lempeng dengan transisi
        plateLeft.style.transition = 'transform 0.5s ease';
        plateRight.style.transition = 'transform 0.5s ease';
        plateLeft.style.transform = 'translateX(0)';
        plateRight.style.transform = 'translateX(0)';
        
        // Reset patahan
        faultLine.classList.remove('visible');
        
        // Reset bangunan
        document.querySelectorAll('.building').forEach(building => {
            building.classList.remove('collapsed');
            building.style.transform = 'rotate(0deg) translateX(0)';
            building.style.transition = 'all 0.5s ease';
        });
        
        // Hapus gelombang dan label
        document.querySelectorAll('.seismic-wave, .process-label, .wave-ring').forEach(el => el.remove());
        
        // Hilangkan guncangan
        document.body.classList.remove('shaking');
        magnitudeDisplay.classList.remove('visible');
        
        // Reset stage
        setActiveStage(0);
        
        // Enable tombol
        startBtn.disabled = false;
    }
});