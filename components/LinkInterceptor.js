"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const INTERNAL_EXT = [".html", ".htm", ""];

const normalizePath = (href) => {
  try {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return null;
    let path = url.pathname;
    INTERNAL_EXT.forEach((ext) => {
      if (ext && path.endsWith(ext)) {
        path = path.slice(0, -ext.length);
      }
    });
    if (path === "" || path === "/index") path = "/";
    return `${path}${url.search || ""}${url.hash || ""}`;
  } catch {
    return null;
  }
};

export default function LinkInterceptor() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Skip interception for portfolio templates to let their own link handlers run
    if (pathname?.startsWith("/portfolio/templates/")) {
      return;
    }

    const handler = (event) => {
      const anchor = event.target.closest("a[href]");
      if (!anchor) return;

      // respect new tab / download / external
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.getAttribute("rel")?.includes("noopener") ||
        anchor.getAttribute("rel")?.includes("noreferrer")
      ) {
        return;
      }

      const href = anchor.getAttribute("href");
      const path = normalizePath(href);
      if (!path) return;

      // Skip if link has data-no-intercept attribute
      if (anchor.hasAttribute('data-no-intercept')) {
        return;
      }

      // skip hash links and mail/tel
      if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      event.preventDefault();

      // Mark this as client-side navigation so the initial loader can skip
      sessionStorage.setItem('isClientSideNavigation', 'true');

      const resetScroll = () => {
        try {
          // Aggressively reset scroll position using all available methods
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;

          // Reset Lenis if available
          const lenisInstance = window.lenis || (window.appleAnimations && window.appleAnimations.lenis);
          if (lenisInstance && typeof lenisInstance.scrollTo === 'function') {
            try {
              lenisInstance.scrollTo(0, { immediate: true, force: true, lock: true });
            } catch (error) {
              console.warn('Lenis scroll reset failed during navigation', error);
            }
          }

          // Force scroll again with instant behavior (if supported)
          if ('scrollBehavior' in document.documentElement.style) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          } else {
            window.scrollTo(0, 0);
          }

          // Additional safety: scroll all scrollable parents
          const scrollableParents = document.querySelectorAll('[data-scroll-container]');
          scrollableParents.forEach(parent => {
            parent.scrollTop = 0;
          });
        } catch (error) {
          console.error('Error during scroll reset:', error);
          // Fallback to basic scroll reset
          window.scrollTo(0, 0);
        }
      };

      // If clicking on the current page just scroll to top
      const currentPathWithSearch = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (path === currentPathWithSearch) {
        resetScroll();
        return;
      }

      // Reset scroll BEFORE navigation to prevent flash
      resetScroll();

      // Navigate to new page
      router.push(path);

      // Reset scroll again after a brief delay to ensure it takes effect
      setTimeout(resetScroll, 0);
      requestAnimationFrame(resetScroll);
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [router, pathname]);

  return null;
}
