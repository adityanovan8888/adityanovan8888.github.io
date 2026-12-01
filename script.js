document.addEventListener('DOMContentLoaded', () => {
    // Tampilkan ringkasan pendidikan dan pengalaman pada bagian About Me.
    const aboutDescription = document.querySelector('#about .section-desc');
    if (aboutDescription) {
        aboutDescription.textContent = 'Saya lulusan STT STIKMA Internasional Malang, jurusan Teknologi Informasi (2011), dan telah mengajar sejak 2010. Pada 2010–2022, saya mengajar Multimedia dan Teknik Komputer dan Jaringan (TKJ) di SMKS AR-Roudhoh Beji. Sejak 2022, saya mengajar Informatika, Koding, dan Kecerdasan Artifisial di SMKN 1 Purwosari, Pasuruan.';
    }

    // ------------------------------------------------
    // 1. Theme Toggle (Dark / Light Mode)
    // ------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const iconMoon = document.getElementById('icon-moon');
    const iconSun = document.getElementById('icon-sun');

    // Cek preferensi tema yang tersimpan di browser
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        body.classList.remove('light-mode');
        iconMoon.classList.add('hidden');
        iconSun.classList.remove('hidden');
    } else {
        // Default ke light mode
        body.classList.add('light-mode');
        body.classList.remove('dark-mode');
        iconSun.classList.add('hidden');
        iconMoon.classList.remove('hidden');
    }

    // Fungsi Toggle Tema
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            iconMoon.classList.add('hidden');
            iconSun.classList.remove('hidden');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            iconSun.classList.add('hidden');
            iconMoon.classList.remove('hidden');
            localStorage.setItem('theme', 'light');
        }
    });

    // ------------------------------------------------
    // 2. Mobile Navigation Menu Toggle
    // ------------------------------------------------
    const mobileToggleBtn = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const iconHamburger = document.getElementById('icon-hamburger');
    const iconClose = document.getElementById('icon-close');

    function closeMobileMenu() {
        if (navLinks && navLinks.classList.contains('open')) {
            navLinks.classList.remove('open');
            if (mobileToggleBtn) {
                mobileToggleBtn.setAttribute('aria-expanded', 'false');
                mobileToggleBtn.setAttribute('aria-label', 'Buka menu navigasi');
            }
            if (iconHamburger && iconClose) {
                iconHamburger.classList.remove('hidden');
                iconClose.classList.add('hidden');
            }
        }
    }

    function toggleMobileMenu() {
        if (!navLinks) return;
        const isOpen = navLinks.classList.toggle('open');
        mobileToggleBtn.setAttribute('aria-expanded', String(isOpen));
        mobileToggleBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
        if (isOpen) {
            iconHamburger.classList.add('hidden');
            iconClose.classList.remove('hidden');
        } else {
            iconHamburger.classList.remove('hidden');
            iconClose.classList.add('hidden');
        }
    }

    if (mobileToggleBtn) {
        mobileToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileMenu();
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    document.addEventListener('click', (e) => {
        if (navLinks && mobileToggleBtn && !navLinks.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
            closeMobileMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });

    window.matchMedia('(min-width: 1151px)').addEventListener('change', (e) => {
        if (e.matches) closeMobileMenu();
    });

    // ------------------------------------------------
    // 3. Certificate Preview
    // ------------------------------------------------
    const certificateDialog = document.getElementById('certificate-dialog');
    const certificateDialogTitle = document.getElementById('certificate-dialog-title');
    const certificateDialogContent = document.getElementById('certificate-dialog-content');
    const certificateDialogClose = document.getElementById('certificate-dialog-close');
    const certificateTriggers = document.querySelectorAll('.certificate-trigger');
    let hoverOpenTimer;
    let hoverCloseTimer;
    let openedByHover = false;
    let hoverSuppressedUntil = 0;

    function clearHoverCloseTimer() {
        window.clearTimeout(hoverCloseTimer);
    }

    function clearHoverOpenTimer() {
        window.clearTimeout(hoverOpenTimer);
    }

    function closeCertificatePreview() {
        clearHoverOpenTimer();
        clearHoverCloseTimer();
        if (certificateDialog && certificateDialog.open) {
            hoverSuppressedUntil = Date.now() + 350;
            certificateDialog.close();
        }
    }

    function openCertificatePreview(trigger, fromHover) {
        if (!certificateDialog || !certificateDialogTitle || !certificateDialogContent) return;

        clearHoverOpenTimer();
        clearHoverCloseTimer();
        openedByHover = fromHover;
        const title = trigger.dataset.certificateTitle;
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

        if (!certificateDialog.open) {
            certificateDialog.showModal();
        }
    }

    function scheduleHoverClose() {
        if (!openedByHover) return;

        clearHoverOpenTimer();
        clearHoverCloseTimer();
        hoverCloseTimer = window.setTimeout(() => {
            if (!certificateDialog.matches(':hover')) {
                closeCertificatePreview();
            }
        }, 1000);
    }

    certificateTriggers.forEach(trigger => {
        trigger.addEventListener('pointerenter', event => {
            if (event.pointerType === 'mouse' && Date.now() >= hoverSuppressedUntil) {
                clearHoverOpenTimer();
                hoverOpenTimer = window.setTimeout(() => openCertificatePreview(trigger, true), 250);
            }
        });
        trigger.addEventListener('pointerleave', () => {
            clearHoverOpenTimer();
            scheduleHoverClose();
        });
        trigger.addEventListener('click', () => openCertificatePreview(trigger, false));
    });

    if (certificateDialog) {
        certificateDialog.addEventListener('pointerenter', clearHoverCloseTimer);
        certificateDialog.addEventListener('pointerleave', scheduleHoverClose);
        certificateDialog.addEventListener('cancel', event => {
            event.preventDefault();
            closeCertificatePreview();
        });
        certificateDialog.addEventListener('close', () => {
            openedByHover = false;
            certificateDialogContent.replaceChildren();
        });
        certificateDialog.addEventListener('click', event => {
            if (event.target === certificateDialog) closeCertificatePreview();
        });
    }

    if (certificateDialogClose) {
        certificateDialogClose.addEventListener('click', closeCertificatePreview);
    }

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && certificateDialog && certificateDialog.open) {
            closeCertificatePreview();
        }
    });

    // ------------------------------------------------
    // 4. Image loading and missing-image fallback
    // ------------------------------------------------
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
        note.textContent = 'Unggah gambar ke assets/projects/ untuk menampilkan thumbnail';
        placeholder.append(name, note);
        projectLink.replaceWith(placeholder);
    }

    function showImageFallback(image) {
        if (image.dataset.fallbackShown === 'true') return;
        image.dataset.fallbackShown = 'true';

        const projectLink = image.closest('.project-image-link');
        if (projectLink) {
            createProjectPlaceholder(projectLink);
            return;
        }

        const certificateButton = image.closest('.certificate-trigger');
        if (certificateButton) {
            certificateButton.disabled = true;
            certificateButton.setAttribute('aria-label', 'Pratinjau sertifikat tidak dapat dimuat');
            const placeholder = document.createElement('span');
            placeholder.textContent = 'Pratinjau tidak tersedia';
            placeholder.style.cssText = 'display:grid;place-items:center;width:100%;height:100%;color:var(--text-muted);font-size:.85rem;text-align:center;';
            image.replaceWith(placeholder);
            return;
        }

        if (image.classList.contains('profile-photo')) {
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
        if (isProfile) {
            image.loading = 'eager';
            image.fetchPriority = 'high';
        } else {
            image.loading = 'lazy';
        }

        image.addEventListener('error', () => showImageFallback(image), { once: true });
        if (image.complete && image.naturalWidth === 0) {
            showImageFallback(image);
        }
    });

    // ------------------------------------------------
    // 5. Scrollspy: Highlight Active Nav Link on Scroll
    // ------------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a:not(.btn-primary)');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        const scrollPosition = window.pageYOffset + 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        if (currentSection) {
            navAnchors.forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === `#${currentSection}`) {
                    a.classList.add('active');
                }
            });
        }
    });
});
