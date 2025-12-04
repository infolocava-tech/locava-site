// AWARA REALTY - LINK HANDLER FOR NEXT.JS
// Converts .html links to Next.js routes without page transitions

(function() {
  'use strict';

  console.log('🏠 Awara Link Handler Loading...');

  // Force scroll to top
  function forceScrollToTop() {
    // Immediate scroll reset
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Reset Lenis if available
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      try {
        window.lenis.scrollTo(0, { immediate: true, force: true });
      } catch (err) {
        console.warn('Lenis scroll reset failed:', err);
      }
    }

    // Multiple fallback attempts
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 0);

    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 10);

    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 50);
  }

  // Convert .html link to Next.js route
  function convertToNextRoute(href) {
    if (!href) return href;

    // Base path for awara-realty
    const basePath = '/portfolio/templates/awara-realty';

    // Handle different link patterns for home page
    if (href === 'index.html' || href === './index.html' || href === '#' || href === 'index') {
      return basePath;
    }

    // Remove .html extension and handle paths
    let route = href.replace('.html', '');

    // Handle relative paths
    if (route.startsWith('./')) {
      route = route.substring(2);
    }

    // Check again if it's 'index' after processing
    if (route === 'index') {
      return basePath;
    }

    // Handle paths that start with /
    if (route.startsWith('/')) {
      // If it's already an awara path, normalize /index to base
      if (route === `${basePath}/index`) {
        return basePath;
      }
      if (route.startsWith(basePath)) {
        return route;
      }
      // Otherwise, prepend base path
      route = `${basePath}${route}`;
    } else {
      // Relative path - add base path
      route = `${basePath}/${route}`;
    }

    return route;
  }

  // Check if link is internal awara link
  function isAwaraLink(href) {
    if (!href) return false;
    if (href === '#') return true; // Treat # as home link
    if (href.startsWith('#') && href.length > 1) return false; // Skip anchor links
    if (href.startsWith('mailto:')) return false;
    if (href.startsWith('tel:')) return false;
    if (href.startsWith('http://') && !href.includes('localhost')) return false;
    if (href.startsWith('https://') && !href.includes('localhost')) return false;

    // Check if it's an .html link or awara path
    return href.endsWith('.html') ||
           href.includes('/portfolio/templates/awara-realty');
  }

  // Handle link clicks
  function handleLinkClick(e) {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    // Skip external links
    if (link.target === '_blank') return;

    // Check if it's an awara link
    if (isAwaraLink(href)) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') {
        e.stopImmediatePropagation();
      }

      const nextRoute = convertToNextRoute(href);
      console.log('🔗 Awara link clicked:', href, '→', nextRoute);

      // Force scroll to top before navigation
      forceScrollToTop();

      // Navigate using window.location for full page reload (ensures clean state)
      window.location.assign(nextRoute);
    }
  }

  // Initialize link handler
  function init() {
    // Force scroll to top on page load
    forceScrollToTop();

    // Remove any existing handler
    document.removeEventListener('click', handleLinkClick, true);

    // Attach new handler with capture phase
    document.addEventListener('click', handleLinkClick, true);

    console.log('✅ Awara Link Handler Ready');
  }

  // Start when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-initialize on page show (for back/forward navigation)
  window.addEventListener('pageshow', function() {
    forceScrollToTop();
    init();
  });

  // Reset scroll on popstate (browser back/forward)
  window.addEventListener('popstate', function() {
    forceScrollToTop();
  });

})();
