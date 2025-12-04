"use client";

import Script from "next/script";
import { useEffect } from "react";

// Shared assets for all gym pages (client component)
export function GymAssets() {
  useEffect(() => {
    // Initialize loader after component mounts
    if (typeof window !== 'undefined' && window.initGymLoader) {
      window.initGymLoader();
    }

    // Re-initialize navigation and other scripts
    const reinitTimer = setTimeout(() => {
      if (typeof window !== 'undefined' && window.reinitApexGym) {
        window.reinitApexGym();
        console.log('APEX: Scripts re-initialized');
      }
    }, 200);

    return () => clearTimeout(reinitTimer);
  }, []);

  return (
    <>
      {/* Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800;900&family=Montserrat:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
      />

      {/* AOS Animation */}
      <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />

      {/* Custom CSS */}
      <link rel="stylesheet" href="/portfolio/gym/css/modern-style.css" />
      <link rel="stylesheet" href="/portfolio/gym/css/gym-loader.css" />
      <link rel="stylesheet" href="/portfolio/gym/css/apex-polish.css" />

      {/* APEX Loader HTML - Shows ONLY on initial page load */}
      <div className="gym-loader" id="gymLoader" suppressHydrationWarning>
        <div className="loader-bg-pulse"></div>
        <div className="loader-particles">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="particle"></div>
          ))}
        </div>
        <div className="loader-content">
          <div className="loader-logo">
            <div className="loader-ring loader-ring-1"></div>
            <div className="loader-ring loader-ring-2"></div>
            <div className="loader-ring loader-ring-3"></div>
            <div className="loader-logo-text">
              <h1 className="loader-apex">APEX</h1>
              <p className="loader-subtitle">Elite Fitness</p>
            </div>
          </div>
          <div className="loader-progress">
            <div className="loader-progress-bar"></div>
          </div>
          <p className="loader-text">Loading Experience</p>
        </div>
      </div>

      {/* Disable Transitions Script - MUST RUN FIRST */}
      <Script id="disable-transitions" strategy="beforeInteractive">
        {`
          // IMMEDIATELY disable all Locava transitions on gym pages
          (function() {
            // Add gym-page class immediately
            document.documentElement.classList.add('gym-page');
            document.body.classList.add('gym-page');

            // Make body visible
            document.body.style.visibility = 'visible';

            // Remove transition elements immediately
            function removeTransitions() {
              const selectors = [
                '.page-transition-overlay',
                '.initial-loading-screen',
                '.transition-panel',
                '.transition-text',
                '.transition-logo'
              ];

              selectors.forEach(function(selector) {
                var elements = document.querySelectorAll(selector);
                elements.forEach(function(el) {
                  if (el && el.parentNode) {
                    el.parentNode.removeChild(el);
                  }
                });
              });
            }

            // Run immediately
            removeTransitions();

            // Run on DOMContentLoaded
            if (document.readyState === 'loading') {
              document.addEventListener('DOMContentLoaded', removeTransitions);
            }

            // Run periodically for the first second
            setTimeout(removeTransitions, 10);
            setTimeout(removeTransitions, 50);
            setTimeout(removeTransitions, 100);
            setTimeout(removeTransitions, 200);
            setTimeout(removeTransitions, 500);
            setTimeout(removeTransitions, 1000);
          })();
        `}
      </Script>

      {/* Scripts */}
      <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" strategy="afterInteractive" />
      <Script src="/portfolio/gym/js/gym-loader.js" strategy="afterInteractive" />
      <Script src="/portfolio/gym/js/modern-script.js" strategy="afterInteractive" />
      <Script src="/portfolio/gym/js/apex-enhancements.js" strategy="afterInteractive" />
    </>
  );
}

