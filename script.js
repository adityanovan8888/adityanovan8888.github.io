document.addEventListener('DOMContentLoaded', () => {
    // About Me: gunakan dua paragraf agar riwayat pendidikan dan pengalaman mudah dibaca.
    const aboutDescription = document.querySelector('#about .section-desc');
    if (aboutDescription) {
        const aboutCopy = document.createElement('div');
        aboutCopy.className = 'about-description';
        aboutCopy.innerHTML = `
            <p>Pendidik vokasi dan praktisi IT yang lulus dari STT STIKMA Internasional Malang pada 2011 dengan latar belakang bidang Informatika. Memulai perjalanan mengajar pada 2010 di SMKS AR-Roudhoh Beji hingga 2022, mengampu mata pelajaran Multimedia dan Teknik Komputer Jaringan.</p>
            <p>Sejak 2022, mengajar di SMKN 1 Purwosari, Pasuruan, pada mata pelajaran Informatika, Koding dan Kecerdasan Artifisial. Berkomitmen menghadirkan pembelajaran berbasis proyek yang relevan dengan dunia industri dan perkembangan teknologi.</p>
        `;
        aboutDescription.replaceWith(aboutCopy);

        const aboutStyle = document.createElement('style');
        aboutStyle.textContent = `
            #about .section-header { max-width: 820px; }
            #about .about-description { width: 100%; margin-top: 2px; color: var(--text-muted); text-align: center; text-align-last: center; font-size: 1rem; line-height: 1.85; }
            #about .about-description p + p { margin-top: 1rem; }
            @media (max-width: 576px) {
                #about .about-description { font-size: .95rem; line-height: 1.75; }
                #about .about-description p + p { margin-top: .85rem; }
            }
        `;
        document.head.appendChild(aboutStyle);
    }

    // Skills: tampilkan kompetensi dalam kartu agar mudah dipindai dan responsif.
    const skillsSection = document.querySelector('#skills .section-container');
    if (skillsSection) {
        const skillsContent = document.createElement('div');
        skillsContent.className = 'skills-content';
        skillsContent.innerHTML = `
            <p class="skills-intro">Memadukan kompetensi teknologi informasi, pengembangan perangkat lunak, dan keahlian pedagogis untuk merancang solusi digital serta menghadirkan inovasi pembelajaran yang relevan dengan kebutuhan pendidikan vokasi.</p>
            <div class="skills-grid">
                <article class="skill-card">
                    <span class="skill-number">01</span>
                    <h3>Software Development &amp; Web Architecture</h3>
                    <p class="skill-translation">Pengembangan Perangkat Lunak dan Arsitektur Web</p>
                    <ul>
                        <li>Web development menggunakan HTML, CSS, JavaScript, dan PHP.</li>
                        <li>Pemrograman Python untuk pengembangan solusi dan otomasi digital.</li>
                        <li>Pengembangan aplikasi berbasis framework Laravel.</li>
                        <li>Pengelolaan basis data menggunakan MySQL dan Google Sheets.</li>
                        <li>Perancangan arsitektur sistem, struktur aplikasi, alur proses, dan integrasi basis data.</li>
                        <li>Pengembangan aplikasi web, sistem informasi, serta solusi digital sesuai kebutuhan pengguna.</li>
                    </ul>
                </article>
                <article class="skill-card">
                    <span class="skill-number">02</span>
                    <h3>Vocational Education &amp; Curriculum Development</h3>
                    <p class="skill-translation">Pendidikan Vokasi dan Pengembangan Kurikulum</p>
                    <ul>
                        <li>Pengembangan kurikulum, alur tujuan pembelajaran, dan tujuan pembelajaran SMK.</li>
                        <li>Penyusunan modul ajar, LKPD, perangkat pembelajaran, dan instrumen asesmen.</li>
                        <li>Perancangan evaluasi pembelajaran serta soal berbasis keterampilan berpikir tingkat tinggi (HOTS).</li>
                        <li>Integrasi kompetensi digital dan keterampilan kejuruan dengan kebutuhan dunia usaha dan dunia industri (DUDI).</li>
                        <li>Pengembangan materi pembelajaran berbasis kompetensi dan konteks dunia kerja.</li>
                    </ul>
                </article>
                <article class="skill-card">
                    <span class="skill-number">03</span>
                    <h3>Adaptive Learning &amp; Educational Technology</h3>
                    <p class="skill-translation">Pembelajaran Adaptif dan Teknologi Pendidikan</p>
                    <ul>
                        <li>Penerapan pembelajaran adaptif, interaktif, dan berpusat pada peserta didik.</li>
                        <li>Pemanfaatan kecerdasan buatan (Artificial Intelligence/AI) sebagai pendukung pembelajaran.</li>
                        <li>Pengembangan media, sumber belajar, dan aktivitas pembelajaran digital.</li>
                        <li>Integrasi teknologi dalam pelaksanaan asesmen, evaluasi, dan umpan balik pembelajaran.</li>
                        <li>Penerapan pendekatan pembelajaran mendalam (deep learning) untuk mendorong pemahaman dan penerapan konsep.</li>
                    </ul>
                </article>
                <article class="skill-card">
                    <span class="skill-number">04</span>
                    <h3>Digital Productivity &amp; Data Management</h3>
                    <p class="skill-translation">Produktivitas Digital dan Pengelolaan Data</p>
                    <ul>
                        <li>Penggunaan Microsoft Office: Word, Excel, dan PowerPoint.</li>
                        <li>Pemanfaatan Google Workspace: Docs, Sheets, Forms, serta Google Apps Script.</li>
                        <li>Pengolahan, analisis, dan penyajian data untuk kebutuhan pendidikan dan administrasi.</li>
                        <li>Otomatisasi pekerjaan administratif berbasis spreadsheet dan platform digital.</li>
                        <li>Pemanfaatan layanan cloud untuk kolaborasi dan pengelolaan informasi.</li>
                    </ul>
                </article>
            </div>
            <div class="skill-stack">
                <div class="skill-stack-heading">
                    <span class="section-badge">Technology Stack</span>
                    <h3>Teknologi &amp; Perangkat Kerja</h3>
                </div>
                <dl class="skill-stack-list">
                    <div><dt>Programming &amp; Development</dt><dd>Python <span>•</span> PHP <span>•</span> JavaScript <span>•</span> HTML5 <span>•</span> CSS3 <span>•</span> Laravel</dd></div>
                    <div><dt>Database &amp; Platform</dt><dd>MySQL <span>•</span> Google Sheets <span>•</span> Google Apps Script</dd></div>
                    <div><dt>Digital Productivity</dt><dd>Microsoft Word <span>•</span> Excel <span>•</span> PowerPoint <span>•</span> Google Workspace <span>•</span> AI Tools</dd></div>
                </dl>
            </div>
            <aside class="skills-positioning">
                <span class="positioning-label">Professional Positioning</span>
                <h3>TECH-EDUCATOR</h3>
                <p>Software Developer <span>|</span> Vocational Educator <span>|</span> Digital Learning Innovator</p>
                <p class="positioning-tagline">Bridging Technology, Software Development, and Vocational Education through Digital Innovation.</p>
            </aside>
        `;
        skillsSection.appendChild(skillsContent);

        const skillsStyle = document.createElement('style');
        skillsStyle.textContent = `
            #skills .section-header { max-width: 820px; }
            #skills .skills-content { margin-top: 38px; }
            #skills .skills-intro { max-width: 850px; margin: 0 auto 30px; color: var(--text-muted); text-align: center; line-height: 1.8; }
            #skills .skills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
            #skills .skill-card { position: relative; min-width: 0; padding: 26px; border: 1px solid var(--border-color); border-radius: 18px; background: var(--bg-card); box-shadow: var(--shadow); }
            #skills .skill-number { display: inline-grid; width: 38px; height: 38px; place-items: center; margin-bottom: 16px; border-radius: 12px; background: rgba(143, 82, 155, .12); color: var(--accent-primary); font-size: .85rem; font-weight: 700; }
            #skills .skill-card h3 { color: var(--text-main); font-size: 1.08rem; line-height: 1.45; }
            #skills .skill-translation { margin-top: 4px; color: var(--accent-primary); font-size: .84rem; font-weight: 600; line-height: 1.5; }
            #skills .skill-card ul { display: grid; gap: 10px; margin-top: 18px; }
            #skills .skill-card li { position: relative; padding-left: 20px; color: var(--text-muted); font-size: .9rem; line-height: 1.65; }
            #skills .skill-card li::before { position: absolute; top: .68em; left: 1px; width: 7px; height: 7px; border-radius: 50%; background: var(--accent-primary); content: ''; }
            #skills .skill-stack { margin-top: 24px; padding: 28px; border: 1px solid var(--border-color); border-radius: 18px; background: var(--bg-card); box-shadow: var(--shadow); }
            #skills .skill-stack-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 18px; }
            #skills .skill-stack-heading h3 { color: var(--text-main); font-size: 1.15rem; }
            #skills .skill-stack-list { display: grid; gap: 0; }
            #skills .skill-stack-list > div { display: grid; grid-template-columns: minmax(190px, .7fr) 1.7fr; gap: 18px; padding: 14px 0; border-top: 1px solid var(--border-color); }
            #skills .skill-stack-list dt { color: var(--text-main); font-size: .88rem; font-weight: 700; }
            #skills .skill-stack-list dd { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }
            #skills .skill-stack-list dd span, #skills .skills-positioning p span { padding: 0 4px; color: var(--accent-primary); }
            #skills .skills-positioning { margin-top: 24px; padding: 34px 24px; border: 1px solid var(--border-color); border-radius: 18px; background: linear-gradient(135deg, rgba(143, 82, 155, .12), transparent 75%), var(--bg-card); text-align: center; }
            #skills .positioning-label { color: var(--accent-primary); font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
            #skills .skills-positioning h3 { margin-top: 8px; color: var(--text-main); font-size: clamp(1.5rem, 3vw, 2rem); letter-spacing: .08em; }
            #skills .skills-positioning p { margin-top: 8px; color: var(--text-muted); font-size: .92rem; line-height: 1.7; }
            #skills .skills-positioning .positioning-tagline { max-width: 680px; margin: 12px auto 0; color: var(--text-main); font-size: .95rem; }
            @media (max-width: 720px) {
                #skills .skills-grid { grid-template-columns: 1fr; gap: 15px; }
                #skills .skill-card, #skills .skill-stack { padding: 22px; }
                #skills .skill-stack-list > div { grid-template-columns: 1fr; gap: 5px; }
                #skills .skill-stack-heading { align-items: flex-start; flex-direction: column; }
            }
            @media (max-width: 576px) {
                #skills .skills-content { margin-top: 28px; }
                #skills .skills-intro { font-size: .94rem; }
                #skills .skill-card li { font-size: .87rem; }
                #skills .skills-positioning { padding: 28px 18px; }
            }
        `;
        document.head.appendChild(skillsStyle);
    }

    // Theme toggle
    const body = document.body;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const iconMoon = document.getElementById('icon-moon');
    const iconSun = document.getElementById('icon-sun');
    const setTheme = theme => {
        body.classList.toggle('dark-mode', theme === 'dark');
        body.classList.toggle('light-mode', theme !== 'dark');
        iconMoon?.classList.toggle('hidden', theme === 'dark');
        iconSun?.classList.toggle('hidden', theme !== 'dark');
        localStorage.setItem('theme', theme);
    };
    setTheme(localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');
    themeToggleBtn?.addEventListener('click', () => setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark'));

    // Mobile navigation
    const mobileToggleBtn = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const iconHamburger = document.getElementById('icon-hamburger');
    const iconClose = document.getElementById('icon-close');
    function closeMobileMenu() {
        navLinks?.classList.remove('open');
        mobileToggleBtn?.setAttribute('aria-expanded', 'false');
        mobileToggleBtn?.setAttribute('aria-label', 'Buka menu navigasi');
        iconHamburger?.classList.remove('hidden');
        iconClose?.classList.add('hidden');
    }
    mobileToggleBtn?.addEventListener('click', event => {
        event.stopPropagation();
        const isOpen = navLinks?.classList.toggle('open') ?? false;
        mobileToggleBtn.setAttribute('aria-expanded', String(isOpen));
        mobileToggleBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
        iconHamburger?.classList.toggle('hidden', isOpen);
        iconClose?.classList.toggle('hidden', !isOpen);
    });
    document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', closeMobileMenu));
    document.addEventListener('click', event => {
        if (navLinks && mobileToggleBtn && !navLinks.contains(event.target) && !mobileToggleBtn.contains(event.target)) closeMobileMenu();
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMobileMenu(); });
    window.matchMedia('(min-width: 1151px)').addEventListener('change', event => { if (event.matches) closeMobileMenu(); });

    // Certificate preview dialog
    const certificateDialog = document.getElementById('certificate-dialog');
    const certificateDialogTitle = document.getElementById('certificate-dialog-title');
    const certificateDialogContent = document.getElementById('certificate-dialog-content');
    const certificateDialogClose = document.getElementById('certificate-dialog-close');
    let hoverOpenTimer;
    let hoverCloseTimer;
    let openedByHover = false;
    let hoverSuppressedUntil = 0;
    function closeCertificatePreview() {
        clearTimeout(hoverOpenTimer);
        clearTimeout(hoverCloseTimer);
        if (certificateDialog?.open) {
            hoverSuppressedUntil = Date.now() + 350;
            certificateDialog.close();
        }
    }
    function openCertificatePreview(trigger, fromHover = false) {
        if (!certificateDialog || !certificateDialogTitle || !certificateDialogContent) return;
        clearTimeout(hoverOpenTimer);
        clearTimeout(hoverCloseTimer);
        openedByHover = fromHover;
        const title = trigger.dataset.certificateTitle || trigger.getAttribute('aria-label') || 'Pratinjau sertifikat';
        certificateDialogTitle.textContent = title;
        certificateDialogContent.replaceChildren();
        if (trigger.dataset.certificateType === 'pdf') {
            const frame = document.createElement('iframe');
            frame.className = 'certificate-dialog-pdf';
            frame.src = `${trigger.dataset.certificateSrc}#view=Fit&toolbar=0&navpanes=0`;
            frame.title = title;
            certificateDialogContent.appendChild(frame);
        } else {
            const image = document.createElement('img');
            image.className = 'certificate-dialog-image';
            image.src = trigger.dataset.certificateSrc;
            image.alt = title;
            certificateDialogContent.appendChild(image);
        }
        if (!certificateDialog.open) certificateDialog.showModal();
    }
    function scheduleHoverClose() {
        if (!openedByHover) return;
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = setTimeout(() => {
            if (certificateDialog && !certificateDialog.matches(':hover')) closeCertificatePreview();
        }, 1000);
    }
    document.querySelectorAll('.certificate-trigger').forEach(trigger => {
        trigger.addEventListener('pointerenter', event => {
            if (event.pointerType === 'mouse' && Date.now() >= hoverSuppressedUntil) {
                hoverOpenTimer = setTimeout(() => openCertificatePreview(trigger, true), 250);
            }
        });
        trigger.addEventListener('pointerleave', () => { clearTimeout(hoverOpenTimer); scheduleHoverClose(); });
        trigger.addEventListener('click', () => openCertificatePreview(trigger));
    });
    certificateDialog?.addEventListener('pointerenter', () => clearTimeout(hoverCloseTimer));
    certificateDialog?.addEventListener('pointerleave', scheduleHoverClose);
    certificateDialog?.addEventListener('cancel', event => { event.preventDefault(); closeCertificatePreview(); });
    certificateDialog?.addEventListener('close', () => {
        openedByHover = false;
        certificateDialogContent?.replaceChildren();
    });
    certificateDialog?.addEventListener('click', event => { if (event.target === certificateDialog) closeCertificatePreview(); });
    certificateDialogClose?.addEventListener('click', closeCertificatePreview);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && certificateDialog?.open) closeCertificatePreview();
    });

    // Project image fallback
    function createProjectPlaceholder(projectLink) {
        const card = projectLink.closest('.project-card');
        const projectName = card?.querySelector('.project-title')?.textContent.trim() || 'Proyek';
        const placeholder = document.createElement('div');
        placeholder.className = 'project-placeholder';
        placeholder.setAttribute('role', 'img');
        placeholder.setAttribute('aria-label', `Pratinjau ${projectName} belum tersedia`);
        const name = document.createElement('span');
        name.className = 'project-placeholder-name';
        name.textContent = projectName;
        const note = document.createElement('span');
        note.className = 'project-placeholder-stack';
        note.textContent = 'Pratinjau gambar tidak tersedia';
        placeholder.append(name, note);
        projectLink.replaceWith(placeholder);
    }
    function showImageFallback(image) {
        if (image.dataset.fallbackShown === 'true') return;
        image.dataset.fallbackShown = 'true';
        const projectLink = image.closest('.project-image-link');
        if (projectLink) {
            createProjectPlaceholder(projectLink);
        } else if (image.closest('.certificate-trigger')) {
            const button = image.closest('.certificate-trigger');
            button.disabled = true;
            button.setAttribute('aria-label', 'Pratinjau sertifikat tidak dapat dimuat');
            const placeholder = document.createElement('span');
            placeholder.textContent = 'Pratinjau tidak tersedia';
            placeholder.style.cssText = 'display:grid;place-items:center;width:100%;height:100%;color:var(--text-muted);font-size:.85rem;text-align:center;';
            image.replaceWith(placeholder);
        } else if (image.classList.contains('profile-photo')) {
            const placeholder = document.createElement('div');
            placeholder.className = 'profile-photo';
            placeholder.setAttribute('role', 'img');
            placeholder.setAttribute('aria-label', image.alt || 'Foto profil tidak tersedia');
            placeholder.textContent = 'Foto profil tidak tersedia';
            placeholder.style.cssText = 'display:grid;place-items:center;min-height:280px;padding:24px;background:var(--bg-card);color:var(--text-muted);text-align:center;';
            image.replaceWith(placeholder);
        }
    }
    document.querySelectorAll('img').forEach(image => {
        const isProfile = image.classList.contains('profile-photo');
        image.decoding = 'async';
        image.loading = isProfile ? 'eager' : 'lazy';
        if (isProfile) image.fetchPriority = 'high';
        image.addEventListener('error', () => showImageFallback(image), { once: true });
        if (image.complete && image.naturalWidth === 0) showImageFallback(image);
    });

    // Active navigation
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a:not(.btn-primary)');
    window.addEventListener('scroll', () => {
        let currentSection = '';
        const scrollPosition = window.pageYOffset + 140;
        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
                currentSection = section.id;
            }
        });
        if (currentSection) navAnchors.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
        });
    });
});
