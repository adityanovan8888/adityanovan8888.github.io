document.addEventListener('DOMContentLoaded', () => {
    // About Me: gunakan dua paragraf agar riwayat pendidikan dan pengalaman mudah dibaca.
    const aboutDescription = document.querySelector('#about .section-desc');
    if (aboutDescription) {
        const aboutCopy = document.createElement('div');
        aboutCopy.className = 'about-description';
        aboutCopy.innerHTML = `
            <p>Pendidik vokasi dan praktisi IT yang lulus dari STT STIKMA Internasional Malang pada 2011 dengan latar belakang bidang teknologi informasi. Memulai perjalanan mengajar pada 2010 di SMKS AR-Roudhoh Beji hingga 2022, mengampu mata pelajaran Multimedia dan Teknik Komputer Jaringan.</p>
            <p>Sejak 2022, mengajar di SMKN 1 Purwosari, Pasuruan, pada mata pelajaran Informatika, Pemrograman, dan Kecerdasan Artifisial. Berkomitmen menghadirkan pembelajaran berbasis proyek yang relevan dengan dunia industri dan perkembangan teknologi.</p>
        `;
        aboutDescription.replaceWith(aboutCopy);

        const aboutStyle = document.createElement('style');
        aboutStyle.textContent = `
            #about .section-header { max-width: 820px; }
            #about .about-description { width: 100%; margin-top: 2px; color: var(--text-muted); text-align: left; font-size: 1rem; line-height: 1.85; }
            #about .about-description p + p { margin-top: 1rem; }
            @media (max-width: 576px) {
                #about .about-description { font-size: .95rem; line-height: 1.75; }
                #about .about-description p + p { margin-top: .85rem; }
            }
        `;
        document.head.appendChild(aboutStyle);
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

    // Use project placeholders only when an image truly fails to load.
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

    // Highlight the active navigation link based on the visible section.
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
