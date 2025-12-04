/**
 * Adaptive Image Preloading System
 * Prioritizes above-the-fold and predictive assets while respecting user/device constraints.
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    // Preload everything immediately on homepage
    preloadAll: false,
    // Maximum concurrent preloads
    maxConcurrent: 4,
    // Show loading indicator
    showLoader: false,
    rootMargin: '400px 0px',
    threshold: 0.05,
    idleDelay: 200
  };

  // Track preloaded images to avoid duplicates
  const preloadedImages = new Set();
  const preloadQueue = [];
  let activePreloads = 0;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isSlowConnection = !!connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
  const saveData = !!connection && connection.saveData === true;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /**
   * Preload a single image
   */
  function preloadImage(src) {
    return new Promise((resolve, reject) => {
      if (preloadedImages.has(src)) {
        resolve(src);
        return;
      }

      const img = new Image();
      
      img.onload = () => {
        preloadedImages.add(src);
        resolve(src);
      };
      
      img.onerror = () => {
        console.warn(`Failed to preload image: ${src}`);
        reject(src);
      };
      
      img.src = src;
    });
  }

  /**
   * Process preload queue with concurrency limit
   */
  function processPreloadQueue() {
    while (activePreloads < CONFIG.maxConcurrent && preloadQueue.length > 0) {
      const src = preloadQueue.shift();
      activePreloads++;
      
      preloadImage(src)
        .finally(() => {
          activePreloads--;
          processPreloadQueue();
        });
    }
  }

  /**
   * Add image to preload queue
   */
  function queuePreload(src) {
    if (!src || preloadedImages.has(src) || preloadQueue.includes(src)) {
      return;
    }
    
    preloadQueue.push(src);
    processPreloadQueue();
  }

  /**
   * Extract image URL from element
   */
  function getImageUrl(element) {
    // For <img> elements
    if (element.tagName === 'IMG') {
      return element.currentSrc || element.src;
    }
    
    // For elements with background images
    const bgImage = window.getComputedStyle(element).backgroundImage;
    if (bgImage && bgImage !== 'none') {
      const match = bgImage.match(/url\(['"]?([^'"]+)['"]?\)/);
      return match ? match[1] : null;
    }
    
    return null;
  }

  /**
   * Get all image sources from a picture element
   */
  function getPictureSources(picture) {
    const sources = [];
    
    // Get source elements
    const sourceElements = picture.querySelectorAll('source');
    sourceElements.forEach(source => {
      const srcset = source.srcset;
      if (srcset) {
        // Extract URLs from srcset
        const urls = srcset.split(',').map(s => s.trim().split(' ')[0]);
        sources.push(...urls);
      }
    });
    
    // Get img element
    const img = picture.querySelector('img');
    if (img) {
      if (img.srcset) {
        const urls = img.srcset.split(',').map(s => s.trim().split(' ')[0]);
        sources.push(...urls);
      }
      if (img.src) {
        sources.push(img.src);
      }
    }
    
    return sources;
  }

  /**
   * Setup IntersectionObserver for lazy preloading
   */
  function setupIntersectionObserver() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: preload all images immediately
      preloadAllImages();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          
          // Handle picture elements
          if (element.tagName === 'PICTURE') {
            const sources = getPictureSources(element);
            sources.forEach(src => queuePreload(src));
          } else {
            const src = getImageUrl(element);
            if (src) {
              queuePreload(src);
            }
          }
          
          // Mark as observed
          element.dataset.preloadObserved = 'true';
        }
      });
    }, {
      rootMargin: CONFIG.rootMargin,
      threshold: CONFIG.threshold
    });

    // Observe all images and picture elements
    const images = document.querySelectorAll('img[loading="lazy"], picture');
    images.forEach(img => {
      // Skip if already in viewport (will be handled by browser)
      const rect = img.getBoundingClientRect();
      const isInViewport = (
        rect.top < window.innerHeight &&
        rect.bottom > 0 &&
        rect.left < window.innerWidth &&
        rect.right > 0
      );
      
      if (!isInViewport) {
        observer.observe(img);
      }
    });

    return observer;
  }

  /**
   * Preload background images
   */
  function preloadBackgroundImages({ onlyCritical = false } = {}) {
    if (prefersReducedMotion.matches) return;
    if ((saveData || isSlowConnection) && onlyCritical) {
      return;
    }

    if ((saveData || isSlowConnection) && !onlyCritical) {
      return;
    }

    const selector = onlyCritical ? '[data-preload-bg="critical"]' : '[data-preload-bg], .hero__background';
    const elementsWithBg = document.querySelectorAll(selector);

    elementsWithBg.forEach(element => {
      const bgImage = window.getComputedStyle(element).backgroundImage;
      if (bgImage && bgImage !== 'none') {
        const match = bgImage.match(/url\(['"]?([^'"]+)['"]?\)/);
        if (match) {
          const src = match[1];
          
          preloadImage(src).then(() => {
            element.classList.add('bg-preloaded');
          }).catch(() => {});
        }
      }
    });
  }

  /**
   * Preload ALL images on the page immediately
   */
  function preloadAllImages() {
    const allImages = [];

    // Get all <img> elements
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      // Get src
      if (img.src) {
        allImages.push(img.src);
      }
      // Get srcset
      if (img.srcset) {
        const urls = img.srcset.split(',').map(s => s.trim().split(' ')[0]);
        allImages.push(...urls);
      }
    });

    // Get all <picture> elements
    const pictures = document.querySelectorAll('picture');
    pictures.forEach(picture => {
      const sources = getPictureSources(picture);
      allImages.push(...sources);
    });

    // Get all background images
    const allElements = document.querySelectorAll('*');
    allElements.forEach(element => {
      const bgImage = window.getComputedStyle(element).backgroundImage;
      if (bgImage && bgImage !== 'none') {
        const matches = bgImage.matchAll(/url\(['"]?([^'"]+)['"]?\)/g);
        for (const match of matches) {
          allImages.push(match[1]);
        }
      }
    });

    // Remove duplicates
    const uniqueImages = [...new Set(allImages)];

    // Queue all images for preload
    uniqueImages.forEach(src => queuePreload(src));

    return uniqueImages.length;
  }

  /**
   * Use requestIdleCallback with setTimeout fallback
   */
  function scheduleIdleTask(callback) {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(callback, { timeout: CONFIG.idleDelay });
    } else {
      setTimeout(callback, CONFIG.idleDelay);
    }
  }

  /**
   * Predictive preloading: preload images from likely next pages
   */
  function setupPredictivePreloading() {
    if (prefersReducedMotion.matches || saveData || isSlowConnection) {
      return;
    }

    const supportsHover = window.matchMedia('(hover: hover)').matches;
    const prefersCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (!supportsHover || prefersCoarsePointer) {
      return;
    }

    // Map of pages to their key images
    const pageImages = {
      '/contact': ['images/bridge.webp'],
      '/contact.html': ['images/bridge.webp'],
      '/about': ['images/pexels-picjumbo-com-55570-196645.webp'],
      '/about.html': ['images/pexels-picjumbo-com-55570-196645.webp'],
      '/pricing': ['images/pexels-picjumbo-com-55570-196645.webp'],
      '/pricing.html': ['images/pexels-picjumbo-com-55570-196645.webp'],
      '/portfolio': ['images/notebook.webp'],
      '/portfolio.html': ['images/notebook.webp']
    };

    const isPrimaryPreloadLink = (link) => {
      return Boolean(
        link.closest('.arqos-nav__list') ||
        link.closest('.arqos-nav__overlay-list') ||
        link.closest('.hero__ctas') ||
        link.closest('.cta-group') ||
        link.closest('.footer__links')
      );
    };

    // Find all navigation links
    const navLinks = document.querySelectorAll('a[href]');

    navLinks.forEach(link => {
      if (!isPrimaryPreloadLink(link)) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('http')) return;

      const pathname = new URL(href, window.location.origin).pathname;
      const images = pageImages[pathname];

      if (images) {
        // Preload on hover (desktop) or keyboard focus
        const preloadImages = () => {
          scheduleIdleTask(() => {
            images.forEach(src => queuePreload(src));
          });
        };

        link.addEventListener('mouseenter', preloadImages, { once: true });
        link.addEventListener('focus', preloadImages, { once: true });
      }
    });
  }

  /**
   * Handle image load events to add 'loaded' class for smooth transitions
   */
  function setupImageLoadHandlers() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
      if (img.complete && img.naturalHeight !== 0) {
        // Image already loaded
        img.classList.add('loaded');
      } else {
        // Wait for image to load
        img.addEventListener('load', function() {
          this.classList.add('loaded');
        }, { once: true });
      }
    });
  }

  /**
   * Initialize the preloading system
   */
  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Add loaded class to images for smooth transitions
    setupImageLoadHandlers();

    // Immediately warm up critical background images (e.g., Get to know us cards)
    preloadBackgroundImages({ onlyCritical: true });

    const shouldAggressivelyPreload = CONFIG.preloadAll && !saveData && !isSlowConnection && !prefersReducedMotion.matches;

    if (shouldAggressivelyPreload) {
      preloadAllImages();
    } else {
      // LAZY MODE: Use intersection observer
      scheduleIdleTask(() => {
        setupIntersectionObserver();
      });

      // Preload background images
      scheduleIdleTask(() => {
        preloadBackgroundImages();
      });
    }

    // Setup predictive preloading on navigation hover
    scheduleIdleTask(() => {
      setupPredictivePreloading();
    });

  }

  // Auto-initialize
  init();

  // Expose API for manual preloading if needed
  window.LocavaPreload = {
    preload: queuePreload,
    preloadImage: preloadImage
  };

})();


/**
 * LAZY LOADING - Simplified (removed fade-in animations that caused flash)
 */
(function() {
  'use strict';

  /**
   * Lazy load background images only
   */
  function lazyLoadBackgrounds() {
    const bgElements = document.querySelectorAll('[data-bg]');

    if (!bgElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const bgUrl = el.dataset.bg;

          if (bgUrl) {
            // Preload the image first
            const img = new Image();
            img.onload = () => {
              el.style.backgroundImage = `url(${bgUrl})`;
              el.removeAttribute('data-bg');
            };
            img.src = bgUrl;
          }

          observer.unobserve(el);
        }
      });
    }, {
      rootMargin: '100px',
      threshold: 0.01
    });

    bgElements.forEach(el => observer.observe(el));
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lazyLoadBackgrounds);
  } else {
    lazyLoadBackgrounds();
  }

})();
