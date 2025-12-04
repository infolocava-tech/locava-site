/**
 * APEX Elite Fitness - Modern JavaScript
 * Professional interactions and animations
 */

// ============================================
// INITIALIZATION
// ============================================
function initAll() {
    initAOS();
    initNavigation();
    initCounters();
    initSmoothScroll();
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initAll);

// Re-initialize on page show (for back/forward navigation)
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        // Page was loaded from cache
        initAll();
    }
});

// Re-initialize after a short delay (for Next.js navigation)
if (typeof window !== 'undefined') {
    setTimeout(() => {
        initAll();
    }, 100);

    // Expose global re-init function
    window.reinitApexGym = initAll;
}

// ============================================
// AOS ANIMATION
// ============================================
function initAOS() {
    AOS.init({
        duration: 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        disable: 'mobile' // Disable on mobile for better performance
    });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar || !navToggle || !navMenu) {
        console.warn('APEX: Navigation elements not found');
        return;
    }

    // Remove any existing event listeners by cloning
    const newNavToggle = navToggle.cloneNode(true);
    navToggle.parentNode.replaceChild(newNavToggle, navToggle);

    // Scroll effect
    const handleScroll = () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Mobile menu toggle
    newNavToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const isActive = navMenu.classList.contains('active');

        if (isActive) {
            newNavToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            newNavToggle.classList.add('active');
            navMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        console.log('APEX: Menu toggled', !isActive);
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (newNavToggle.classList.contains('active')) {
                newNavToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Keep active state on current page (don't change on scroll)
    // The active class is already set in HTML based on current page

    console.log('APEX: Navigation initialized');
}

// ============================================
// COUNTER ANIMATION
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for counter animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// VIDEO BACKGROUND OPTIMIZATION
// ============================================
(function() {
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        // Pause video on mobile to save bandwidth
        if (window.innerWidth < 768) {
            heroVideo.pause();
            heroVideo.style.display = 'none';
        }

        // Pause video when not in viewport
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    heroVideo.play();
                } else {
                    heroVideo.pause();
                }
            });
        });

        videoObserver.observe(heroVideo);
    }
})();

// ============================================
// NEWSLETTER FORM
// ============================================
(function() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;

            // Show success message (in production, send to backend)
            alert(`Thank you for subscribing! We'll send updates to ${email}`);
            this.reset();
        });
    }
})();

// ============================================
// CONTACT FORM
// ============================================
(function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                firstName: this.querySelector('#firstName').value,
                lastName: this.querySelector('#lastName').value,
                email: this.querySelector('#email').value,
                phone: this.querySelector('#phone').value,
                subject: this.querySelector('#subject').value,
                message: this.querySelector('#message').value
            };

            // Show success message (in production, send to backend)
            alert(`Thank you ${formData.firstName}! We've received your message and will get back to you within 24 hours.`);
            this.reset();
        });
    }
})();

