/**
 * APEX Gym Loading Screen - DISABLED
 * No loading animations - instant page display
 */

(function() {
    'use strict';

    // Hide loader immediately - no animations
    function hideLoader() {
        const loader = document.getElementById('gymLoader');
        if (loader) {
            loader.classList.add('hidden');
            loader.style.display = 'none';
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
            loader.style.pointerEvents = 'none';

            // Remove from DOM
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }
    }

    // Initialize - always hide loader
    function init() {
        hideLoader();
    }

    // Expose init function globally
    window.initGymLoader = function() {
        init();
    };

    // Auto-initialize immediately
    init();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    }

    // Expose function for manual control
    window.gymLoader = {
        hideLoader: hideLoader
    };
})();

