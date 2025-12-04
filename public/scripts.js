(() => {
  // ================= Performance Optimization =================
  // Use requestAnimationFrame for better performance
  let rafId = null;
  const throttle = (fn) => {
    return (...args) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        fn(...args);
        rafId = null;
      });
    };
  };

  // ================= ARQOS NAVIGATION =================
  const arqosHeader = document.querySelector('.arqos-nav');
  const arqosOpenBtn = document.querySelector('[data-nav-toggle]');
  const arqosOverlay = document.querySelector('[data-nav-overlay]');
  const arqosPanel = document.querySelector('.arqos-nav__overlay-panel');
  const arqosCloseButtons = document.querySelectorAll('[data-nav-close]');
  const arqosMenuLinks = document.querySelectorAll('.arqos-nav__overlay-list a');
  const navFocusableSelectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

  let isMenuOpen = false;
  let scrollPosition = 0;
  let navFocusTrapCleanup = null;
  let navLastFocus = null;

  function lockScroll(lock) {
    if (lock) {
      // Save current scroll position
      scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
      // Prevent scrolling without moving the page
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = '0px'; // Prevent layout shift from scrollbar
    } else {
      // Restore scrolling
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      // No need to restore scroll - we never moved it
    }
  }

  const enableNavFocusTrap = (container) => {
    if (!container) return null;

    const focusable = Array.from(container.querySelectorAll(navFocusableSelectors)).filter(
      (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true'
    );

    if (!focusable.length) return null;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const handleKeydown = (event) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    container.addEventListener('keydown', handleKeydown);
    return () => container.removeEventListener('keydown', handleKeydown);
  };

  function openArqosMenu() {
    // Query elements fresh each time
    const overlay = document.querySelector('[data-nav-overlay]');
    const panel = document.querySelector('.arqos-nav__overlay-panel');
    const openBtn = document.querySelector('[data-nav-toggle]');

    if (!overlay || isMenuOpen) return;

    navLastFocus = document.activeElement;
    if (navFocusTrapCleanup) {
      navFocusTrapCleanup();
      navFocusTrapCleanup = null;
    }

    isMenuOpen = true;

    // Show overlay immediately
    overlay.style.display = 'block';
    overlay.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('arqos-nav-open');

    // Lock scroll
    lockScroll(true);

    // Trigger animation on next frame
    requestAnimationFrame(() => {
      if (panel) {
        panel.style.clipPath = 'inset(0 0 0% 0)';
        panel.style.opacity = '1';
      }
      if (overlay) {
        overlay.style.opacity = '1';

        // Trap focus inside the menu while open
        navFocusTrapCleanup = enableNavFocusTrap(overlay);

        const focusTarget = overlay.querySelector('[data-nav-close]') || overlay.querySelector(navFocusableSelectors);
        if (focusTarget) {
          setTimeout(() => {
            try {
              focusTarget.focus();
            } catch (e) {
              // Ignore focus errors
            }
          }, 120);
        }
      }
    });
  }

  function closeArqosMenu() {
    // Query elements fresh each time
    const overlay = document.querySelector('[data-nav-overlay]');
    const panel = document.querySelector('.arqos-nav__overlay-panel');
    const openBtn = document.querySelector('[data-nav-toggle]');

    if (!overlay || !isMenuOpen) return;

    // Animate panel out
    if (panel) {
      panel.style.clipPath = 'inset(0 0 100% 0)';
      panel.style.opacity = '0';
    }
    if (overlay) {
      overlay.style.opacity = '0';
    }
    if (navFocusTrapCleanup) {
      navFocusTrapCleanup();
      navFocusTrapCleanup = null;
    }

    // Hide overlay after animation completes
    setTimeout(() => {
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');

      // Unlock scroll (this will restore position)
      lockScroll(false);
      isMenuOpen = false;
      document.body.classList.remove('arqos-nav-open');

      // Reset panel styles
      if (panel) {
        panel.style.clipPath = '';
        panel.style.opacity = '';
      }

      if (navLastFocus && typeof navLastFocus.focus === 'function') {
        setTimeout(() => {
          try {
            navLastFocus.focus();
          } catch (e) {
            // Element may no longer exist
          }
        }, 100);
      }
      navLastFocus = null;
    }, 600);
  }

  // Use event delegation on document to handle clicks even after DOM changes
  document.addEventListener('click', (e) => {
    // Open/close menu toggle
    const toggleBtn = e.target.closest('[data-nav-toggle]');
    if (toggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (isMenuOpen) {
        closeArqosMenu();
      } else {
        openArqosMenu();
      }
      return;
    }

    // Close button
    const closeBtn = e.target.closest('[data-nav-close]');
    if (closeBtn) {
      e.preventDefault();
      e.stopPropagation();
      closeArqosMenu();
      return;
    }

    // Backdrop click
    const overlay = document.querySelector('[data-nav-overlay]');
    if (overlay && (e.target === overlay || e.target.classList.contains('arqos-nav__overlay-backdrop'))) {
      closeArqosMenu();
      return;
    }

    // Menu link click
    const menuLink = e.target.closest('.arqos-nav__overlay-list a');
    if (menuLink) {
      setTimeout(() => closeArqosMenu(), 100);
      return;
    }
  });

  // Header scroll effect and background detection
  const onArqosScroll = () => {
    if (!arqosHeader) return;

    // Add scrolled class
    if (window.scrollY > 8) {
      arqosHeader.classList.add('scrolled');
    } else {
      arqosHeader.classList.remove('scrolled');
    }

    // Skip expensive background detection on mobile (≤890px) to prevent lag
    if (window.innerWidth <= 890) {
      return;
    }

    // Detect background color of section behind navigation (desktop only)
    const navRect = arqosHeader.getBoundingClientRect();
    const navCenterY = navRect.top + navRect.height / 2;
    const elementBehind = document.elementFromPoint(window.innerWidth / 2, navCenterY + navRect.height);

    if (elementBehind) {
      const bgColor = window.getComputedStyle(elementBehind).backgroundColor;
      const section = elementBehind.closest('section, main, header, div');

      // Check if section has light background
      let isLight = false;
      if (section) {
        const sectionBg = window.getComputedStyle(section).backgroundColor;
        isLight = isLightBackground(sectionBg);
      } else {
        isLight = isLightBackground(bgColor);
      }

      // Toggle light class
      if (isLight) {
        arqosHeader.classList.add('arqos-nav--light');
      } else {
        arqosHeader.classList.remove('arqos-nav--light');
      }
    }
  };

  // Helper function to determine if background is light
  function isLightBackground(color) {
    // Parse RGB values from color string
    const rgb = color.match(/\d+/g);
    if (!rgb || rgb.length < 3) return false;

    const r = parseInt(rgb[0]);
    const g = parseInt(rgb[1]);
    const b = parseInt(rgb[2]);

    // Calculate relative luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Return true if luminance is greater than 0.5 (light background)
    return luminance > 0.5;
  }

  if (arqosHeader) {
    onArqosScroll();
    window.addEventListener('scroll', throttle(onArqosScroll), { passive: true });
  }

  // Keyboard: Esc to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      closeArqosMenu();
    }
  });

  // ================= Header / Nav =================
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("primary-nav");
  const toggle = document.querySelector(".site-nav__toggle");
  const footerYear = document.getElementById("footer-year");
  const YEAR = new Date().getFullYear();

  if (footerYear) {
    footerYear.textContent = YEAR;
  }

  const setHeaderShadow = () => {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add("site-header--scrolled");
    } else {
      header.classList.remove("site-header--scrolled");
    }
  };

  setHeaderShadow();
  window.addEventListener("scroll", throttle(setHeaderShadow), { passive: true });

  if (toggle && nav) {
    if (!toggle.hasAttribute("aria-label")) {
      toggle.setAttribute("aria-label", "Open menu");
    }

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        closeNav();
      }
    };

    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      document.removeEventListener("keydown", handleEscapeKey);
      // Return focus to toggle button when closing
      toggle.focus();
    };

    const lockNavTransitions = () => {
      if (nav.classList.contains("is-locked")) return;
      nav.classList.add("is-locked");
      requestAnimationFrame(() => {
        nav.classList.remove("is-locked");
      });
    };

    closeNav();

    const handleDocumentClick = (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeNav();
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeNav();
      } else {
        nav.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
        document.addEventListener("keydown", handleEscapeKey);
        // Focus first nav link when opening
        const firstLink = nav.querySelector("a");
        if (firstLink) {
          setTimeout(() => firstLink.focus(), 100);
        }
      }
    });

    document.addEventListener("click", handleDocumentClick);

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 992) {
        closeNav();
        return;
      }

      if (!nav.classList.contains("is-open")) {
        lockNavTransitions();
      }
    });
  }

  // ================= Process Timeline =================
  const initProcessTimeline = () => {
    const root = document.querySelector("[data-process-root]");
    if (!root) return;

    if (root.dataset.processBound === 'true') return;
    root.dataset.processBound = 'true';

    const stages = Array.from(root.querySelectorAll("[data-process-stage]"));
    const panels = Array.from(root.querySelectorAll("[data-process-panel]"));
    if (!stages.length || stages.length !== panels.length) return;

    const PANEL_DURATION = 360;
    let activeIndex = stages.findIndex((stage) => stage.classList.contains("is-active"));
    if (activeIndex < 0) activeIndex = 0;

    const showPanel = (panel) => {
      panel.removeAttribute("hidden");
      requestAnimationFrame(() => panel.classList.add("is-visible"));
    };

    const hidePanel = (panel) => {
      panel.classList.remove("is-visible");
      setTimeout(() => {
        if (!panel.classList.contains("is-visible")) {
          panel.setAttribute("hidden", "");
        }
      }, PANEL_DURATION);
    };

    const activate = (index, { force = false } = {}) => {
      if (!force && index === activeIndex) return;

      stages.forEach((stage, idx) => {
        const trigger = stage.querySelector("[data-process-trigger]");
        const isActive = idx === index;
        stage.classList.toggle("is-active", isActive);

        if (trigger) {
          trigger.setAttribute("aria-expanded", isActive ? "true" : "false");

          const panel = panels[idx];
          if (panel) {
            if (!panel.id) {
              panel.id = `process-panel-${idx + 1}`;
            }
            trigger.setAttribute("aria-controls", panel.id);
          }
        }
      });

      panels.forEach((panel, idx) => {
        if (!panel) return;
        const isActive = idx === index;
        if (isActive) {
          showPanel(panel);
        } else if (!panel.hasAttribute("hidden")) {
          hidePanel(panel);
        }
      });

      activeIndex = index;
    };

    panels.forEach((panel, idx) => {
      if (idx !== activeIndex && !panel.hasAttribute("hidden")) {
        panel.setAttribute("hidden", "");
        panel.classList.remove("is-visible");
      }
    });

    stages.forEach((stage, idx) => {
      const trigger = stage.querySelector("[data-process-trigger]");
      if (!trigger) return;

      trigger.addEventListener("click", () => activate(idx));

      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate(idx);
        }
      });
    });

    activate(activeIndex, { force: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProcessTimeline);
  } else {
    initProcessTimeline();
  }

  // ================= Scroll Reveal Animations =================
  const initScrollReveal = () => {
    // Elements to animate on scroll
    const revealElements = document.querySelectorAll(
      '.card, .pricing-card, .portfolio-tile, .add-on-card, .faq__item, .timeline__item, .section__header, .contact-form-card, .contact-media, .services-block__item, .services-block__intro, .process-step, .process-simple__header'
    );

    if (!revealElements.length) return;

    // Disable scroll reveal animations on mobile (≤890px) to prevent lag/shaking
    const isMobileDevice = window.innerWidth <= 890;

    if (isMobileDevice) {
      // On mobile, make all elements visible immediately without animation
      revealElements.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.transition = 'none';
      });
      return; // Exit early - no scroll animations on mobile
    }

    // Desktop only: Use IntersectionObserver for scroll reveal
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            // Stagger animation slightly for grouped elements
            setTimeout(() => {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
            }, index * 50);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    revealElements.forEach((el) => {
      // Set initial state
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      revealObserver.observe(el);
    });

    // Respect reduced motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      revealElements.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    }
  };

  // ================= Scroll Progress Indicator =================
  const initScrollProgress = () => {
    if (document.querySelector('.scroll-progress')) return;

    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    const updateProgress = throttle(() => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
      progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
    });

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress(); // Initial call
  };

  // ================= Smooth Anchor Scrolling =================
  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      if (anchor.dataset.smoothBound === 'true') return;
      anchor.dataset.smoothBound = 'true';

      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - headerOffset;

          // Use Lenis if available, otherwise fallback to native scrollTo
          if (typeof appleAnimations !== 'undefined' && appleAnimations.lenis) {
            appleAnimations.lenis.scrollTo(offsetPosition, {
              duration: 1.2,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
          } else {
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  };

  // ================= Image Lazy Load Optimization =================
  const initImageOptimization = () => {
    // Add fade-in effect for lazy-loaded images
    const images = document.querySelectorAll('img[loading="lazy"]');

    images.forEach(img => {
      if (img.dataset.imageOptimized === 'true') return;
      img.dataset.imageOptimized = 'true';

      img.style.opacity = '0';
      img.style.transition = 'opacity 0.4s ease-in';

      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });

      // If already loaded (cached)
      if (img.complete) {
        img.style.opacity = '1';
      }
    });
  };

  // ================= Why Locava Stat Counters =================
  const initStatCounters = () => {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = reduceMotionQuery && reduceMotionQuery.matches;
    const freshCounters = Array.from(counters).filter((counter) => counter.dataset.countBound !== 'true');
    if (!freshCounters.length) return;

    const formatValue = (value, decimals) => {
      if (decimals > 0) {
        return value.toFixed(decimals);
      }
      return Math.round(value).toString();
    };

    freshCounters.forEach((counter) => {
      counter.dataset.countBound = 'true';
      const decimals = parseInt(counter.dataset.decimals || '0', 10);
      const suffix = counter.dataset.suffix || '';
      if (prefersReducedMotion) {
        const target = parseFloat(counter.dataset.target);
        if (!Number.isFinite(target)) return;
        counter.textContent = `${formatValue(target, decimals)}${suffix}`;
        return;
      }
      counter.textContent = `${formatValue(0, decimals)}${suffix}`;
    });

    if (prefersReducedMotion) return;

    const animateCounter = (counter) => {
      const target = parseFloat(counter.dataset.target);
      if (!Number.isFinite(target)) return;

      const duration = parseInt(counter.dataset.duration || '1500', 10);
      const decimals = parseInt(counter.dataset.decimals || '0', 10);
      const suffix = counter.dataset.suffix || '';
      const start = performance.now();

      const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = target * eased;
        counter.textContent = `${formatValue(currentValue, decimals)}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.textContent = `${formatValue(target, decimals)}${suffix}`;
        }
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(entry.target);
          animateCounter(entry.target);
        });
      },
      {
        threshold: 0,
        rootMargin: '0px 0px 0px 0px'
      }
    );

    freshCounters.forEach((counter) => observer.observe(counter));
  };

  // ================= Performance: Debounce Resize Events =================
  let resizeTimer;
  const optimizedResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Trigger any resize-dependent updates here
      document.body.classList.add('resize-animation-stopper');
      setTimeout(() => {
        document.body.classList.remove('resize-animation-stopper');
      }, 400);
    }, 250);
  };

  window.addEventListener('resize', optimizedResize);

  // Add CSS to stop animations during resize
  const resizeStyle = document.createElement('style');
  resizeStyle.textContent = `
    .resize-animation-stopper * {
      animation-duration: 0s !important;
      transition-duration: 0s !important;
    }
  `;
  document.head.appendChild(resizeStyle);

  // ================= Smooth FAQ Accordion =================
  const initAccordion = () => {
    const accordionItems = document.querySelectorAll('.accordion__item');

    if (!accordionItems.length) return;

    accordionItems.forEach((item) => {
      // Drop previous listeners by cloning the summary node (SPA rebind)
      const originalSummary = item.querySelector('summary');
      const summary = originalSummary ? originalSummary.cloneNode(true) : null;
      const content = item.querySelector('.accordion__content');

      if (!summary || !content) return;
      if (originalSummary && originalSummary !== summary) {
        originalSummary.replaceWith(summary);
      }

      // Store original content for smooth animation
      let isAnimating = false;

      summary.addEventListener('click', (e) => {
        if (isAnimating) {
          e.preventDefault();
          return;
        }

        const isOpen = item.hasAttribute('open');

        if (!isOpen) {
          // Opening animation
          isAnimating = true;

          // Close other accordions for cleaner UX (optional)
          accordionItems.forEach((otherItem) => {
            if (otherItem !== item && otherItem.hasAttribute('open')) {
              otherItem.removeAttribute('open');
            }
          });

          setTimeout(() => {
            isAnimating = false;
          }, 400);
        } else {
          // Closing animation
          isAnimating = true;
          setTimeout(() => {
            isAnimating = false;
          }, 400);
        }
      });

      // Add keyboard accessibility
      summary.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          summary.click();
        }
      });
    });

    // Add stagger animation on initial load
    accordionItems.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

      setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, index * 100);
    });
  };

  // ================= Get to Know Modals =================
  let modalAbortController = null;
  const initGetToKnowModals = () => {
    const triggers = document.querySelectorAll('[data-modal-target]');
    const cardTriggers = document.querySelectorAll('[data-modal-trigger]');
    const modals = document.querySelectorAll('[data-modal]');
    const carousel = document.querySelector('.know-carousel');
    const arrows = document.querySelectorAll('[data-know-arrow]');
    const focusableSelectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    // Clear previous listeners so SPA navigations rebind cleanly
    if (modalAbortController) {
      modalAbortController.abort();
    }
    modalAbortController = new AbortController();
    const { signal } = modalAbortController;

    if (!modals.length) return;

    let activeModal = null;
    let lastTrigger = null;
    let isOpening = false; // Prevent double-click issues
    const pulseCard = (cardEl) => {
      if (!cardEl) return;
      cardEl.classList.add('is-active');
      setTimeout(() => cardEl.classList.remove('is-active'), 360);
    };

    const openModal = (modal) => {
      if (!modal || isOpening || modal.classList.contains('is-active')) return;

      isOpening = true;
      activeModal = modal;

      // Force reflow to ensure animation plays
      modal.offsetHeight;

      // Add active class with slight delay to ensure CSS transition
      requestAnimationFrame(() => {
        modal.classList.add('is-active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        enableFocusTrap(modal);

        const focusTarget = modal.querySelector('[data-modal-close]') || modal.querySelector(focusableSelectors);
        if (focusTarget) {
          setTimeout(() => focusTarget.focus(), 100);
        }

        // Reset opening flag after animation completes
        setTimeout(() => {
          isOpening = false;
        }, 500);
      });
    };

    const closeModal = (modal) => {
      if (!modal || isOpening) return;

      modal.classList.remove('is-active');
      modal.setAttribute('aria-hidden', 'true');
      disableFocusTrap(modal);

      if (activeModal === modal) {
        activeModal = null;
      }

      const stillOpen = document.querySelector('.modal.is-active');
      if (!stillOpen) {
        document.body.classList.remove('modal-open');
      }

      // Store reference before nullifying to avoid race condition
      const triggerToFocus = lastTrigger;
      lastTrigger = null;

      if (triggerToFocus && typeof triggerToFocus.focus === 'function') {
        setTimeout(() => {
          try {
            triggerToFocus.focus();
          } catch (e) {
            // Element may have been removed from DOM
          }
        }, 100);
      }
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const targetId = trigger.dataset.modalTarget;
        const modal = document.getElementById(targetId);
        const parentCard = trigger.closest('.know-card');
        if (parentCard) {
          pulseCard(parentCard);
        }
        lastTrigger = trigger;
        if (modal) {
          openModal(modal);
        }
      }, { signal });
    });

    cardTriggers.forEach((card) => {
      const targetId = card.dataset.modalTrigger;
      const modal = document.getElementById(targetId);
      if (!modal) return;

      // Use click for reliable triggering
      const handleOpen = (event) => {
        const actionButton = card.querySelector('[data-modal-target]');
        if (actionButton && actionButton.contains(event.target)) {
          return; // button handler already present
        }
        pulseCard(card);
        lastTrigger = card;
        openModal(modal);
      };

      card.addEventListener('click', handleOpen, { signal });

      // Better mobile support with touchend - only trigger if not scrolling
      let touchStartY = 0;
      let touchStartX = 0;

      card.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
      }, { passive: true, signal });

      card.addEventListener('touchend', (e) => {
        const actionButton = card.querySelector('[data-modal-target]');
        if (actionButton && actionButton.contains(e.target)) {
          return;
        }

        // Only open modal if user didn't scroll (tap, not swipe)
        const touchEndY = e.changedTouches[0].clientY;
        const touchEndX = e.changedTouches[0].clientX;
        const touchDiffY = Math.abs(touchEndY - touchStartY);
        const touchDiffX = Math.abs(touchEndX - touchStartX);

        // Only trigger if very little movement (less than 30px in any direction)
        // This allows for small finger movements while still preventing scroll triggers
        if (touchDiffY < 30 && touchDiffX < 30) {
          e.preventDefault();
          pulseCard(card);
          lastTrigger = card;
          openModal(modal);
        }
      }, { passive: false, signal });

      card.addEventListener('keypress', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          pulseCard(card);
          lastTrigger = card;
          openModal(modal);
        }
      }, { signal });
      card.setAttribute('tabindex', '0');
    });

    modals.forEach((modal) => {
      modal.setAttribute('aria-hidden', 'true');

      modal.querySelectorAll('[data-modal-close]').forEach((closeBtn) => {
        closeBtn.addEventListener('click', () => closeModal(modal), { signal });
      });

      modal.addEventListener('click', (event) => {
        if (event.target.matches('[data-modal-close]')) return;
        if (event.target === modal) {
          closeModal(modal);
        }
      }, { signal });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeModal) {
        closeModal(activeModal);
      }
    }, { signal });

    // Apple-style carousel navigation with smart arrow fade
    if (carousel && arrows.length) {
      const prevArrow = document.querySelector('[data-know-arrow="prev"]');
      const nextArrow = document.querySelector('[data-know-arrow="next"]');

      // Update arrow states based on scroll position
      const updateArrowStates = () => {
        if (!carousel || !prevArrow || !nextArrow) return;

        const scrollLeft = carousel.scrollLeft;
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        const threshold = 10; // Small threshold for edge detection

        // Fade left arrow when at start
        if (scrollLeft <= threshold) {
          prevArrow.classList.add('disabled');
        } else {
          prevArrow.classList.remove('disabled');
        }

        // Fade right arrow when at end
        if (scrollLeft >= maxScroll - threshold) {
          nextArrow.classList.add('disabled');
        } else {
          nextArrow.classList.remove('disabled');
        }
      };

      // Initialize arrow states immediately and after a short delay
      updateArrowStates();
      setTimeout(updateArrowStates, 100);

      // Update on scroll
      carousel.addEventListener('scroll', updateArrowStates, { signal });

      // Update on resize
      window.addEventListener('resize', updateArrowStates, { signal });

      // Arrow click handlers - scroll one card at a time
      arrows.forEach((arrow) => {
        arrow.addEventListener('click', () => {
          const direction = arrow.dataset.knowArrow === 'prev' ? -1 : 1;

          // Get the first card to calculate exact width
          const firstCard = carousel.querySelector('.know-card');
          if (!firstCard) return;

          // Calculate card width including gap
          const cardWidth = firstCard.offsetWidth;
          const gap = parseInt(getComputedStyle(carousel).gap) || 24;
          const scrollAmount = (cardWidth + gap) * direction;

          // Scroll exactly one card
          carousel.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
          });
        }, { signal });
      });
    }

    function enableFocusTrap(modal) {
      const focusableElements = Array.from(modal.querySelectorAll(focusableSelectors)).filter((el) => !el.hasAttribute('disabled'));
      if (!focusableElements.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      const handleKeydown = (event) => {
        if (event.key !== 'Tab') return;

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
          }
        } else if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      };

      modal.__focusTrapHandler = handleKeydown;
      modal.addEventListener('keydown', handleKeydown, { signal });
    }

    function disableFocusTrap(modal) {
      if (modal.__focusTrapHandler) {
        modal.removeEventListener('keydown', modal.__focusTrapHandler);
        modal.__focusTrapHandler = null;
      }
    }
  };

  // ================= Initialize All Enhancements =================
  const runPageInits = () => {
    initScrollReveal();
    initSmoothScroll();
    initImageOptimization();
    initStatCounters();
    initAccordion();
    initProcessTimeline();
    initGetToKnowModals();
    initJourney();
    initFAQAccordion(); // Initialize FAQ accordion
  };

  const bootInits = () => {
    initScrollProgress();
    runPageInits();
  };

  // Expose helpers for SPA reinitialization
  window.runPageInits = runPageInits;
  window.bootInits = bootInits;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootInits);
  } else {
    bootInits();
  }

  // Expose a narrow reinitializer for SPA navigation (rebinding all DOM-driven behaviors)
  window.reinitializeLocavaUI = () => {
    bootInits();
    initParallaxZoom?.();
    initFAQAccordion(); // Reinitialize FAQ on navigation
  };

  // ================= Page Load Performance =================
  window.addEventListener('load', () => {
    // Mark page as fully loaded
    document.body.classList.add('page-loaded');

    // Remove any loading indicators
    const loader = document.querySelector('.page-loader');
    if (loader) {
      setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 300);
      }, 100);
    }
  });



  // ================= Journey (reveal + "active" row) =================
  function initJourney() {
    const rows = document.querySelectorAll(".journey__row");
    if (!rows.length) return;

    // Check if mobile (≤ 768px)
    const isMobile = () => window.innerWidth <= 768;

    // On mobile, make all rows visible immediately and skip animations
    if (isMobile()) {
      rows.forEach((r) => r.classList.add("is-visible"));
      return; // Exit early - no scroll animations on mobile
    }

    // Desktop only: Reveal when ~40% visible
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.4 }
    );

    rows.forEach((r) => io.observe(r));

    // Desktop only: Find row closest to viewport center and mark as active
    let ticking = false;
    const setActive = () => {
      ticking = false;
      let winner = null;
      let best = Infinity;
      const mid = window.innerHeight / 2;

      rows.forEach((r) => {
        const rect = r.getBoundingClientRect();
        const d = Math.abs(rect.top + rect.height / 2 - mid);
        if (d < best) {
          best = d;
          winner = r;
        }
      });

      rows.forEach((r) => r.classList.toggle("is-active", r === winner));
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(setActive);
      }
    };

    // Initial + listeners
    setActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    // Respect users who prefer reduced motion (CSS already handles most)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      // Ensure everything visible without waiting for IO on very small viewports
      rows.forEach((r) => r.classList.add("is-visible"));
    }
  }

  // Run Journey when DOM is ready (and via bootInits for SPA)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initJourney);
  } else {
    initJourney();
  }

})();



// ================= FAQ ACCORDION =================
// Initialize FAQ accordion with proper cleanup to prevent duplicate listeners
function initFAQAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  if (!faqQuestions.length) return;

  faqQuestions.forEach(question => {
    const answerId = question.getAttribute('aria-controls');
    const answer = answerId ? document.getElementById(answerId) : null;
    if (answer) {
      answer.setAttribute('aria-hidden', 'true');
    }

    // Remove any existing click handlers by cloning the element
    const newQuestion = question.cloneNode(true);
    question.parentNode.replaceChild(newQuestion, question);

    // Add fresh click handler
    newQuestion.addEventListener('click', () => {
      const isExpanded = newQuestion.getAttribute('aria-expanded') === 'true';
      const currentAnswer = answerId ? document.getElementById(answerId) : null;

      // Close all other FAQs
      document.querySelectorAll('.faq-question').forEach(q => {
        if (q === newQuestion) return;
        q.setAttribute('aria-expanded', 'false');
        const otherAnswerId = q.getAttribute('aria-controls');
        const otherAnswer = otherAnswerId ? document.getElementById(otherAnswerId) : null;
        if (otherAnswer) {
          otherAnswer.setAttribute('aria-hidden', 'true');
        }
      });

      // Toggle current FAQ
      newQuestion.setAttribute('aria-expanded', String(!isExpanded));
      if (currentAnswer) {
        currentAnswer.setAttribute('aria-hidden', isExpanded ? 'true' : 'false');
      }
    });
  });
}

// Initialize on first load
initFAQAccordion();

// ================= PARALLAX SCROLL-ZOOM EFFECT =================
function initParallaxZoom() {
  const section = document.querySelector('#home-parallax');
  const image = document.querySelector('#home-parallax .parallax-image');

  if (!section || !image) {
    console.log('Parallax elements not found');
    return;
  }

  console.log('Parallax zoom initialized');

  function update() {
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionHeight = section.offsetHeight;

    // Calculate how much of the section is visible
    // When section enters from bottom: progress = 0
    // When section exits from top: progress = 1
    const scrolled = windowHeight - rect.top;
    const total = windowHeight + sectionHeight;
    let progress = scrolled / total;

    // Clamp between 0 and 1
    progress = Math.max(0, Math.min(1, progress));

    // Scale from 1.4 (zoomed in) to 1.0 (zoomed out)
    // Desktop: 1.4 → 1.0
    // Mobile: 1.3 → 1.0
    const isMobile = window.innerWidth <= 768;
    const startScale = isMobile ? 1.3 : 1.4;
    const endScale = 1.0;
    const scale = startScale - (progress * (startScale - endScale));

    // Apply the transform
    image.style.transform = `scale(${scale})`;
  }

  // Initial update
  update();

  // Listen to scroll events
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initParallaxZoom);
} else {
  initParallaxZoom();
}





// Skeleton loading removed - caused flash during scroll


// Mobile performance optimizations removed - caused laggy scrolling
