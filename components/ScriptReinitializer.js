"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScriptReinitializer() {
  const pathname = usePathname();

  useEffect(() => {
    // Let portfolio templates manage their own scripts/styles
    if (pathname?.startsWith("/portfolio/templates/")) {
      return;
    }

    const timeouts = [];

    // Force re-execution of scripts.js initialization
    const reinitializeScripts = () => {
      try {
        if (typeof window.initializeArqosNav === 'function') {
          window.initializeArqosNav();
        }

        if (typeof window.initPortfolioCursor === 'function') {
          window.initPortfolioCursor();
        }

        if (typeof window.reinitializeLocavaUI === 'function') {
          window.reinitializeLocavaUI();
        } else if (typeof window.bootInits === 'function') {
          window.bootInits();
        }

        // Also dispatch DOMContentLoaded to trigger any listeners
        const event = new Event('DOMContentLoaded', {
          bubbles: true,
          cancelable: true
        });
        document.dispatchEvent(event);
      } catch (error) {
        console.error('ScriptReinitializer: Error during script reinitialization:', error);
      }
    };

    // Wait for DOM to be fully ready, then reinitialize
    // Use multiple delays to ensure everything is loaded
    [50, 200, 500, 900].forEach((delay) => {
      timeouts.push(setTimeout(reinitializeScripts, delay));
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [pathname]);

  return null;
}
