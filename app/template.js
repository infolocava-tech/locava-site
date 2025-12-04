"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RootTemplate({ children }) {
  const pathname = usePathname();

  // Prevent the browser from restoring scroll positions between SPA navigations
  useEffect(() => {
    if (typeof window === 'undefined' || !('scrollRestoration' in window.history)) return;

    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  useEffect(() => {
    // Standard scroll reset
    window.scrollTo(0, 0);

    // Reset Lenis if it exists
    const lenisInstance = (typeof window !== 'undefined')
      ? (window.lenis || (window.appleAnimations && window.appleAnimations.lenis))
      : null;

    if (lenisInstance) {
      try {
        lenisInstance.scrollTo(0, { immediate: true });
      } catch (error) {
        console.warn('Lenis scroll reset failed', error);
      }
    }

    // Mark template pages so loaders know to skip them
    const isTemplatePage = pathname.startsWith('/portfolio/templates/');
    document.body.classList.toggle("template-page", isTemplatePage);

    // Remove any leftover transition classes now that transitions are disabled
    document.body.classList.remove("page-transitioning", "page-loaded", "transition-ready", "transitions-ready");

    // Clear navigation flag so InitialLoader can decide correctly next time
    sessionStorage.removeItem('isClientSideNavigation');
  }, [pathname]);

  return <>{children}</>;
}
