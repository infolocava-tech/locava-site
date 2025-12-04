// ===== APEX ELITE FITNESS - FLAWLESS JAVASCRIPT =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    if (!prefersReducedMotion && window.AOS) {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100,
            delay: 100
        });
    }
});

// ===== NAVIGATION =====
class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.closeMenuHandler = null;
        
        this.init();
    }
    
    init() {
        if (this.navbar) {
            this.handleScroll();
            window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
        }
        this.handleMobileMenu();
        this.handleSmoothScroll();
        
        window.addEventListener('resize', () => this.handleResize());
    }
    
    handleScroll() {
        const scrolled = window.scrollY > 50;
        this.navbar.classList.toggle('scrolled', scrolled);
    }
    
    handleMobileMenu() {
        if (!this.navToggle || !this.navMenu) return;

        const closeMenu = () => {
            this.navMenu.classList.remove('active');
            this.navToggle.classList.remove('active');
            this.navToggle.setAttribute('aria-expanded', 'false');
            this.navToggle.setAttribute('aria-label', 'Open navigation');
            document.body.classList.remove('nav-open');
        };

        this.closeMenuHandler = closeMenu;

        this.navToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            const expanded = this.navToggle.getAttribute('aria-expanded') === 'true';
            this.navMenu.classList.toggle('active', !expanded);
            this.navToggle.classList.toggle('active', !expanded);
            this.navToggle.setAttribute('aria-expanded', String(!expanded));
            this.navToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
            document.body.classList.toggle('nav-open', !expanded);
        });
        
        // Close menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navMenu.contains(e.target) && !this.navToggle.contains(e.target) && this.navMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.navMenu.classList.contains('active')) {
                closeMenu();
            }
        });
    }
    
    handleSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: prefersReducedMotion ? 'auto' : 'smooth'
                    });
                }
            });
        });
    }
    
    handleResize() {
        if (window.innerWidth > 968 && this.closeMenuHandler) {
            this.closeMenuHandler();
        }
    }
}

// ===== COUNTER ANIMATION =====
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number[data-count]');
        this.init();
    }
    
    init() {
        if (!this.counters.length) return;
        if (prefersReducedMotion) {
            this.counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'), 10);
                if (Number.isFinite(target)) {
                    counter.textContent = target.toLocaleString();
                }
            });
            return;
        }
        this.observeCounters();
    }
    
    observeCounters() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });
        
        this.counters.forEach(counter => observer.observe(counter));
    }
    
    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        element.classList.add('animate');
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
}

// ===== FORM HANDLING =====
class FormHandler {
    constructor() {
        this.form = document.querySelector('.contact .form');
        this.inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
        this.submitBtn = document.querySelector('.submit-btn');
        
        this.init();
    }
    
    init() {
        this.handleFormValidation();
        this.handleFormSubmission();
        this.handleInputAnimations();
    }
    
    handleFormValidation() {
        this.inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearErrors(input));
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type || field.tagName.toLowerCase();
        let isValid = true;
        let errorMessage = '';
        
        // Remove existing error styling
        field.classList.remove('error');
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        
        // Email validation
        if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        
        // Phone validation
        if (fieldType === 'tel' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }
        
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }
        
        return isValid;
    }
    
    showFieldError(field, message) {
        field.classList.add('error');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #ff4444;
            font-size: 0.8rem;
            margin-top: 5px;
            animation: fadeIn 0.3s ease;
        `;
        
        field.parentNode.appendChild(errorElement);
    }
    
    clearErrors(field) {
        field.classList.remove('error');
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    handleFormSubmission() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                let isFormValid = true;
                this.inputs.forEach(input => {
                    if (!this.validateField(input)) {
                        isFormValid = false;
                    }
                });
                
                if (isFormValid) {
                    this.submitForm();
                } else {
                    this.showFormError('Please correct the errors above');
                }
            });
        }
    }
    
    async submitForm() {
        // Show loading state
        this.submitBtn.innerHTML = `
            <div class="loading-spinner"></div>
            <span>Sending...</span>
        `;
        this.submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Success
            this.showSuccessMessage();
            this.form.reset();
            
        } catch (error) {
            this.showFormError('Something went wrong. Please try again.');
        } finally {
            // Reset button
            this.submitBtn.innerHTML = `
                <span>Send Message</span>
                <i class="fas fa-arrow-right"></i>
            `;
            this.submitBtn.disabled = false;
        }
    }
    
    showSuccessMessage() {
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>Thank you! Your message has been sent successfully.</span>
        `;
        successMessage.style.cssText = `
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.3);
            color: #22c55e;
            padding: 16px 20px;
            border-radius: 12px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            animation: slideIn 0.5s ease;
        `;
        
        this.form.insertBefore(successMessage, this.form.firstChild);
        
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
    
    showFormError(message) {
        const errorMessage = document.createElement('div');
        errorMessage.className = 'form-error-message';
        errorMessage.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            <span>${message}</span>
        `;
        errorMessage.style.cssText = `
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            color: #ef4444;
            padding: 16px 20px;
            border-radius: 12px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            animation: slideIn 0.5s ease;
        `;
        
        this.form.insertBefore(errorMessage, this.form.firstChild);
        
        setTimeout(() => {
            errorMessage.remove();
        }, 5000);
    }
    
    handleInputAnimations() {
        this.inputs.forEach(input => {
            // Handle floating labels
            input.addEventListener('focus', () => {
                input.parentNode.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentNode.classList.remove('focused');
                }
            });
            
            // Check if input has value on load
            if (input.value) {
                input.parentNode.classList.add('focused');
            }
        });
    }
}

// ===== SCROLL ANIMATIONS =====
class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        this.handleScrollIndicator();
        this.handleParallaxEffect();
    }
    
    handleScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                const aboutSection = document.querySelector('#about');
                if (aboutSection) {
                    aboutSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
            
            // Hide scroll indicator after scrolling
            window.addEventListener('scroll', () => {
                const scrolled = window.scrollY > 100;
                scrollIndicator.style.opacity = scrolled ? '0' : '1';
            });
        }
    }
    
    handleParallaxEffect() {
        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo) {
            window.addEventListener('scroll', () => {
                const scrolled = window.scrollY;
                const rate = scrolled * -0.5;
                heroVideo.style.transform = `translateY(${rate}px)`;
            });
        }
    }
}

// ===== PRELOADER =====
class Preloader {
    constructor() {
        this.preloader = document.querySelector('.preloader');
        this.init();
    }
    
    init() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                if (this.preloader) {
                    this.preloader.classList.add('hidden');
                    setTimeout(() => {
                        this.preloader.remove();
                    }, 500);
                }
            }, 1000);
        });
    }
}

// ===== INITIALIZE ALL COMPONENTS =====
document.addEventListener('DOMContentLoaded', function() {
    new Navigation();
    new CounterAnimation();
    new FormHandler();
    new ScrollAnimations();
    new Preloader();
    
    // Add loading animation to elements
    const elements = document.querySelectorAll('section > .container > *');
    elements.forEach((element, index) => {
        element.classList.add('loading');
        setTimeout(() => {
            element.classList.add('loaded');
        }, index * 100);
    });
});

// ===== UTILITY FUNCTIONS =====

// Smooth scroll to element
function scrollToElement(elementId) {
    const element = document.querySelector(elementId);
    if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}
