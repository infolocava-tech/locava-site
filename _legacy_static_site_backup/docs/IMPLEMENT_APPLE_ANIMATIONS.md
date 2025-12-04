# 🚀 Implementing Apple-Style Animations on Locava Website

## Quick Start Guide

This guide shows you how to implement Apple's smooth scrolling and animation techniques on your Locava website.

---

## 📦 Step 1: Install Required Libraries

```bash
cd /Users/emranfazil/Desktop/Locava/Website_1

# Install Lenis (smooth scroll)
npm install @studio-freight/lenis

# Install GSAP (animations)
npm install gsap

# Optional: Install SplitType for text animations
npm install split-type
```

---

## 🎨 Step 2: Create Apple-Style Animation System

### **File: `apple-animations.js`**

Create this new file in your Website_1 directory:

```javascript
/**
 * Apple-Style Animation System for Locava
 * Implements smooth scrolling, GPU-accelerated animations, and scroll-triggered effects
 */

import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

class AppleAnimations {
  constructor() {
    this.lenis = null;
    this.init();
  }

  /**
   * Initialize smooth scrolling with Lenis
   */
  initSmoothScroll() {
    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple's easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false, // Disable on touch devices for native feel
      touchMultiplier: 2,
      infinite: false,
    });

    // Sync Lenis with GSAP ScrollTrigger
    this.lenis.on('scroll', ScrollTrigger.update);

    // Add Lenis to GSAP ticker
    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });

    // Disable lag smoothing for better sync
    gsap.ticker.lagSmoothing(0);

    // Start animation loop
    this.raf();
  }

  /**
   * RequestAnimationFrame loop
   */
  raf(time) {
    this.lenis.raf(time);
    requestAnimationFrame(this.raf.bind(this));
  }

  /**
   * Fade & Slide Up Animation (Apple's signature move)
   */
  fadeSlideUp(selector, options = {}) {
    const defaults = {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      stagger: 0.1,
      start: 'top 85%',
    };

    const settings = { ...defaults, ...options };

    gsap.from(selector, {
      scrollTrigger: {
        trigger: selector,
        start: settings.start,
        toggleActions: 'play none none reverse',
      },
      y: settings.y,
      opacity: settings.opacity,
      duration: settings.duration,
      ease: settings.ease,
      stagger: settings.stagger,
    });
  }

  /**
   * Parallax effect for images
   */
  parallax(selector, speed = 0.5) {
    gsap.to(selector, {
      scrollTrigger: {
        trigger: selector,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
      y: (i, target) => {
        const height = target.offsetHeight;
        return -(height * speed);
      },
      ease: 'none',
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

    gsap.fromTo(
      selector,
      { scale: 1 },
      {
        scrollTrigger: {
          trigger: selector,
          start: settings.start,
          end: settings.end,
          scrub: 1,
        },
        scale: settings.scale,
        ease: 'none',
      }
    );
  }

  /**
   * Reveal animation with clip-path
   */
  clipReveal(selector) {
    gsap.from(selector, {
      scrollTrigger: {
        trigger: selector,
        start: 'top 80%',
      },
      clipPath: 'inset(100% 0% 0% 0%)',
      duration: 1.2,
      ease: 'power3.out',
    });
  }

  /**
   * Counter animation (for numbers)
   */
  animateCounter(selector) {
    const elements = document.querySelectorAll(selector);

    elements.forEach((element) => {
      const target = parseInt(element.textContent);

      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
        },
        textContent: 0,
        duration: 2,
        ease: 'power1.out',
        snap: { textContent: 1 },
        onUpdate: function () {
          element.textContent = Math.ceil(this.targets()[0].textContent);
        },
      });
    });
  }

  /**
   * Stagger fade-in for lists
   */
  staggerFade(selector, options = {}) {
    const defaults = {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
    };

    const settings = { ...defaults, ...options };

    gsap.from(selector, {
      scrollTrigger: {
        trigger: selector,
        start: 'top 90%',
      },
      y: settings.y,
      opacity: settings.opacity,
      duration: settings.duration,
      stagger: settings.stagger,
      ease: 'power2.out',
    });
  }

  /**
   * Pin section while scrolling (sticky effect)
   */
  pinSection(selector, options = {}) {
    const defaults = {
      start: 'top top',
      end: '+=100%',
      pin: true,
      scrub: 1,
    };

    const settings = { ...defaults, ...options };

    ScrollTrigger.create({
      trigger: selector,
      start: settings.start,
      end: settings.end,
      pin: settings.pin,
      scrub: settings.scrub,
    });
  }

  /**
   * Horizontal scroll section
   */
  horizontalScroll(container, items) {
    const sections = gsap.utils.toArray(items);

    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: 1,
        snap: 1 / (sections.length - 1),
        end: () => '+=' + container.offsetWidth,
      },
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
   * Initialize all animations
   */
  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  /**
   * Setup all animations
   */
  setup() {
    // Initialize smooth scrolling
    this.initSmoothScroll();

    // Apply animations to Locava elements
    this.applyLocavaAnimations();

    // Refresh ScrollTrigger on resize
    window.addEventListener('resize', () => {
      ScrollTrigger.refresh();
    });
  }

  /**
   * Locava-specific animations
   */
  applyLocavaAnimations() {
    // Hero section fade in
    this.fadeSlideUp('.hero__content', { y: 80, duration: 1.2 });

    // Product cards stagger
    this.staggerFade('.product-card', { stagger: 0.2 });

    // Service items
    this.fadeSlideUp('.service-item', { stagger: 0.15 });

    // Testimonials
    this.fadeSlideUp('.testimonial', { stagger: 0.2 });

    // Images parallax
    this.parallax('.parallax-image', 0.3);

    // Stats counters
    this.animateCounter('.stat-number');

    // Enable GPU acceleration on animated elements
    this.enableGPU('.animate-gpu');
  }
}

// Initialize when script loads
const appleAnimations = new AppleAnimations();

// Export for use in other scripts
export default appleAnimations;
```

