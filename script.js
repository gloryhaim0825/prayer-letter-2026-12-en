// ==========================================================================
// December 2026 Prayer Letter (English Edition) JavaScript
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initScrollProgress();
    initScrollAnimations();
    initMobileNav();
    initLightbox();
    initPrayerButtons();
    initBackToTop();
});

/* -------------------------------------------------------------------------- */
/* Theme Toggle                                                               */
/* -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return;

    const body = document.body;
    const icon = themeToggleBtn.querySelector('i');

    const savedTheme = localStorage.getItem('theme_2026_12_en');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        icon.className = 'fa-solid fa-sun';
    }

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        localStorage.setItem('theme_2026_12_en', isDark ? 'dark' : 'light');
        showToast(isDark ? 'Switched to Dark Mode.' : 'Switched to Light Mode.');
    });
}

/* -------------------------------------------------------------------------- */
/* Scroll Progress Bar                                                        */
/* -------------------------------------------------------------------------- */
function initScrollProgress() {
    const progressBar = document.getElementById('progress-bar');
    if (!progressBar) return;

    const updateProgress = () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        progressBar.style.width = `${scrolled}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

/* -------------------------------------------------------------------------- */
/* Scroll Reveal Animations (IntersectionObserver)                            */
/* -------------------------------------------------------------------------- */
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('animated'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach(el => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* Mobile Navigation                                                          */
/* -------------------------------------------------------------------------- */
function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }
}

/* -------------------------------------------------------------------------- */
/* Enhanced Lightbox Image Modal (Prev / Next / Keyboard / Touch Swipe)       */
/* -------------------------------------------------------------------------- */
function initLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('lightbox-caption');
    const counterText = document.getElementById('lightbox-counter');
    const closeBtn = document.getElementById('close-lightbox');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!modal || !modalImg) return;

    const images = Array.from(document.querySelectorAll('.clickable-img'));
    let currentIndex = 0;
    let touchStartX = 0;

    const showImage = (index) => {
        if (images.length === 0) return;
        currentIndex = (index + images.length) % images.length;
        const img = images[currentIndex];
        modalImg.src = img.src;
        modalImg.alt = img.alt || 'Expanded photo';
        captionText.textContent = img.getAttribute('data-caption') || img.alt || '';
        counterText.textContent = `${currentIndex + 1} / ${images.length}`;
    };

    const openLightbox = (index) => {
        showImage(index);
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    };

    images.forEach((img, idx) => {
        img.addEventListener('click', () => openLightbox(idx));
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showImage(currentIndex - 1);
    });
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showImage(currentIndex + 1);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
    });

    modal.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    modal.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
            if (diff > 0) showImage(currentIndex - 1);
            else showImage(currentIndex + 1);
        }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    });
}

/* -------------------------------------------------------------------------- */
/* Interactive Prayer Buttons & Counter                                       */
/* -------------------------------------------------------------------------- */
function initPrayerButtons() {
    const prayerBtns = document.querySelectorAll('.pray-action-btn');
    const totalCounterEl = document.getElementById('total-prayers-count');
    if (!prayerBtns.length || !totalCounterEl) return;

    const STORAGE_COUNTS_KEY = 'prayer_counts_2026_12_en';
    const STORAGE_TOTAL_KEY = 'total_prayers_2026_12_en';

    let storedCounts = JSON.parse(localStorage.getItem(STORAGE_COUNTS_KEY) || '{}');
    let totalPrayers = parseInt(localStorage.getItem(STORAGE_TOTAL_KEY) || '0', 10);

    prayerBtns.forEach(btn => {
        const id = btn.getAttribute('data-id');
        const countSpan = btn.querySelector('.pray-count');
        const count = storedCounts[id] || 0;
        countSpan.textContent = count;

        if (count > 0) {
            btn.classList.add('active');
            btn.querySelector('i').className = 'fa-solid fa-heart';
        }

        btn.addEventListener('click', (e) => {
            storedCounts[id] = (storedCounts[id] || 0) + 1;
            totalPrayers += 1;

            countSpan.textContent = storedCounts[id];
            btn.classList.add('active');
            btn.querySelector('i').className = 'fa-solid fa-heart';

            localStorage.setItem(STORAGE_COUNTS_KEY, JSON.stringify(storedCounts));
            localStorage.setItem(STORAGE_TOTAL_KEY, totalPrayers.toString());

            totalCounterEl.textContent = totalPrayers;

            createHeartParticle(e);
            showToast('Thank you for praying with us! 🙏');
        });
    });

    totalCounterEl.textContent = totalPrayers;
}

function createHeartParticle(e) {
    const heart = document.createElement('div');
    heart.textContent = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = `${e.clientX - 10}px`;
    heart.style.top = `${e.clientY - 10}px`;
    heart.style.fontSize = '1.45rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '3000';
    heart.style.transition = 'all 0.95s ease-out';

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
        heart.style.transform = 'translateY(-64px) scale(1.35)';
        heart.style.opacity = '0';
    });

    setTimeout(() => heart.remove(), 1000);
}

/* -------------------------------------------------------------------------- */
/* Share Website                                                              */
/* -------------------------------------------------------------------------- */
function shareWebsite() {
    const shareData = {
        title: 'December 2026 Prayer Letter | Dae-young Noh & Young-hwa Shin Missionary Family',
        text: 'Baguio, Give Us This Hill Country! — December 2026 ministry updates and prayer requests from Baguio, Philippines.',
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(shareData).catch(() => {});
    } else {
        copyToClipboard(window.location.href, 'Prayer letter link');
    }
}

function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`${label} copied to clipboard!`);
        }).catch(() => fallbackCopy(text, label));
    } else {
        fallbackCopy(text, label);
    }
}

function fallbackCopy(text, label) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(`${label} copied to clipboard!`);
}

/* -------------------------------------------------------------------------- */
/* Back to Top Button                                                         */
/* -------------------------------------------------------------------------- */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* -------------------------------------------------------------------------- */
/* Toast Notification Utility                                                 */
/* -------------------------------------------------------------------------- */
let toastTimer;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
