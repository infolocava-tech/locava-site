/**
 * Apple-Style Animation System for Locava
 * Implements smooth scrolling, GPU-accelerated animations, and scroll-triggered effects
 * Using Lenis for smooth scroll and GSAP for animations
 */

class AppleAnimations {
  constructor() {
    this.lenis = null;
    this.animations = [];
    this.isInitialized = false;

    // Check if user prefers reduced motion
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Check if mobile or small screen (below 890px)
    this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    this.isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    this.isSmallScreen = window.innerWidth < 890;
    this.isPhoneUI = window.matchMedia('(max-width: 768px)').matches || (this.isTouchDevice && this.isSmallScreen);

    if (this.isPhoneUI) {
      this.applyMobileFallbacks();
      this.isInitialized = true;
      return;
    }

    if (this.prefersReducedMotion) {
      this.isInitialized = true;
      return;
    }

    this.loadLibraries();
  }

  loadLibraries() {
    const libraries = [
      { src: 'scripts/vendor/gsap.min.js', check: () => typeof gsap !== 'undefined' },
      { src: 'scripts/vendor/ScrollTrigger.min.js', check: () => typeof ScrollTrigger !== 'undefined' },
      { src: 'scripts/vendor/lenis.min.js', check: () => typeof Lenis !== 'undefined' }
    ];

    libraries.reduce(
      (chain, { src, check }) => chain.then(() => this.injectScript(src, check)),
      Promise.resolve()
    ).then(() => this.init())
     .catch((error) => {
       console.error('Animation libraries failed to load', error);
     });
  }

  injectScript(src, checkFn) {
    return new Promise((resolve, reject) => {
      if (checkFn()) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  /**
   * Initialize smooth scrolling with Lenis
   */
  initSmoothScroll() {
    if (this.prefersReducedMotion) return;

    // Disable Lenis on mobile/touch devices AND screens below 890px
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isSmallScreen = window.innerWidth < 890;

    if (isMobile || isTouchDevice || isSmallScreen) {
      console.log('Lenis disabled on mobile/touch device or small screen for native scrolling');
      return;
    }

    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple's easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false, // Disable on touch for native feel
      touchMultiplier: 2,
      infinite: false,
    });

    // Add lenis class to html
    document.documentElement.classList.add('lenis');

    // Sync Lenis with GSAP ScrollTrigger
    this.lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis to GSAP ticker
    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });

    // Disable lag smoothing for better sync
    gsap.ticker.lagSmoothing(0);

    // Make lenis globally accessible for testing
    window.lenis = this.lenis;

