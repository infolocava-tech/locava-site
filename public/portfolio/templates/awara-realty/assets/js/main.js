// Wrap in IIFE to avoid global variable conflicts when navigating between pages
(function () {
    'use strict';

    // Prevent script from running multiple times
    if (window.awaraMainScriptLoaded) return;
    window.awaraMainScriptLoaded = true;

    // Detect GSAP availability (blog detail pages don't include the GSAP CDN)
    const hasGSAP = typeof gsap !== 'undefined';
    const hasScrollTrigger = typeof ScrollTrigger !== 'undefined';

    // Preload critical hero/primary imagery for faster above-the-fold paint
    const preloadCriticalImages = () => {
        const selectors = [
            '.hero-bg',
            '.hero-bg-image',
            '.blog-article-hero-image',
            '.property-gallery .gallery-main-image',
            '.contact-image'
        ];
        const urls = new Set();

        selectors.forEach((selector) => {
            document.querySelectorAll(selector).forEach((img) => {
                const src = img.getAttribute('src') || img.dataset?.src;
                if (src) urls.add(src);
            });
        });

        urls.forEach((url) => {
            const img = new Image();
            img.decoding = 'async';
            img.src = url;
        });
    };

    if (hasGSAP && hasScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    const getScrollPosition = () => window.pageYOffset || document.documentElement.scrollTop || 0;

    const subscribeToScroll = (callback) => {
        let lastValue = -1;
        const emit = (value) => {
            const normalized = Math.round(value * 100) / 100;
            if (normalized === lastValue) return;
            lastValue = normalized;
            callback(value);
        };

        window.addEventListener('scroll', () => emit(getScrollPosition()), { passive: true });

        const attachLenisListener = (lenisInstance) => {
            if (!lenisInstance || typeof lenisInstance.on !== 'function') return false;
            lenisInstance.on('scroll', ({ scroll }) => emit(scroll));
            return true;
        };

        if (!attachLenisListener(window.lenis)) {
            window.addEventListener('lenisReady', (event) => {
                attachLenisListener(event.detail);
            }, { once: true });
        }

        // Ensure we start at the top on page load to avoid “bounce” flashes between sections
        const forceTopOnLoad = () => {
            if (window.lenis && typeof window.lenis.scrollTo === 'function') {
                try {
                    window.lenis.scrollTo(0, { immediate: true, force: true });
                    return;
                } catch (e) {
                    // fallback below
                }
            }
            window.scrollTo(0, 0);
        };
        forceTopOnLoad();
        window.addEventListener('pageshow', forceTopOnLoad);
        window.addEventListener('load', preloadCriticalImages, { once: true });
        document.addEventListener('DOMContentLoaded', preloadCriticalImages, { once: true });
    };

    // Mobile Menu Toggle
    const body = document.body;
    const modernMenuToggle = document.querySelector('.menu-toggle');
    const legacyMenuToggle = document.querySelector('.hamburger');
    const navToggle = modernMenuToggle || legacyMenuToggle;
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMobileMenu = (forceOpen = null) => {
        if (!mobileMenuOverlay) return;
        const shouldOpen = forceOpen !== null ? forceOpen : !mobileMenuOverlay.classList.contains('active');

        mobileMenuOverlay.classList.toggle('active', shouldOpen);
        body.classList.toggle('menu-open', shouldOpen);
        body.style.overflow = shouldOpen ? 'hidden' : '';

        if (navToggle) {
            navToggle.classList.toggle('active', shouldOpen);
            navToggle.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
        }

        if (window.lenis) {
            if (shouldOpen) {
                window.lenis.stop();
            } else {
                window.lenis.start();
            }
        }
    };

    const closeMobileMenu = () => toggleMobileMenu(false);

    if (navToggle && mobileMenuOverlay) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileMenu();
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === mobileMenuOverlay) {
                closeMobileMenu();
            }
        });

        document.addEventListener('click', (e) => {
            const isMenuOpen = mobileMenuOverlay.classList.contains('active');
            const clickedInsideMenu = mobileMenuOverlay.contains(e.target);
            const clickedMenuToggle = navToggle.contains(e.target);

            if (isMenuOpen && !clickedInsideMenu && !clickedMenuToggle) {
                closeMobileMenu();
            }
        });
    }

    // Ultra-Smooth Navbar Scroll Behavior
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    let scrollDirection = 'up';
    let ticking = false;

    if (navbar) {
        const SCROLL_THRESHOLD = 10; // Minimum scroll distance to trigger change
        const HIDE_THRESHOLD = 150; // Scroll position to start hiding navbar
        const SHOW_THRESHOLD = 50; // Scroll position to show scrolled state

        const handleNavbarScroll = (scrollTop) => {
            // Prevent jittery behavior with threshold
            const scrollDelta = Math.abs(scrollTop - lastScrollTop);

            if (scrollDelta < SCROLL_THRESHOLD && scrollTop > SHOW_THRESHOLD) {
                return; // Ignore small scroll movements
            }

            // Determine scroll direction
            if (scrollTop > lastScrollTop) {
                scrollDirection = 'down';
            } else if (scrollTop < lastScrollTop) {
                scrollDirection = 'up';
            }

            // Hide navbar when scrolling down past threshold
            if (scrollDirection === 'down' && scrollTop > HIDE_THRESHOLD) {
                navbar.style.transform = 'translateY(-100%)';
            }
            // Show navbar when scrolling up
            else if (scrollDirection === 'up') {
                navbar.style.transform = 'translateY(0)';
            }

            // Add/remove scrolled class with smooth transition
            if (scrollTop > SHOW_THRESHOLD) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        };

        // Optimized scroll handler with requestAnimationFrame
        const onScroll = (scrollTop) => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleNavbarScroll(scrollTop);
                    ticking = false;
                });
                ticking = true;
            }
        };

        handleNavbarScroll(getScrollPosition());
        subscribeToScroll(onScroll);
    }

    // FAQ Accordion - Smooth & No Page Jump
    document.querySelectorAll('.faq-question-wrapper').forEach(wrapper => {
        wrapper.addEventListener('click', (e) => {
            e.preventDefault();
            const faqItem = wrapper.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Store current scroll position
            const scrollY = window.scrollY;
            const faqItemTop = faqItem.getBoundingClientRect().top + scrollY;

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                faqItem.classList.add('active');

                // Prevent page jump by maintaining scroll position
                requestAnimationFrame(() => {
                    const newFaqItemTop = faqItem.getBoundingClientRect().top + window.scrollY;
                    const diff = newFaqItemTop - faqItemTop;

                    if (Math.abs(diff) > 5) {
                        window.scrollTo({
                            top: scrollY,
                            behavior: 'instant'
                        });
                    }
                });
            }
        });
    });

    // Open first FAQ item by default
    if (document.querySelector('.faq-item')) {
        document.querySelector('.faq-item').classList.add('active');
    }

    if (hasGSAP) {
        // Hero Animation
        gsap.from(".hero-tag", {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.3,
            ease: "power3.out"
        });

        gsap.from(".hero-title", {
            opacity: 0,
            y: 50,
            duration: 1.2,
            delay: 0.5,
            ease: "power3.out"
        });

        gsap.from(".hero-subtitle", {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.8,
            ease: "power3.out"
        });

        gsap.from(".hero-buttons", {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 1.1,
            ease: "power3.out"
        });
    }

    if (hasGSAP && hasScrollTrigger) {
        const sections = [".solutions", ".about", ".stats", ".listings", ".testimonial", ".blogs", ".faq", ".cta"];

        sections.forEach(section => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    toggleActions: "play none none none",
                    once: true
                },
                opacity: 0,
                y: 80,
                duration: 1.2,
                ease: "power3.out"
            });
        });

        const animateCards = (selector) => {
            gsap.utils.toArray(selector).forEach((card, index) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        toggleActions: "play none none none",
                        once: true
                    },
                    opacity: 0,
                    y: 40,
                    duration: 0.7,
                    delay: 0,
                    ease: "power2.out"
                });
            });
        };

        animateCards(".solution-card");
        animateCards(".listing-card");
        animateCards(".blog-card");

        gsap.utils.toArray(".stat-item").forEach((stat, index) => {
            gsap.from(stat, {
                scrollTrigger: {
                    trigger: stat,
                    start: "top 85%",
                },
                opacity: 0,
                scale: 0.8,
                duration: 0.8,
                delay: index * 0.2,
                ease: "back.out(1.7)"
            });
        });
    }

    // Testimonial Carousel
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialImages = document.querySelectorAll('.testimonial-img');
    const testimonialNames = document.querySelectorAll('.testimonial-author-name');
    const testimonialRoles = document.querySelectorAll('.testimonial-author-role');
    let currentSlide = 0;
    let isAnimating = false;

    const showSlide = (index, direction = 'next') => {
        if (isAnimating) return;
        isAnimating = true;

        const currentSlideElement = testimonialSlides[currentSlide];
        const nextSlideElement = testimonialSlides[index];

        // Add slide-out class to current slide
        if (direction === 'next') {
            currentSlideElement.classList.add('slide-out-left');
        } else {
            currentSlideElement.classList.add('slide-out-right');
        }

        // Remove active class from current slide
        setTimeout(() => {
            currentSlideElement.classList.remove('active', 'slide-out-left', 'slide-out-right');

            // Add active class to next slide
            nextSlideElement.classList.add('active');

            // Update author info
            testimonialImages.forEach((img, i) => {
                img.classList.toggle('active', i === index);
            });
            testimonialNames.forEach((name, i) => {
                name.classList.toggle('active', i === index);
            });
            testimonialRoles.forEach((role, i) => {
                role.classList.toggle('active', i === index);
            });

            currentSlide = index;

            setTimeout(() => {
                isAnimating = false;
            }, 100);
        }, 300);
    };

    const nextSlide = () => {
        const nextIndex = (currentSlide + 1) % testimonialSlides.length;
        showSlide(nextIndex, 'next');
    };

    const prevSlide = () => {
        const prevIndex = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showSlide(prevIndex, 'prev');
    };

    // Add event listeners to navigation buttons
    document.querySelectorAll('.testimonial-next').forEach(btn => {
        btn.addEventListener('click', nextSlide);
    });

    document.querySelectorAll('.testimonial-prev').forEach(btn => {
        btn.addEventListener('click', prevSlide);
    });



    // Ensure stats retain intended values (guard against any mutation)
    (() => {
        const stats = document.querySelectorAll('.stats .stat-number');
        const desired = ["500+", "10+", "$300M+"];
        stats.forEach((stat, idx) => {
            if (!stat) return;
            const target = desired[idx] || stat.textContent;
            stat.textContent = target;
            const observer = new MutationObserver(() => {
                if (stat.textContent.trim() !== target) {
                    stat.textContent = target;
                }
            });
            observer.observe(stat, { childList: true, characterData: true, subtree: true });
        });
    })();

})(); // End of IIFE
