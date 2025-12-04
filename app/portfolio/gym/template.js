"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function GymTemplate({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    // AGGRESSIVE TRANSITION DISABLING FOR GYM PAGES

    // Add gym-page class IMMEDIATELY
    document.body.classList.add("gym-page");
    document.body.style.visibility = 'visible';

    // Function to remove ALL transition elements
    const removeTransitionElements = () => {
      const selectors = [
        '.page-transition-overlay',
        '.initial-loading-screen',
        '.transition-panel',
        '.transition-text',
        '.transition-logo'
      ];

      selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          if (el) {
            el.style.display = 'none';
            el.style.visibility = 'hidden';
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
            el.style.transform = 'translateY(100%)';
            el.remove();
          }
        });
      });
    };

    // Remove immediately
    removeTransitionElements();

    // Remove again after a short delay (in case they're added dynamically)
    setTimeout(removeTransitionElements, 10);
    setTimeout(removeTransitionElements, 100);

    // Remove ALL Locava transition classes
    document.body.classList.remove("page-transitioning");
    document.body.classList.remove("page-loaded");
    document.body.classList.remove("page-loading");
    document.body.classList.add("transitions-ready");

    // Clear ALL Locava sessionStorage
    sessionStorage.removeItem('isClientSideNavigation');
    sessionStorage.removeItem('pageTransitionActive');

    // Disable Locava's link interceptor for ALL gym links
    const disableInterceptor = () => {
      const allLinks = document.querySelectorAll('a[href^="/portfolio/gym"]');
      allLinks.forEach(link => {
        link.setAttribute('data-no-intercept', 'true');

        // Remove any existing click handlers
        const newLink = link.cloneNode(true);
        link.parentNode?.replaceChild(newLink, link);
      });
    };

    disableInterceptor();
    setTimeout(disableInterceptor, 100);

    // Watch for any new transition elements being added
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // Element node
            const element = node;
            if (element.classList?.contains('page-transition-overlay') ||
                element.classList?.contains('initial-loading-screen') ||
                element.classList?.contains('transition-panel')) {
              element.remove();
            }
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return <>{children}</>;
}

