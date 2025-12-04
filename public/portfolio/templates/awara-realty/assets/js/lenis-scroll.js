(function initLenis() {
    // Prevent script from running multiple times
    if (window.awaraLenisScriptLoaded) return;
    window.awaraLenisScriptLoaded = true;

    // Check if device is mobile (screen width <= 768px)
    const isMobile = window.innerWidth <= 768;

    // Disable Lenis on mobile devices for better performance
    if (isMobile) {
        console.log('Lenis disabled on mobile for better performance. Using native scroll.');
        window.lenis = null;
        return;
    }

    if (typeof Lenis === 'undefined') {
        console.warn('Lenis library not found. Smooth scrolling disabled.');
        window.lenis = null;
        return;
    }

    const lenis = new Lenis({
        lerp: 0.18,
        smoothWheel: true,
        smoothTouch: false,  // Disabled for better touch device performance
        syncTouch: false,    // Disabled for better touch device performance
        wheelMultiplier: 1.1,
        touchMultiplier: 1.0,
        normalizeWheel: true,
    });

    // Expose instance for other scripts (navbar behaviour, parallax, etc.)
    window.lenis = lenis;
    window.dispatchEvent(new CustomEvent('lenisReady', { detail: lenis }));

    const hasScrollTrigger = typeof ScrollTrigger !== 'undefined';

    lenis.on('scroll', () => {
        if (hasScrollTrigger) {
            ScrollTrigger.update();
        }
    });

    if (hasScrollTrigger) {
        ScrollTrigger.addEventListener('refresh', () => lenis.update());
    }

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Handle window resize - destroy Lenis if resized to mobile
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const nowMobile = window.innerWidth <= 768;
            if (nowMobile && window.lenis) {
                console.log('Switched to mobile view - destroying Lenis');
                lenis.destroy();
                window.lenis = null;
            }
        }, 250);
    });
})();
