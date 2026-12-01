document.addEventListener('DOMContentLoaded', () => {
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

    // Tutup menu saat link navigasi diklik
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Tutup menu saat klik di luar navbar
    document.addEventListener('click', (e) => {
        if (navLinks && mobileToggleBtn && !navLinks.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Tutup menu dengan tombol Esc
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
    // 4. Scrollspy: Highlight Active Nav Link on Scroll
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
