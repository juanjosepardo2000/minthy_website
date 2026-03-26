// ==========================================
// MINTHY — script.js v4
// Motion-Driven: scroll reveals, counters,
// carousel, aurora, marquee
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initHeader();
        initHamburger();
        initScrollReveal();
        initCounters();
        initCarousels();
        initFAQ();
        initFormFeedback();
    }, 80);
});

// ==========================================
// HEADER scroll effect
// ==========================================
function initHeader() {
    const header = document.querySelector('header');
    if (!header) return;

    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ==========================================
// HAMBURGER mobile menu
// ==========================================
function initHamburger() {
    const btn = document.getElementById('hamburger');
    const nav = document.getElementById('main-nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        const open = btn.classList.toggle('open');
        nav.classList.toggle('mobile-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            btn.classList.remove('open');
            nav.classList.remove('mobile-open');
            document.body.style.overflow = '';
        });
    });
}

// ==========================================
// SCROLL REVEAL — Motion-Driven (ui-ux-pro-max)
// Staggered reveals with IntersectionObserver
// ==========================================
function initScrollReveal() {
    // Add reveal to cards that don't have [data-reveal] yet
    const autoTargets = [
        '.service-card',
        '.area-card',
        '.tech-bento-card',
        '.proyecto-card',
        '.blog-card',
        '.team-card',
        '.unidad-card',
    ];

    autoTargets.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => {
            if (!el.hasAttribute('data-reveal')) {
                el.setAttribute('data-reveal', '');
            }
        });
    });

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.10, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('[data-reveal], [data-reveal-up]').forEach(el => {
        observer.observe(el);
    });

    // Hero float stats
    document.querySelectorAll('.float-stat').forEach((el, i) => {
        el.style.animationDelay = `${0.5 + i * 0.1}s`;
        el.style.animationFillMode = 'both';
    });
}

// ==========================================
// COUNTER ANIMATIONS — kinetic numbers
// ==========================================
function initCounters() {
    const counters = document.querySelectorAll('[data-target]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    counters.forEach(el => observer.observe(el));
}

function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    if (!target) return;

    const duration = 1600;
    const start = performance.now();

    const ease = t => 1 - Math.pow(1 - t, 3); // easeOutCubic

    const step = now => {
        const t = Math.min((now - start) / duration, 1);
        const val = Math.round(ease(t) * target);
        el.textContent = val + suffix;
        if (t < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
}

// ==========================================
// CAROUSEL — touch-ready with autoplay
// ==========================================
function initCarousels() {
    document.querySelectorAll('.carousel-container').forEach(container => {
        const track    = container.querySelector('.carousel-track');
        const slides   = container.querySelectorAll('.carousel-slide');
        const dots     = container.querySelectorAll('.carousel-dot');
        const prevBtn  = container.querySelector('.carousel-btn-prev');
        const nextBtn  = container.querySelector('.carousel-btn-next');

        if (!track || !slides.length) return;

        let current = 0;
        let timer;

        const goTo = idx => {
            current = (idx + slides.length) % slides.length;
            track.style.transform = `translateX(-${current * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === current));
        };

        const restart = () => { clearInterval(timer); timer = setInterval(() => goTo(current + 1), 5000); };

        prevBtn?.addEventListener('click', () => { goTo(current - 1); restart(); });
        nextBtn?.addEventListener('click', () => { goTo(current + 1); restart(); });
        dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); restart(); }));

        // Swipe touch
        let sx = 0;
        const wrapper = container.querySelector('.carousel-wrapper');
        wrapper?.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
        wrapper?.addEventListener('touchend',   e => {
            const dx = sx - e.changedTouches[0].clientX;
            if (Math.abs(dx) > 48) { goTo(dx > 0 ? current + 1 : current - 1); restart(); }
        }, { passive: true });

        goTo(0);
        restart();
    });
}

// ==========================================
// FAQ ACCORDION
// ==========================================
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item   = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

// ==========================================
// FORM FEEDBACK (contacto)
// ==========================================
function initFormFeedback() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('.form-submit');
        btn.textContent = 'Enviando…';
        btn.disabled = true;

        setTimeout(() => {
            form.style.display = 'none';
            const ok = document.getElementById('formSuccess');
            if (ok) ok.classList.add('show');
        }, 1500);
    });
}

// ==========================================
// PERF LOG
// ==========================================
window.addEventListener('load', () => {
    console.log(`Minthy loaded in ${Math.round(performance.now())}ms`);
});