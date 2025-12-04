// ============================================
// SIMPLE PAGE TRANSITIONS
// Clean wipe from bottom to top
// ============================================

class PageTransitions {
    constructor() {
        this.isTransitioning = false;
        this.init();
    }

    init() {
        // Create transition overlay
        this.createOverlay();

        // Check if we just navigated from another page
        const isFromTransition = sessionStorage.getItem('pageTransitioning');

        if (isFromTransition) {
            // Continue the exit animation on the new page
            sessionStorage.removeItem('pageTransitioning');

            // Mark as transitioning in (shows content immediately)
            document.body.classList.add('page-transitioning-in');

            // Immediately start the exit animation (slider already covering screen)
            // As slider moves up, it reveals the page content underneath
            this.overlay.classList.add('active');

            // Mark as loaded after a tiny delay
            setTimeout(() => {
                document.body.classList.add('page-loaded');
                document.body.classList.remove('page-transitioning-in');
            }, 50);

            // Remove overlay after exit animation completes
            setTimeout(() => {
                this.overlay.classList.remove('active');
            }, 850);
        } else {
            // First load - show page normally
            document.body.classList.add('page-loaded');
        }

        // Intercept all internal links
        this.interceptLinks();
    }

    createOverlay() {
        // Create single wipe panel
        const overlay = document.createElement('div');
        overlay.className = 'page-transition-overlay';
        overlay.innerHTML = `
            <div class="transition-panel transition-panel-1"></div>
            <div class="transition-loader">
                <div class="loader-icon">
                    <i class="fas fa-dumbbell"></i>
                </div>
                <div class="loader-text">APEX</div>
            </div>
        `;
        document.body.appendChild(overlay);
        this.overlay = overlay;
    }

    animatePageOut(url) {
        if (this.isTransitioning) return;
        this.isTransitioning = true;

        // Mark that we're transitioning
        sessionStorage.setItem('pageTransitioning', 'true');

        // Start slide-in animation (bottom to middle)
        this.overlay.classList.add('slide-in');

        // Navigate when panel covers the screen
        setTimeout(() => {
            window.location.href = url;
        }, 650);
    }

    interceptLinks() {
        // Get all internal links
        const links = document.querySelectorAll('a[href]');
        
        links.forEach(link => {
            const href = link.getAttribute('href');
            
            // Check if it's an internal link (not external, not anchor, not mailto/tel)
            if (href && 
                !href.startsWith('http') && 
                !href.startsWith('#') && 
                !href.startsWith('mailto:') && 
                !href.startsWith('tel:') &&
                href.endsWith('.html')) {
                
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    // Don't transition if it's the current page
                    const currentPage = window.location.pathname.split('/').pop();
                    const targetPage = href.split('/').pop();
                    
                    if (currentPage === targetPage) {
                        return;
                    }
                    
                    this.animatePageOut(href);
                });
            }
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PageTransitions();
    });
} else {
    new PageTransitions();
}

