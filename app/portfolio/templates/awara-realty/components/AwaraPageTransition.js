'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

const awaraBase = '/portfolio/templates/awara-realty';
const transitionDuration = 0.62;
const coverDurationMs = transitionDuration * 1000;
const revealDurationMs = transitionDuration * 1000;
const labelHoldMs = 250;
const holdBeforeRevealMs = coverDurationMs + labelHoldMs;
const fallbackDurationMs = 2200;

const normalizeAwaraHref = (href) => {
  if (!href) return null;
  if (/^(mailto:|tel:|javascript:|#)/i.test(href)) return null;

  try {
    const url = new URL(href, window.location.origin);
    let path = url.pathname;

    // Strip .html
    path = path.replace(/\.html$/i, '');

    // Handle index
    if (path === `${awaraBase}/index`) path = awaraBase;

    // If the path isn't already under awaraBase, prepend it (handles relative links like "about.html")
    if (!path.startsWith(awaraBase)) {
      path = `${awaraBase}${path.startsWith('/') ? '' : '/'}${path.replace(/^\//, '')}`;
    }

    return `${path}${url.search}${url.hash}`;
  } catch {
    return null;
  }
};

const isAwaraInternal = (href) => Boolean(normalizeAwaraHref(href));

const formatLabelFromPath = (path) => {
  if (!path) return 'Awara Realty';
  const baseStripped = path.replace(awaraBase, '').replace(/^\/+/, '');
  if (!baseStripped) return 'Home';
  const segments = baseStripped.split('/').filter(Boolean);
  const last = segments[segments.length - 1] || '';
  const words = last.split('-').filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  return words.join(' ') || 'Awara Realty';
};

const shouldSkipTransition = (path) => {
  if (!path) return true;
  const lower = path.toLowerCase();
  // Skip transitions for listings, properties, blogs/articles
  if (lower.includes('/featured-properties')) return true;
  if (lower.includes('/properties/')) return true;
  if (lower.includes('/blog')) return true;
  return false;
};

export default function AwaraPageTransition({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [overlay, setOverlay] = useState({ active: false, phase: 'cover' });
  const [fallbackTimer, setFallbackTimer] = useState(null);
  const [pendingPath, setPendingPath] = useState(null);
  const [pendingLabel, setPendingLabel] = useState('Awara Realty');
  const [reduceMotion, setReduceMotion] = useState(false);
  const lastPathRef = useRef(pathname);
  const scrollResetAttempts = useRef([]);
  const lenisWasActive = useRef(false);
  const lastClickRef = useRef(0);

  const clearScrollResetTimers = () => {
    scrollResetAttempts.current.forEach((id) => clearTimeout(id));
    scrollResetAttempts.current = [];
  };

  const forceScrollTop = useCallback(() => {
    if (typeof window === 'undefined') return;
    clearScrollResetTimers();

    const perform = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      if (window.lenis && typeof window.lenis.scrollTo === 'function') {
        try {
          window.lenis.stop?.();
          window.lenis.scrollTo(0, { immediate: true });
        } catch (err) {
          // ignore lenis errors
        } finally {
          window.lenis.start?.();
        }
      }
    };

    perform();
    scrollResetAttempts.current.push(setTimeout(perform, 16));
    scrollResetAttempts.current.push(setTimeout(perform, 48));
    scrollResetAttempts.current.push(setTimeout(perform, 100));
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.history.scrollRestoration = 'manual';
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event) => setReduceMotion(event.matches);
    setReduceMotion(mq.matches);
    mq.addEventListener('change', handler);
    return () => {
      mq.removeEventListener('change', handler);
      clearScrollResetTimers();
    };
  }, []);

  const resetMobileMenu = () => {
    const overlayEl = document.querySelector('.mobile-menu-overlay');
    const navToggle = document.querySelector('.menu-toggle, .hamburger');
    document.body.classList.remove('menu-open');
    if (overlayEl) overlayEl.classList.remove('active');
    if (navToggle) {
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  };

  // Handle link interception for Awara internal links
  const handleClick = useCallback(
    (event) => {
      const link = event.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      const normalized = normalizeAwaraHref(href);
      if (!normalized) return;
      if (link.target === '_blank') return;

      if (reduceMotion) {
        // Respect reduced motion: let the browser handle navigation normally
        return;
      }

      const targetPath = normalized;

      if (shouldSkipTransition(targetPath)) {
        // Let listings/blog/article pages navigate without the slider
        return;
      }

      if (targetPath === pathname) return;
      const now = Date.now();
      if (now - lastClickRef.current < 220) {
        event.preventDefault();
        return;
      }
      lastClickRef.current = now;
      if (overlay.active) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      resetMobileMenu();
      setOverlay({ active: true, phase: 'cover' });
      document.body.classList.add('awara-transitioning');
      setPendingPath(targetPath);
      setPendingLabel(formatLabelFromPath(targetPath));
      if (window.lenis) {
        try {
          lenisWasActive.current = true;
          window.lenis.stop();
        } catch (err) {
          lenisWasActive.current = false;
        }
      } else {
        lenisWasActive.current = false;
      }
      forceScrollTop();

      // Navigate after cover is fully in place (prevents flash of new page during entry)
      const navTimer = setTimeout(() => {
        try {
          router.push(targetPath);
        } catch (err) {
          window.location.href = targetPath;
        }
      }, coverDurationMs + 30); // cover fully in, then swap page under the mask

      // Force navigation if router push is ignored (ensures we don't stay on the same page)
      const forceTimer = setTimeout(() => {
        const current = window.location.pathname + window.location.search + window.location.hash;
        if (current !== targetPath) window.location.assign(targetPath);
      }, coverDurationMs + 160);

      // Fallback: if anything stalls, clear overlay
      const fallback = setTimeout(() => {
        setOverlay({ active: false, phase: 'cover' });
        document.body.classList.remove('awara-transitioning');
        setPendingPath(null);
        setPendingLabel('Awara Realty');
        forceScrollTop();
        if (lenisWasActive.current && window.lenis && typeof window.lenis.start === 'function') {
          try {
            window.lenis.start();
          } catch (err) {
            // ignore
          } finally {
            lenisWasActive.current = false;
          }
        } else {
          lenisWasActive.current = false;
        }
      }, fallbackDurationMs);

      setFallbackTimer({ navTimer, forceTimer, fallback });
    },
    [overlay.active, pathname, router]
  );

  // Attach global click listener
  useEffect(() => {
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [handleClick]);

  // Clear any lingering transition state on route change (prevents stuck nav toggle)
  useEffect(() => {
    document.body.classList.remove('awara-transitioning');
  }, [pathname]);

  // Safety: clear transitioning class whenever overlay is inactive (prevents stuck nav toggle)
  useEffect(() => {
    if (!overlay.active) {
      document.body.classList.remove('awara-transitioning');
    }
  }, [overlay.active]);

  // Ensure we always land at the top after navigation (prevents inherited scroll positions)
  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    forceScrollTop();
  }, [pathname, forceScrollTop]);

  // Switch to reveal animation once the path changes
  useEffect(() => {
    if (!overlay.active) return;
    if (pendingPath && pathname !== pendingPath) return;

    const revealTimer = setTimeout(() => {
      setOverlay({ active: true, phase: 'reveal' });
    }, holdBeforeRevealMs);

    const timer = setTimeout(() => {
      setOverlay({ active: false, phase: 'cover' });
      document.body.classList.remove('awara-transitioning');
      resetMobileMenu();

      if (fallbackTimer?.navTimer) clearTimeout(fallbackTimer.navTimer);
      if (fallbackTimer?.forceTimer) clearTimeout(fallbackTimer.forceTimer);
      if (fallbackTimer?.fallback) clearTimeout(fallbackTimer.fallback);
      setFallbackTimer(null);
      setPendingPath(null);
      document.body.classList.remove('awara-transitioning');
      if (lenisWasActive.current && window.lenis && typeof window.lenis.start === 'function') {
        try {
          window.lenis.start();
        } catch (err) {
          // ignore
        } finally {
          lenisWasActive.current = false;
        }
      } else {
        lenisWasActive.current = false;
      }
    }, revealDurationMs + 50 + holdBeforeRevealMs);

    return () => {
      clearTimeout(timer);
      clearTimeout(revealTimer);
    };
  }, [pathname, overlay.active, pendingPath, fallbackTimer]);

  // Cleanup timers and body class on unmount
  useEffect(() => {
    return () => {
      if (fallbackTimer?.navTimer) clearTimeout(fallbackTimer.navTimer);
      if (fallbackTimer?.forceTimer) clearTimeout(fallbackTimer.forceTimer);
      if (fallbackTimer?.fallback) clearTimeout(fallbackTimer.fallback);
      document.body.classList.remove('awara-transitioning');
      clearScrollResetTimers();
    };
  }, [fallbackTimer]);

  return (
    <>
      <AnimatePresence mode="wait">
        {overlay.active && (
          <motion.div
            key="awara-transition"
            initial={{ x: '100%' }}
            animate={{ x: overlay.phase === 'cover' ? 0 : '-100%' }}
            exit={{ x: '-100%' }}
            transition={{ duration: transitionDuration, ease: [0.65, 0, 0.35, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'linear-gradient(135deg, #0b1911 0%, #11432b 45%, #0b1911 100%)',
              zIndex: 99999,
              overflow: 'hidden',
              pointerEvents: 'auto',
              willChange: 'transform'
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 20% 30%, rgba(212, 175, 55, 0.18), transparent 40%),' +
                  'radial-gradient(circle at 80% 60%, rgba(255, 255, 255, 0.07), transparent 35%)'
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                color: '#f5e6c4',
                letterSpacing: '10px',
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontFamily: "'Italiana', serif",
                textAlign: 'center'
              }}
              >
                AWARA REALTY
              </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              style={{
                position: 'absolute',
                top: '58%',
                left: '50%',
                transform: 'translateX(-50%)',
                color: 'rgba(245, 230, 196, 0.85)',
                fontSize: 'clamp(13px, 2.5vw, 16px)',
                letterSpacing: '2px',
                fontFamily: "'Manrope', sans-serif",
                textTransform: 'uppercase'
              }}
            >
              {`Navigating to ${pendingLabel}`}
            </motion.div>
            <motion.div
              initial={{ x: '40%' }}
              animate={{ x: '-140%' }}
              transition={{ duration: transitionDuration + 0.04, ease: [0.65, 0, 0.35, 1], delay: 0.025 }}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                right: '-15%',
                width: '34%',
                background: 'linear-gradient(90deg, rgba(212, 175, 55, 0.65), rgba(245, 230, 196, 0.12))',
                opacity: 0.8,
                willChange: 'transform'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <style jsx global>{`
        body.awara-transitioning .mobile-menu-overlay {
          opacity: 0 !important;
          visibility: hidden !important;
          transform: translateX(0) !important;
          pointer-events: none !important;
        }
        body.awara-transitioning .mobile-menu-overlay .mobile-menu-content {
          pointer-events: none !important;
        }
        body.awara-transitioning .menu-toggle,
        body.awara-transitioning .hamburger {
          pointer-events: none !important;
        }
        body.awara-transitioning {
          overflow: hidden !important;
        }
      `}</style>
      {children}
    </>
  );
}