    // Add method to force scroll to top (for SPA navigation)
    this.lenis.scrollToTop = () => {
      this.lenis.scrollTo(0, { immediate: true, force: true, lock: true });
    };
  }

  /**
   * Fade & Slide Up Animation (Apple's signature move)
   */
  fadeSlideUp(selector, options = {}) {
    // Skip animations on mobile/small screens for better performance
    if (this.isMobile || this.isTouchDevice || this.isSmallScreen) {
      return;
    }

    const defaults = {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      stagger: 0.1,
      start: 'top 85%',
    };

    const settings = { ...defaults, ...options };
    const elements = gsap.utils.toArray(selector);

    if (elements.length === 0) return;

    elements.forEach((element) => {
      const anim = gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: settings.start,
          toggleActions: 'play none none reverse',
        },
        y: settings.y,
        opacity: settings.opacity,
        duration: settings.duration,
        ease: settings.ease,
      });

      this.animations.push(anim);
    });
  }

  /**
   * Stagger fade-in for multiple elements
   */
  staggerFade(selector, options = {}) {
    // Skip animations on mobile/small screens for better performance
    if (this.isMobile || this.isTouchDevice || this.isSmallScreen) {
      return;
    }

    const defaults = {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      start: 'top 90%',
    };

    const settings = { ...defaults, ...options };
    const elements = gsap.utils.toArray(selector);

    if (elements.length === 0) return;

    const anim = gsap.from(elements, {
      scrollTrigger: {
        trigger: elements[0],
        start: settings.start,
      },
      y: settings.y,
      opacity: settings.opacity,
      duration: settings.duration,
      stagger: settings.stagger,
      ease: 'power2.out',
    });

    this.animations.push(anim);
  }

  /**
   * Parallax effect for images
   */
  parallax(selector, speed = 0.5) {
    // Skip parallax on mobile/small screens for better performance
    if (this.isMobile || this.isTouchDevice || this.isSmallScreen) {
      return;
    }

    const elements = gsap.utils.toArray(selector);

    if (elements.length === 0) return;

    elements.forEach((element) => {
      const anim = gsap.to(element, {
        scrollTrigger: {
          trigger: element.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
        y: () => {
          const height = element.offsetHeight;
          return -(height * speed);
        },
        ease: 'none',
      });

      this.animations.push(anim);
    });
  }

  /**
   * Scale on scroll (zoom effect)
   */
  scaleOnScroll(selector, options = {}) {
    const defaults = {
      scale: 1.1,
      start: 'top bottom',
      end: 'bottom top',
    };

    const settings = { ...defaults, ...options };
    const elements = gsap.utils.toArray(selector);

    if (elements.length === 0) return;

    elements.forEach((element) => {
      const anim = gsap.fromTo(
        element,
        { scale: 1 },
        {
          scrollTrigger: {
            trigger: element,
            start: settings.start,
            end: settings.end,
            scrub: 1,
          },
          scale: settings.scale,
          ease: 'none',
        }
      );

      this.animations.push(anim);
    });
  }

  /**
   * Counter animation (for numbers)
   */
  animateCounter(selector) {
    const elements = document.querySelectorAll(selector);

    if (elements.length === 0) return;

    elements.forEach((element) => {
      const target = parseInt(element.textContent.replace(/[^0-9]/g, ''));
      const suffix = element.textContent.replace(/[0-9]/g, '');

      const anim = gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
        },
        textContent: 0,
        duration: 2,
        ease: 'power1.out',
        snap: { textContent: 1 },
        onUpdate: function () {
          const current = Math.ceil(this.targets()[0].textContent);
          element.textContent = current + suffix;
        },
      });

      this.animations.push(anim);
    });
  }

  /**
   * Apply GPU acceleration to elements
   */
  enableGPU(selector) {
    const elements = document.querySelectorAll(selector);

    elements.forEach((el) => {
      el.style.transform = 'translate3d(0, 0, 0)';
      el.style.willChange = 'transform, opacity';
      el.style.backfaceVisibility = 'hidden';
    });
  }

  /**
   * Optimize will-change usage with Intersection Observer
   */
  optimizeWillChange() {
    const animatedElements = document.querySelectorAll('.animate-gpu, [data-animate]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.willChange = 'transform, opacity';
          } else {
            entry.target.style.willChange = 'auto';
          }
        });
      },
      {
        rootMargin: '100px',
      }
    );

    animatedElements.forEach((el) => observer.observe(el));
  }

  /**
   * Prevent unnecessary animation/scroll overhead on phone UI
   */
  applyMobileFallbacks() {
    document.documentElement.classList.remove('lenis');

    const resetAnimatedElements = () => {
      const animatedElements = document.querySelectorAll('.animate-gpu, [data-animate]');
      animatedElements.forEach((el) => {
        el.style.willChange = 'auto';
        el.style.transform = '';
        el.style.backfaceVisibility = '';
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', resetAnimatedElements, { once: true });
    } else {
      resetAnimatedElements();
    }
  }

  /**
   * Locava-specific animations
   */
  applyLocavaAnimations() {
    if (this.prefersReducedMotion) return;
    // Hero section - fade in with slide up
    this.fadeSlideUp('.hero__content h1', { y: 80, duration: 1.2, delay: 0.2 });
    this.fadeSlideUp('.hero__content p', { y: 60, duration: 1, delay: 0.4 });
    this.fadeSlideUp('.hero__content .button', { y: 40, duration: 0.8, delay: 0.6 });
    this.fadeSlideUp('.hero__media', { y: 100, duration: 1.4, delay: 0.3 });

    // Service cards - stagger animation
    this.staggerFade('.service-item', { stagger: 0.2, y: 50 });
    this.staggerFade('.feature-card', { stagger: 0.15, y: 40 });
    this.staggerFade('.pricing-card', { stagger: 0.2, y: 60 });

    // Testimonials
    this.staggerFade('.testimonial', { stagger: 0.25, y: 50 });

    // Images with parallax (exclude .parallax-section .parallax-image which has custom zoom)
    this.parallax('.parallax-container .parallax-image', 0.3);

    // Stats counters
    this.animateCounter('.stat-number');

    // Section headings
    this.fadeSlideUp('h2', { y: 40, stagger: 0.1 });
    this.fadeSlideUp('h3', { y: 30, stagger: 0.1 });

    // Buttons and CTAs
    this.fadeSlideUp('.button-group', { y: 30 });

    // Enable GPU acceleration
    this.enableGPU('.animate-gpu');
    this.optimizeWillChange();

  }

  /**
   * Initialize all animations
   */
  init() {
    if (this.isInitialized) return;

    if (this.prefersReducedMotion) {
      this.isInitialized = true;
      return;
    }

    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize smooth scrolling
    if (!this.prefersReducedMotion) {
      this.initSmoothScroll();
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }

    this.isInitialized = true;
  }

  /**
   * Setup all animations
   */
  setup() {
    if (this.prefersReducedMotion) return;
    // Apply animations to Locava elements
    this.applyLocavaAnimations();

    // Refresh ScrollTrigger on resize (debounced)
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);
    });

  }

  /**
   * Destroy all animations and clean up
   */
  destroy() {
    if (this.lenis) {
      this.lenis.destroy();
    }

    this.animations.forEach((anim) => {
      if (anim.scrollTrigger) {
        anim.scrollTrigger.kill();
      }
      anim.kill();
    });

    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    this.animations = [];
    this.isInitialized = false;
  }
}

// Initialize when script loads
const appleAnimations = new AppleAnimations();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = appleAnimations;
}
