const DETAILS = {
    project: {
        kaliber: {
            meta: 'Program Pijak · Kalkulasi Kelayakan Ekstensi Beasiswa Cerdas',
            title: 'Kaliber — Kalkulasi Kelayakan Ekstensi Beasiswa Cerdas',
            summary:
                'Kaliber adalah Kalkulasi Kelayakan Ekstensi Beasiswa Cerdas yang membantu mengecek secara cepat apakah mahasiswa berhak mendapatkan beasiswa atau perpanjangannya.',
            heading: 'Fokus Utama',
            items: [
                'Pengecekan cepat syarat dan kelayakan ekstensi Beasiswa Cerdas',
                'Hasil penilaian yang jelas untuk menentukan kelayakan penerima',
                'Dokumentasi alur proyek saat mengikuti Program Pijak'
            ],
            tags: ['Program Pijak', 'Beasiswa Cerdas', 'Cek Kelayakan']
        }
    },
    experience: {
        himaster: {
            meta: '2026 — 2027 · Organisasi Kemahasiswaan',
            title: 'Bendahara — Himpunan Mahasiswa Ilmu Komputer (HIMASTER)',
            summary:
                'Mencatat pemasukan dan pengeluaran kas serta menyusun laporan pertanggungjawaban keuangan untuk kebutuhan organisasi.',
            heading: 'Tanggung Jawab Utama',
            items: [
                'Mencatat pemasukan dan pengeluaran kas HIMASTER secara rutin',
                'Menyusun laporan pertanggungjawaban keuangan untuk kebutuhan organisasi',
                'Menjaga bukti transaksi (nota/kuitansi) dan rekap saldo agar mudah diperiksa pengurus'
            ],
            tags: ['Bendahara', 'HIMASTER', 'Laporan Keuangan']
        },
        pijak: {
            meta: '2026 · Kolaborasi IBM SkillsBuild',
            title: 'Peserta Program Pijak',
            summary:
                'Mengikuti program pembelajaran dan mengerjakan proyek Kaliber (Kalkulasi Kelayakan Ekstensi Beasiswa Cerdas).',
            heading: 'Highlight Kegiatan',
            items: [
                'Mengerjakan proyek Kaliber untuk kalkulasi kelayakan ekstensi Beasiswa Cerdas',
                'Berkoordinasi dengan tim dalam menyusun alur dan dokumentasi'
            ],
            tags: ['Program Pijak', 'IBM SkillsBuild', 'Kaliber']
        },
        kuliah: {
            meta: '2025 — Sekarang · Universitas PGRI Wiranegara',
            title: 'Mahasiswa Ilmu Komputer',
            summary:
                'Menjalani perkuliahan dan tugas kelompok dengan fokus utama pada perancangan antarmuka dan kerja tim.',
            heading: 'Fokus Perkuliahan',
            items: [
                'Merancang wireframe, user flow, dan prototipe di Figma',
                'Mempraktikkan dasar Java dan Python'
            ],
            tags: ['Ilmu Komputer', 'UI/UX', 'Java', 'Python']
        }
    }
};

function initPortfolioTabs() {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
    const triggers = Array.from(document.querySelectorAll('a[href^="#"]'));

    function showSection(idWithHash) {
        const cleanId = (idWithHash || '').replace('#', '');
        const target = document.getElementById(cleanId);
        if (!target) return;

        sections.forEach((sec) => {
            sec.classList.toggle('active-section', sec.id === cleanId);
        });

        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${cleanId}`);
        });
    }

    triggers.forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                showSection(href);
            }
        });
    });

    const initialHash =
        window.location.hash && document.getElementById(window.location.hash.slice(1))
            ? window.location.hash
            : '#profile';
    showSection(initialHash);
}

function initModals() {
    const modal = document.getElementById('projectModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalMeta = document.getElementById('modalMeta');
    const modalTitle = document.getElementById('modalTitle');
    const modalSummary = document.getElementById('modalSummary');
    const modalListHeading = document.getElementById('modalListHeading');
    const modalDeliverables = document.getElementById('modalDeliverables');
    const modalTags = document.getElementById('modalTags');

    function openModal(type, key) {
        const data = DETAILS[type]?.[key];
        if (!data || !modal) return;

        modalMeta.textContent = data.meta;
        modalTitle.textContent = data.title;
        modalSummary.textContent = data.summary;
        modalListHeading.textContent = data.heading;
        modalDeliverables.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
        modalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('.open-modal').forEach((btn) => {
        btn.addEventListener('click', () => openModal(btn.dataset.type, btn.dataset.key));
    });

    document.querySelectorAll('.exp-clickable').forEach((item) => {
        item.addEventListener('click', () => openModal(item.dataset.type, item.dataset.key));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(item.dataset.type, item.dataset.key);
            }
        });
    });

    closeModalBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initPortfolioTabs();
    initModals();
});
