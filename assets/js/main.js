/* ============================================================
   STACKLY MEDICAL — MAIN.JS
   Shared behavior across all public pages.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- PRELOADER ---------- */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        document.body.classList.add('preloader-active');
        const percentEl = document.getElementById('preloader-percent');
        const fillEl = document.getElementById('preloader-fill');
        
        const duration = 3000; // 3 seconds loading time
        const start = performance.now();
        
        const updateLoader = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const percentage = Math.floor(progress * 100);
            
            if (percentEl) percentEl.textContent = percentage;
            if (fillEl) fillEl.style.width = `${percentage}%`;
            
            if (progress < 1) {
                requestAnimationFrame(updateLoader);
            } else {
                // Done loading
                setTimeout(() => {
                    preloader.classList.add('fade-out');
                    document.body.classList.remove('preloader-active');
                }, 200);
            }
        };
        requestAnimationFrame(updateLoader);
    }

    /* ---------- AOS INIT ---------- */
    if (window.AOS) {
        AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic', offset: 60 });
    }

    /* ---------- HERO MOUSE PARALLAX ---------- */
    const heroSection = document.querySelector('.hero-vida');
    if (heroSection) {
        const floatCards   = heroSection.querySelectorAll('.hero-float-card');
        const badgeWidget  = heroSection.querySelector('.circular-badge-widget');
        const bgGlow       = heroSection.querySelector('.hero-bg-glow');
        const bgGlow2      = heroSection.querySelector('.hero-bg-glow-2');

        heroSection.addEventListener('mousemove', (e) => {
            const rect   = heroSection.getBoundingClientRect();
            const xRatio = (e.clientX - rect.left)  / rect.width  - 0.5; // -0.5 to 0.5
            const yRatio = (e.clientY - rect.top)   / rect.height - 0.5;

            floatCards.forEach((card, i) => {
                const depth = i === 0 ? 14 : 20;
                card.style.transform = `translate(${xRatio * depth}px, ${yRatio * depth}px)`;
            });

            if (badgeWidget) {
                badgeWidget.style.transform = `translate(${xRatio * -10}px, ${yRatio * -10}px) scale(1)`;
            }

            if (bgGlow) {
                bgGlow.style.transform = `translate(${xRatio * 40}px, ${yRatio * 30}px) scale(1)`;
            }
            if (bgGlow2) {
                bgGlow2.style.transform = `translate(${xRatio * -30}px, ${yRatio * -20}px) scale(1)`;
            }
        });

        heroSection.addEventListener('mouseleave', () => {
            floatCards.forEach(card => { card.style.transform = ''; });
            if (badgeWidget) badgeWidget.style.transform = '';
            if (bgGlow)  bgGlow.style.transform  = '';
            if (bgGlow2) bgGlow2.style.transform = '';
        });
    }

    /* ---------- HERO STATS ANIMATED COUNT ---------- */
    const heroStatNums = document.querySelectorAll('.hsp-num');
    if (heroStatNums.length) {
        heroStatNums.forEach(el => {
            const rawText = el.textContent.trim(); // e.g. "50k+", "15+", "98%"
            const suffix  = rawText.replace(/[\d.]/g, '');  // "k+", "+", "%"
            const value   = parseFloat(rawText);
            if (isNaN(value)) return;

            // Animated tick from 0
            const dur = 1800;
            const startTime = performance.now();
            const tick = (now) => {
                const p = Math.min((now - startTime) / dur, 1);
                const eased = 1 - Math.pow(1 - p, 4);
                const current = (value * eased).toFixed(value % 1 !== 0 ? 1 : 0);
                el.textContent = current + suffix;
                if (p < 1) requestAnimationFrame(tick);
                else el.textContent = rawText; // ensure exact final text
            };
            // Delay to play after preloader
            setTimeout(() => requestAnimationFrame(tick), 3400);
        });
    }

    /* ---------- STICKY / BLUR NAVBAR ---------- */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const onScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        };
        onScroll();
        window.addEventListener('scroll', onScroll);
    }

    /* ---------- ACTIVE MENU HIGHLIGHT ---------- */
    const currentPage = (location.pathname.split('/').pop() || 'index.html');
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    /* ---------- MOBILE HAMBURGER ---------- */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        // Create backdrop overlay element dynamically
        const overlay = document.createElement('div');
        overlay.className = 'nav-backdrop';
        document.body.appendChild(overlay);

        /* ------ Scroll Lock (works on iOS Safari + Android) ------ */
        let scrollY = 0;

        const lockScroll = () => {
            scrollY = window.scrollY;
            document.documentElement.style.overflow = 'hidden';
            document.body.style.overflow   = 'hidden';
            document.body.style.position   = 'fixed';
            document.body.style.top        = `-${scrollY}px`;
            document.body.style.left       = '0';
            document.body.style.right      = '0';
            document.body.style.width      = '100%';
        };

        const unlockScroll = () => {
            document.documentElement.style.overflow = '';
            document.body.style.overflow   = '';
            document.body.style.position   = '';
            document.body.style.top        = '';
            document.body.style.left       = '';
            document.body.style.right      = '';
            document.body.style.width      = '';
            window.scrollTo({ top: scrollY, behavior: 'instant' });
        };
        /* ---------------------------------------------------------- */

        const toggleMenu = (forceClose = false) => {
            const isOpen = forceClose ? false : !navMenu.classList.contains('open');
            navMenu.classList.toggle('open', isOpen);
            hamburger.classList.toggle('active', isOpen);
            overlay.classList.toggle('active', isOpen);
            isOpen ? lockScroll() : unlockScroll();
            // Inject mobile CTA buttons on first open
            if (isOpen && !navMenu.querySelector('.mobile-nav-cta')) {
                const ctaBlock = document.createElement('div');
                ctaBlock.className = 'mobile-nav-cta';
                ctaBlock.innerHTML = `
                    <a href="login.html" class="btn btn-outline btn-block">Login</a>
                    <a href="signup.html" class="btn btn-primary btn-block">Sign Up</a>
                `;
                navMenu.appendChild(ctaBlock);
            }
        };

        hamburger.addEventListener('click', () => toggleMenu());
        overlay.addEventListener('click', () => toggleMenu(true));

        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') toggleMenu(true);
        });

        // Close menu on desktop resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) toggleMenu(true);
        });

        navMenu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => toggleMenu(true));
        });
    }

    /* ---------- COUNTER ANIMATION ---------- */
    const counters = document.querySelectorAll('.count[data-target]');
    if (counters.length) {
        const animateCounter = (el) => {
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || '';
            const duration = 1600;
            const start = performance.now();
            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
                if (progress < 1) requestAnimationFrame(step);
                else el.textContent = target.toLocaleString() + suffix;
            };
            requestAnimationFrame(step);
        };
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });
        counters.forEach(c => obs.observe(c));
    }

    /* ---------- TESTIMONIAL SLIDER ---------- */
    const track = document.querySelector('.testimonial-track');
    if (track) {
        const slides = track.querySelectorAll('.testimonial-slide');
        const dotsWrap = document.querySelector('.slider-dots');
        let idx = 0;

        slides.forEach((s, i) => { s.style.display = i === 0 ? 'block' : 'none'; });

        if (dotsWrap) {
            slides.forEach((_, i) => {
                const dot = document.createElement('button');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => showSlide(i));
                dotsWrap.appendChild(dot);
            });
        }

        function showSlide(i) {
            slides[idx].style.display = 'none';
            dotsWrap?.children[idx]?.classList.remove('active');
            idx = (i + slides.length) % slides.length;
            slides[idx].style.display = 'block';
            dotsWrap?.children[idx]?.classList.add('active');
        }

        setInterval(() => showSlide(idx + 1), 4500);
    }

    /* ---------- GALLERY LIGHTBOX ---------- */
    const galleryLinks = document.querySelectorAll('.gallery-grid a');
    const lightbox = document.querySelector('.lightbox');
    if (galleryLinks.length && lightbox) {
        const lbImg = lightbox.querySelector('img');
        galleryLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                lbImg.src = link.querySelector('img').src;
                lightbox.classList.add('open');
            });
        });
        lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
    }

    /* ---------- CONTACT / GENERIC FORM VALIDATION ---------- */
    const validatedForms = document.querySelectorAll('form[data-validate]');
    validatedForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;
            form.querySelectorAll('[required]').forEach(input => {
                const field = input.closest('.field');
                const isEmail = input.type === 'email';
                const emailOk = !isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
                if (!input.value.trim() || !emailOk) {
                    field?.classList.add('error');
                    valid = false;
                } else {
                    field?.classList.remove('error');
                }
            });
            const successBox = form.querySelector('.form-success');
            if (valid) {
                form.reset();
                if (successBox) {
                    successBox.style.display = 'block';
                    setTimeout(() => successBox.style.display = 'none', 4000);
                }
            }
        });
    });

    /* ---------- ACCORDION FAQ TOGGLE ---------- */
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.closest('.accordion-item');
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    /* ---------- HERO SLIDESHOW ---------- */
    const heroSlider = document.getElementById('heroSlider');
    if (heroSlider) {
        const slides  = heroSlider.querySelectorAll('.hero-slide');
        const dots    = heroSlider.querySelectorAll('#heroDots button');
        const prevBtn = document.getElementById('heroPrev');
        const nextBtn = document.getElementById('heroNext');
        let current   = 0;
        let timer     = null;
        const INTERVAL = 5000;

        const goTo = (index) => {
            slides[current].classList.remove('active');
            dots[current].classList.remove('active');
            current = (index + slides.length) % slides.length;
            slides[current].classList.add('active');
            dots[current].classList.add('active');
        };

        const next = () => goTo(current + 1);
        const prev = () => goTo(current - 1);

        const startTimer = () => {
            clearInterval(timer);
            timer = setInterval(next, INTERVAL);
        };

        // Arrow buttons
        nextBtn.addEventListener('click', () => { next(); startTimer(); });
        prevBtn.addEventListener('click', () => { prev(); startTimer(); });

        // Dot buttons
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => { goTo(i); startTimer(); });
        });

        // Pause on hover
        heroSlider.addEventListener('mouseenter', () => clearInterval(timer));
        heroSlider.addEventListener('mouseleave', () => startTimer());

        // Keyboard accessibility
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') { next(); startTimer(); }
            if (e.key === 'ArrowLeft')  { prev(); startTimer(); }
        });

        // Start autoplay
        startTimer();
    }

    /* ---------- PLAY/PAUSE PROMO VIDEO ---------- */
    const promoVideo = document.getElementById('promoVideo');
    const videoOverlay = document.getElementById('videoOverlay');
    const playBtn = document.getElementById('playBtn');

    if (promoVideo && videoOverlay && playBtn) {
        const toggleVideo = () => {
            if (promoVideo.paused) {
                promoVideo.play().catch(err => {
                    console.log("Autoplay / video play block:", err);
                });
                videoOverlay.classList.add('playing');
                promoVideo.setAttribute('controls', 'true');
            } else {
                promoVideo.pause();
                videoOverlay.classList.remove('playing');
                promoVideo.removeAttribute('controls');
            }
        };

        videoOverlay.addEventListener('click', (e) => {
            // Check if user clicked the overlay itself, the play button, or any SVG/path element inside it
            if (e.target === videoOverlay || e.target.closest('#playBtn')) {
                toggleVideo();
            }
        });

        promoVideo.addEventListener('pause', () => {
            videoOverlay.classList.remove('playing');
            promoVideo.removeAttribute('controls');
        });

        promoVideo.addEventListener('play', () => {
            videoOverlay.classList.add('playing');
            promoVideo.setAttribute('controls', 'true');
        });

        // Limit video playback to 15 seconds
        promoVideo.addEventListener('timeupdate', () => {
            if (promoVideo.currentTime >= 15) {
                promoVideo.pause();
                promoVideo.currentTime = 0;
            }
        });
    }

});

/* ---------- ECG SIGNATURE WAVEFORM (generated once, reused everywhere) ---------- */
function stacklyEcgSvg() {
    return `<svg viewBox="0 0 600 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,30 L60,30 L75,10 L90,50 L105,30 L160,30 L175,15 L190,45 L205,30 L300,30 L315,10 L330,50 L345,30 L400,30 L415,15 L430,45 L445,30 L600,30
                 L660,30 L675,10 L690,50 L705,30 L760,30 L775,15 L790,45 L805,30 L900,30 L915,10 L930,50 L945,30 L1000,30 L1015,15 L1030,45 L1045,30 L1200,30"/>
    </svg>`;
}
document.querySelectorAll('.ecg-line').forEach(el => { el.innerHTML = stacklyEcgSvg(); });
