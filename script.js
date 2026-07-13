/* ============================================================
   GHOSTED — Landing Page Scripts (US / EN)
   ============================================================ */

/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 70);
    }, { passive: true });
}

/* ---- Scroll-triggered fade-in ---- */
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => fadeObserver.observe(el));

/* ---- Counter animation for stats ---- */
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function runCounter(el, target) {
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        el.textContent = Math.round(easeOutCubic(progress) * target);
        if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}
const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            runCounter(entry.target, parseInt(entry.target.dataset.target, 10));
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
statNums.forEach(el => statsObserver.observe(el));

/* ---- FAQ accordion ---- */
document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => {
            i.classList.remove('open');
            i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
        }
    });
});

/* ---- Book floating animation (desktop only) ---- */
const bookWrap = document.querySelector('.book-wrap:not(.upsell-book)');
if (bookWrap && window.innerWidth > 960) {
    let angle = 0;
    const floatBook = () => {
        angle += 0.015;
        const y = Math.sin(angle) * 6;
        const rx = Math.sin(angle * .7) * 1.5;
        bookWrap.style.transform = `perspective(900px) rotateY(-12deg) rotateX(${4 + rx}deg) translateY(${y}px)`;
        requestAnimationFrame(floatBook);
    };
    floatBook();
}

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (id.length > 1) {
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

/* ---- Sticky Mobile CTA ---- */
(function setupStickyCta() {
    const sticky = document.getElementById('stickyCta');
    const hero = document.getElementById('hero');
    const finalCta = document.getElementById('cta-final');
    if (!sticky || !hero || !finalCta) return;

    let visible = false;
    const update = () => {
        const heroBottom = hero.offsetTop + hero.offsetHeight - 100;
        const finalTop = finalCta.getBoundingClientRect().top;
        const scrolledPastHero = window.scrollY > heroBottom;
        const finalVisible = finalTop < window.innerHeight * 0.7;
        const shouldShow = scrolledPastHero && !finalVisible;

        if (shouldShow !== visible) {
            sticky.classList.toggle('visible', shouldShow);
            sticky.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
            visible = shouldShow;
        }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

/* ============================================================
   ANALYTICS HELPERS — reads dataset with defaults (USD)
   ============================================================ */
function getProductData(el) {
    return {
        name:  (el && el.dataset.product)    || 'GHOSTED',
        id:    (el && el.dataset.productId)  || 'ghosted',
        value: parseFloat((el && el.dataset.value) || '37')
    };
}

/* ViewContent — fires when the CTA enters the viewport */
(function setupViewContent() {
    const ctaSection = document.getElementById('cta') || document.getElementById('cta-final');
    if (!ctaSection) return;

    const product = getProductData(ctaSection);

    const fireViewContent = () => {
        if (typeof fbq !== 'undefined') {
            fbq('track', 'ViewContent', {
                content_name: product.name,
                content_category: 'Sales Scripts',
                content_ids: [product.id],
                content_type: 'product',
                value: product.value,
                currency: 'USD'
            });
        }
        if (typeof gtag !== 'undefined') {
            gtag('event', 'view_item', {
                currency: 'USD',
                value: product.value,
                items: [{
                    item_id: product.id,
                    item_name: product.name,
                    price: product.value,
                    quantity: 1
                }]
            });
        }
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                fireViewContent();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    observer.observe(ctaSection);
})();

/* CTA Clicks — InitiateCheckout + begin_checkout */
document.querySelectorAll('a[data-cta]').forEach(btn => {
    btn.addEventListener('click', () => {
        const ctaLocation = btn.dataset.cta;
        const product = getProductData(btn);

        if (typeof fbq !== 'undefined') {
            fbq('track', 'InitiateCheckout', {
                content_name: product.name,
                content_ids: [product.id],
                value: product.value,
                currency: 'USD',
                source: ctaLocation
            });
        }
        if (typeof gtag !== 'undefined') {
            gtag('event', 'begin_checkout', {
                currency: 'USD',
                value: product.value,
                cta_source: ctaLocation,
                items: [{
                    item_id: product.id,
                    item_name: product.name,
                    price: product.value,
                    quantity: 1
                }]
            });
        }
    });
});