---

## 🎯 Step 3: Add CSS for GPU Acceleration

### **Add to `styles.css`:**

```css
/* ============================================
   APPLE-STYLE ANIMATION SYSTEM
   ============================================ */

/* Smooth scroll container */
html.lenis {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-scrolling iframe {
  pointer-events: none;
}

/* GPU Acceleration Base */
.animate-gpu {
  transform: translate3d(0, 0, 0);
  will-change: transform, opacity;
  backface-visibility: hidden;
  perspective: 1000px;
}

/* Fade & Slide animations */
.fade-in {
  opacity: 0;
  transform: translate3d(0, 50px, 0);
  transition: opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94),
              transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.fade-in.visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* Parallax container */
.parallax-container {
  overflow: hidden;
  position: relative;
}

.parallax-image {
  transform: translate3d(0, 0, 0);
  will-change: transform;
}

/* Scale on hover (Apple-style) */
.scale-hover {
  transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.scale-hover:hover {
  transform: scale(1.05);
}

/* Smooth transitions */
.smooth-transition {
  transition: all 0.4s cubic-bezier(0.4, 0.0, 0.2, 1);
}

/* Remove will-change after animation */
.animated {
  will-change: auto;
}
```

---

## 📝 Step 4: Update HTML Pages

### **Add to each HTML file (before closing `</body>`):**

```html
<!-- Apple-style animations -->
<script type="module" src="apple-animations.js"></script>
```

### **Add classes to elements you want to animate:**

```html
<!-- Hero section -->
<section class="hero">
  <div class="hero__content animate-gpu">
    <h1 class="fade-in">Welcome to Locava</h1>
    <p class="fade-in">Professional Web Design</p>
  </div>
</section>

<!-- Product cards -->
<div class="product-grid">
  <div class="product-card animate-gpu">...</div>
  <div class="product-card animate-gpu">...</div>
  <div class="product-card animate-gpu">...</div>
</div>

<!-- Parallax image -->
<div class="parallax-container">
  <img src="image.jpg" class="parallax-image" data-speed="0.5" alt="...">
</div>

<!-- Counter -->
<div class="stat">
  <span class="stat-number">100</span>
  <span>Projects Completed</span>
</div>
```

---

## ⚡ Step 5: Performance Optimization

### **Add to your existing `preload.js`:**

```javascript
// Disable smooth scroll on reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('no-smooth-scroll');
}

// Optimize will-change usage
function optimizeWillChange() {
  const animatedElements = document.querySelectorAll('.animate-gpu');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.willChange = 'transform, opacity';
      } else {
        entry.target.style.willChange = 'auto';
      }
    });
  }, {
    rootMargin: '100px'
  });

  animatedElements.forEach(el => observer.observe(el));
}

// Run after page load
window.addEventListener('load', optimizeWillChange);
```

---

## 🎨 Step 6: Apple-Style Easing Curves

### **CSS Custom Properties:**

```css
:root {
  /* Apple easing curves */
  --ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-snappy: cubic-bezier(0.4, 0.0, 0.2, 1);
  --ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-bounce: cubic-bezier(0.68, -0.6, 0.32, 1.6);

  /* Durations */
  --duration-fast: 0.3s;
  --duration-normal: 0.6s;
  --duration-slow: 1.2s;
}

/* Usage */
.button {
  transition: transform var(--duration-fast) var(--ease-snappy);
}
```

---

## 📊 Expected Performance Improvements

After implementation, you should see:

- ✅ **60fps** smooth scrolling
- ✅ **Reduced jank** during scroll
- ✅ **Smoother animations** with GPU acceleration
- ✅ **Better perceived performance**
- ✅ **Apple-like polish** and feel

---

## 🔧 Troubleshooting

### **Issue: Animations not working**
```javascript
// Check if GSAP is loaded
console.log(gsap.version);

// Check if ScrollTrigger is registered
console.log(ScrollTrigger);

// Refresh ScrollTrigger
ScrollTrigger.refresh();
```

### **Issue: Scroll feels laggy**
```javascript
// Reduce Lenis duration
lenis.options.duration = 0.8;

// Or disable on mobile
if (window.innerWidth < 768) {
  lenis.destroy();
}
```

### **Issue: Images jumping**
```css
/* Add to images */
img {
  display: block;
  max-width: 100%;
  height: auto;
}
```

---

## 📚 Next Steps

1. Install dependencies: `npm install`
2. Create `apple-animations.js`
3. Update `styles.css` with GPU classes
4. Add animation classes to HTML elements
5. Test on different devices
6. Fine-tune easing and durations

---

**Ready to implement?** Start with Step 1 and work through each section. The animations will transform your Locava website into an Apple-quality experience!

