// Scroll-triggered animations for Awara Realty
(function () {
    'use strict';

    // Prevent script from running multiple times
    if (window.awaraAnimationsScriptLoaded) return;
    window.awaraAnimationsScriptLoaded = true;

    document.addEventListener('DOMContentLoaded', function () {

        // OLD PAGE LOADER - DISABLED (using page-transition.js instead)
        (function () {
            const loader = document.querySelector('.page-loader');
            const loaderProgress = document.querySelector('.loader-progress');
            if (!loader) return;

            // Immediately hide old loader
            loader.style.display = 'none';
            return; // Exit early - don't run old loader logic

            let heroImageLoaded = false;
            let minTimeElapsed = false;
            const minDisplayTime = 800; // Minimum time to show loader (for animation)
            const startTime = Date.now();

            // Update progress bar
            function updateProgress(percent) {
                if (loaderProgress) {
                    loaderProgress.style.width = percent + '%';
                }
            }

            // Hide loader with animation
            function hideLoader() {
                if (heroImageLoaded && minTimeElapsed) {
                    updateProgress(100);
                    setTimeout(() => {
                        loader.classList.add('hidden');
                        setTimeout(() => {
                            loader.style.display = 'none';
                        }, 500); // Match CSS transition time
                    }, 200); // Small delay to show 100% progress
                }
            }

            // Set minimum display time
            setTimeout(() => {
                minTimeElapsed = true;
                updateProgress(50);
                hideLoader();
            }, minDisplayTime);

            // Check for hero image
            const heroImage = document.querySelector('.hero-bg, .hero img, .hero-image');

            if (heroImage) {
                // If image is already cached/loaded
                if (heroImage.complete && heroImage.naturalHeight !== 0) {
                    heroImageLoaded = true;
                    updateProgress(80);
                    hideLoader();
                } else {
                    // Wait for image to load
                    heroImage.addEventListener('load', function () {
                        heroImageLoaded = true;
                        updateProgress(80);
                        hideLoader();
                    });

                    // Fallback: if image fails to load, still hide loader
                    heroImage.addEventListener('error', function () {
                        console.warn('Hero image failed to load, hiding loader anyway');
                        heroImageLoaded = true;
                        updateProgress(80);
                        hideLoader();
                    });
                }
            } else {
                // No hero image found, just wait for min time
                heroImageLoaded = true;
                hideLoader();
            }

            // Absolute fallback: hide loader after max 3 seconds no matter what
            setTimeout(() => {
                if (!loader.classList.contains('hidden')) {
                    console.warn('Loader timeout - forcing hide');
                    heroImageLoaded = true;
                    minTimeElapsed = true;
                    hideLoader();
                }
            }, 3000);

            // Initial progress
            updateProgress(20);
        })();

        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    // Optional: unobserve after animation
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all sections (skip animations on properties listing page so content is immediately visible)
        const sections = document.querySelectorAll('section:not(.hero):not(.testimonial)');
        const isPropertiesListingPage = window.location.pathname.includes('/awara-realty/featured-properties');
        const propertiesHero = document.querySelector('.properties-hero-new');
        const propertiesSection = document.querySelector('.properties-section');

        sections.forEach(section => {
            if (isPropertiesListingPage) {
                section.classList.add('fade-in-section', 'animate-in');
                section.style.opacity = '1';
                section.style.transform = 'none';
            } else {
                section.classList.add('fade-in-section');
                observer.observe(section);
            }
        });

        // Force remove animations from home page exclusive properties section
        const exclusivePropertyCards = document.querySelectorAll('.listings .listing-card');
        exclusivePropertyCards.forEach(card => {
            card.classList.remove('fade-in-card');
            card.style.opacity = '1';
            card.style.transform = 'none';
        });

        // Observe property cards with stagger effect (EXCLUDE home page exclusive properties)
        const propertyCards = document.querySelectorAll('.listing-card:not(.listings .listing-card), .property-card');
        propertyCards.forEach((card, index) => {
            if (isPropertiesListingPage) {
                card.classList.add('fade-in-card', 'animate-in');
                card.style.opacity = '1';
                card.style.transform = 'none';
            } else {
                card.style.animationDelay = `${index * 0.1}s`;
                card.classList.add('fade-in-card');
                observer.observe(card);
            }
        });

        // Add "View Listings" button to hero for immediate jump
        if (isPropertiesListingPage && propertiesHero && propertiesSection) {
            const heroContent = propertiesHero.querySelector('.properties-hero-content');
            if (heroContent && !heroContent.querySelector('.hero-jump-btn')) {
                const btn = document.createElement('button');
                btn.className = 'hero-jump-btn';
                btn.textContent = 'View Listings';
                btn.addEventListener('click', () => {
                    const targetY = propertiesSection.getBoundingClientRect().top + window.scrollY - 40;
                    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
                        window.lenis.scrollTo(targetY, { immediate: true });
                    } else {
                        window.scrollTo({ top: targetY, left: 0, behavior: 'auto' });
                    }
                });
                heroContent.appendChild(btn);
            }
        }

        // Observe blog cards with stagger effect
        const blogCards = document.querySelectorAll('.blog-card');
        blogCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
            card.classList.add('fade-in-card');
            observer.observe(card);
        });

        // DISABLED: Counter animation for stats - causes formatting issues with comma-separated numbers
        // Stats now display statically without animation for better reliability
        // OLD CODE COMPLETELY DISABLED - NEW SECTION USES .awara-stat-value CLASS

        // Parallax effect for hero background
        const heroSection = document.querySelector('.hero');
        const heroBg = document.querySelector('.hero-bg');

        if (heroSection && heroBg) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.5;
                heroBg.style.transform = `translateY(${rate}px)`;
            });
        }

        // Smooth reveal for navigation on scroll
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;

        if (navbar) {
            window.addEventListener('scroll', () => {
                const currentScroll = window.pageYOffset;

                if (currentScroll > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                lastScroll = currentScroll;
            });
        }

        // Get all buttons on the page
        const allButtons = document.querySelectorAll('.btn, .btn-primary, .btn-secondary, .btn-view-all, .btn-view-more, .cta-button, .newsletter-btn, .btn-submit, button[type="submit"], a[class*="btn"]');

        // Separate buttons into visible (hero/above fold) and scroll-triggered
        const heroButtons = [];
        const scrollButtons = [];

        allButtons.forEach(button => {
            const rect = button.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;

            if (isInViewport) {
                heroButtons.push(button);
            } else {
                scrollButtons.push(button);
            }
        });

        // Animate hero/visible buttons immediately with stagger
        heroButtons.forEach((button, index) => {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px) scale(0.95)';

            setTimeout(() => {
                button.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                button.style.opacity = '1';
                button.style.transform = 'translateY(0) scale(1)';
            }, 200 + (index * 80)); // Stagger by 80ms per button
        });

        // Set initial state for scroll-triggered buttons
        scrollButtons.forEach(button => {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px) scale(0.95)';
            button.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });

        // Observe buttons that appear on scroll
        const buttonObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Small delay for smooth appearance
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0) scale(1)';
                    }, 100);
                    buttonObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2, rootMargin: '0px 0px -100px 0px' });

        // Observe all scroll-triggered buttons
        scrollButtons.forEach(button => {
            buttonObserver.observe(button);
        });

        // Add smooth hover effects to all buttons (after entrance animation completes)
        setTimeout(() => {
            const buttons = document.querySelectorAll('.btn, .btn-primary, .btn-secondary, .btn-view-all, .btn-view-more, .cta-button, .newsletter-btn, .btn-submit, a[class*="btn"]');
            buttons.forEach(button => {
                // Reset transition to only affect hover states
                button.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

                button.addEventListener('mouseenter', function () {
                    this.style.transform = 'translateY(-2px) scale(1.02)';
                });
                button.addEventListener('mouseleave', function () {
                    this.style.transform = 'translateY(0) scale(1)';
                });
            });

            // Enhanced magnetic effect for CTA and hero buttons
            const ctaButtons = document.querySelectorAll('.cta .btn, .hero .btn, .cta-button, .hero .cta-button');
            ctaButtons.forEach(button => {
                button.addEventListener('mousemove', function (e) {
                    const rect = this.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    this.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.05)`;
                });

                button.addEventListener('mouseleave', function () {
                    this.style.transform = 'translateY(0) scale(1)';
                });
            });
        }, 1500); // Wait for entrance animations to complete

        // Image lazy loading with fade-in
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));

        // Lock stat numbers to their intended values once
        const statNumbers = document.querySelectorAll('.stats .stat-number');
        const desiredStats = ["500+", "10+", "$300M+"];
        statNumbers.forEach((stat, idx) => {
            stat.textContent = desiredStats[idx] || stat.textContent;
        });

        // Smooth testimonial reveal
        const testimonial = document.querySelector('.testimonial, .testimonial-modern');
        if (testimonial && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            gsap.from(testimonial, {
                scrollTrigger: {
                    trigger: testimonial,
                    start: 'top 80%',
                    once: true
                },
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
    });

})(); // End of IIFE
