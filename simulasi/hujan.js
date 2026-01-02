document.addEventListener('DOMContentLoaded', () => {
    const scene = document.getElementById('scene');
    const sun = document.getElementById('sun');
    const water = document.getElementById('water');
    const navbar = document.getElementById('navbar');
    const navbarTrigger = document.getElementById('navbarTrigger');
    const infoPanel = document.getElementById('infoPanel');
    const startBtn = document.getElementById('startBtn');
    
    let isRunning = false;
    let evaporationInterval;
    let currentStage = 0;
    let clouds = [];
    let rainInterval;
    let heatWave = null;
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
        for (let i = 1; i <= 3; i++) {
            document.getElementById(`stage${i}`).classList.remove('active');
        }
        if (stage > 0) {
            document.getElementById(`stage${stage}`).classList.add('active');
        }
        currentStage = stage;
    }

    function createHeatWave() {
        heatWave = document.createElement('div');
        heatWave.className = 'heat-wave';
        scene.appendChild(heatWave);
    }
    
    function removeHeatingEffects() {
        sun.classList.remove('heating');
        if (heatWave) {
            heatWave.remove();
            heatWave = null;
        }
    }

    function createEvaporationParticles() {
        if (!isRunning || currentStage > 1) return;
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'evaporation-particle';
                const x = Math.random() * 100;
                particle.style.left = x + '%';
                particle.style.bottom = '20vh';
                particle.style.animationDelay = Math.random() * 2 + 's';
                particle.style.animationDuration = (4 + Math.random() * 2) + 's';
                scene.appendChild(particle);
                
                setTimeout(() => particle.remove(), 6000);
            }, i * 100);
        }
    }

    function createLabel(text, x, y) {
        const label = document.createElement('div');
        label.className = 'process-label';
        label.textContent = text;
        label.style.left = x + 'px';
        label.style.top = y + 'px';
        scene.appendChild(label);
        
        setTimeout(() => label.remove(), 3000);
    }

    function createCloud(x, y, size) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud forming';
        cloud.style.left = x + '%';
        cloud.style.top = y + 'px';
        
        const parts = [
            { w: size * 0.6, h: size * 0.6 },
            { w: size * 0.8, h: size * 0.8 },
            { w: size, h: size },
            { w: size * 0.8, h: size * 0.8 },
            { w: size * 0.5, h: size * 0.5 }
        ];
        
        parts.forEach((part, i) => {
            const cloudPart = document.createElement('div');
            cloudPart.className = 'cloud-part';
            cloudPart.style.width = part.w + 'px';
            cloudPart.style.height = part.h + 'px';
            cloudPart.style.marginLeft = i * (size * 0.15) + 'px';
            cloud.appendChild(cloudPart);
        });
        
        scene.appendChild(cloud);
        clouds.push(cloud);
        return cloud;
    }

    function createRain(cloud) {
        const rect = cloud.getBoundingClientRect();
        const drop = document.createElement('div');
        drop.className = 'raindrop';
        const x = rect.left + Math.random() * rect.width;
        drop.style.left = x + 'px';
        drop.style.top = rect.bottom + 'px';
        drop.style.animationDuration = (1 + Math.random() * 0.5) + 's';
        scene.appendChild(drop);
        
        setTimeout(() => drop.remove(), 2000);
    }

    function resetSimulation() {
        isRunning = false;
        clearInterval(evaporationInterval);
        clearInterval(rainInterval);
        
        // Hapus semua elemen dinamis
        document.querySelectorAll('.evaporation-particle, .cloud, .raindrop, .process-label').forEach(el => el.remove());
        clouds = [];
        
        // Hapus efek pemanasan
        removeHeatingEffects();
        
        // Kembalikan langit terang
        document.body.classList.remove('dark-sky');
        
        setActiveStage(0);
        startBtn.disabled = false;
    }

    async function startSimulation() {
        // Reset dulu sebelum mulai
        resetSimulation();
        
        // Pastikan langit kembali terang
        document.body.classList.remove('dark-sky');
        
        // Tunggu sebentar agar transisi reset terlihat
        await new Promise(resolve => setTimeout(resolve, 100));
        
        isRunning = true;
        startBtn.disabled = true;
        
        // Stage 1: Evaporasi
        setActiveStage(1);
        const labelY = window.innerHeight > 600 ? window.innerHeight - 250 : window.innerHeight * 0.6;
        createLabel('EVAPORASI', window.innerWidth / 2 - 50, labelY);
        
        // Aktifkan efek pemanasan matahari
        sun.classList.add('heating');
        createHeatWave();
        
        evaporationInterval = setInterval(createEvaporationParticles, 300);
        
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        // Matikan efek pemanasan
        removeHeatingEffects();
        
        // Stage 2: Kondensasi (Pembentukan Awan)
        clearInterval(evaporationInterval);
        setActiveStage(2);
        const cloudLabelY = window.innerHeight > 600 ? 150 : 100;
        createLabel('KONDENSASI', window.innerWidth / 2 - 50, cloudLabelY);
        
        // Buat awan lebih banyak dan menyebar (gunakan persentase untuk responsif)
        const cloud1 = createCloud(15, 80, 70);
        await new Promise(resolve => setTimeout(resolve, 400));
        const cloud2 = createCloud(28, 100, 85);
        await new Promise(resolve => setTimeout(resolve, 400));
        const cloud3 = createCloud(42, 90, 90);
        await new Promise(resolve => setTimeout(resolve, 400));
        const cloud4 = createCloud(55, 110, 80);
        await new Promise(resolve => setTimeout(resolve, 400));
        const cloud5 = createCloud(68, 95, 88);
        await new Promise(resolve => setTimeout(resolve, 400));
        const cloud6 = createCloud(80, 105, 75);
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Awan menjadi gelap dan langit menjadi gelap
        clouds.forEach(cloud => cloud.classList.add('dark'));
        document.body.classList.add('dark-sky');
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Stage 3: Presipitasi (Hujan)
        setActiveStage(3);
        const rainLabelY = window.innerHeight > 600 ? 250 : 180;
        createLabel('PRESIPITASI (HUJAN)', window.innerWidth / 2 - 80, rainLabelY);
        
        rainInterval = setInterval(() => {
            clouds.forEach(cloud => {
                if (Math.random() > 0.3) {
                    createRain(cloud);
                }
            });
        }, 100);
        
        await new Promise(resolve => setTimeout(resolve, 8000));
        
        // Selesai - ulangi atau berhenti
        clearInterval(rainInterval);
        isRunning = false;
        startBtn.disabled = false;
    }
});