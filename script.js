/* =============================================
   CHENG Portfolio — Terminal Elegance Scripts
   ============================================= */

(function () {
    'use strict';

    // --- Reduced motion check ---
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Scroll reveal ---
    if (!prefersReducedMotion) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
        );

        document.querySelectorAll('.reveal').forEach((el) => {
            revealObserver.observe(el);
        });
    } else {
        // Show all immediately if reduced motion preferred
        document.querySelectorAll('.reveal').forEach((el) => {
            el.classList.add('visible');
        });
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });

                // Close mobile menu if open
                const menu = document.querySelector('.nav__menu');
                const toggle = document.querySelector('.nav__toggle');
                if (menu && menu.classList.contains('open')) {
                    menu.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    // --- Mobile menu toggle ---
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('.nav__menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav__inner') && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Close menu on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.focus();
            }
        });
    }

    // --- Active nav link on scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

    function updateActiveNav() {
        const scrollY = window.scrollY + 120;

        let currentSection = '';
        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // --- Typing effect ---
    if (!prefersReducedMotion) {
        const typingTarget = document.getElementById('typing-target');
        if (typingTarget) {
            const text = typingTarget.textContent;
            typingTarget.textContent = '';
            typingTarget.style.borderRight = '2px solid var(--accent-green)';
            let i = 0;

            function typeChar() {
                if (i < text.length) {
                    typingTarget.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeChar, 45);
                } else {
                    // Remove cursor after typing completes
                    setTimeout(() => {
                        typingTarget.style.borderRight = 'none';
                    }, 1500);
                }
            }

            // Start after page settles
            setTimeout(typeChar, 600);
        }
    }

    // --- Console easter egg ---
    console.log(
        '%cHello, fellow developer!',
        'font-size: 16px; color: #22c55e; font-weight: bold; font-family: monospace;'
    );
    console.log(
        '%cCheck out my work at github.com/qazasd2518995',
        'font-size: 12px; color: #60a5fa; font-family: monospace;'
    );
})();
