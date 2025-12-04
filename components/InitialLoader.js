"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function InitialLoader() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const loadingScreen = document.querySelector('.initial-loading-screen');

      if (!loadingScreen) {
        console.warn('InitialLoader: loading screen element not found');
        return;
      }

      // Failsafe: if anything stalls, hide the loader after a few seconds
      const loaderFailsafe = setTimeout(() => {
        try {
          loadingScreen.classList.add('hide');
          setTimeout(() => {
            loadingScreen.style.display = 'none';
          }, 700);
        } catch (error) {
          console.error('InitialLoader: Failsafe error:', error);
          loadingScreen.style.display = 'none';
        }
      }, 3800);

    // Skip loading screen for portfolio template pages
    const isTemplatePage = pathname.startsWith('/portfolio/templates/');
    if (isTemplatePage) {
      loadingScreen.style.display = 'none';
      clearTimeout(loaderFailsafe);
      return;
    }

    // ALWAYS show loading screen - it's visible by default in CSS
    // We only hide it if this is client-side navigation (not a page load)

    // Check if we came from client-side navigation (LinkInterceptor sets this flag)
    const isClientSideNav = sessionStorage.getItem('isClientSideNavigation') === 'true';

    if (isClientSideNav) {
      // This was client-side navigation (clicking links) - skip loading screen
      loadingScreen.style.display = 'none';
      // Clear the flag
      sessionStorage.removeItem('isClientSideNavigation');
      return;
    }

    // This is a real page load (typing URL, refresh, bookmark, external link)
    // Show the loading screen
    loadingScreen.style.display = 'flex';
    loadingScreen.classList.remove('hide');

    // Mark that we've navigated (for template.js)
    sessionStorage.setItem('hasNavigated', 'true');

    // Array of "Hello" in different languages (10 languages)
    const greetings = [
      'Hello',      // English
      'Bonjour',    // French
      'Hola',       // Spanish
      'Ciao',       // Italian
      'Olá',        // Portuguese
      'Hallo',      // German
      'سلام',       // Persian/Farsi (Iranian)
      'Привет',     // Russian
      'こんにちは',   // Japanese
      'Hello'       // Back to English
    ];

    const loadingText = document.querySelector('.loading-text');

    if (!loadingText || !loadingScreen) return;

    let currentIndex = 0;
    let interval;
    let animationComplete = false;
    let heroImageLoaded = false;

    // Preload hero image (laptop-showing-locava.webp from home page)
    const heroImage = new Image();
    heroImage.src = '/images/laptop-showing-locava.webp';

    heroImage.onload = () => {
      heroImageLoaded = true;
      checkIfReadyToHide();
    };

    heroImage.onerror = () => {
      // If image fails to load, continue anyway after animation
      heroImageLoaded = true;
      checkIfReadyToHide();
    };

    // Function to check if we can hide the loading screen
    const checkIfReadyToHide = () => {
      // Only hide when BOTH animation is complete AND hero image is loaded
      if (animationComplete && heroImageLoaded) {
        // Keep the final "Hello" visible and slide it up with the screen
        loadingScreen.classList.add('hide');

        // Remove loading screen after animation (0.7s exit)
        setTimeout(() => {
          loadingScreen.style.display = 'none';
          // Reset the text for next time
          loadingText.classList.remove('visible', 'final');
          loadingText.style.opacity = '';
        }, 700);
      }
    };

    // Function to update text
    const updateText = () => {
      loadingText.textContent = greetings[currentIndex];
      loadingText.classList.add('visible');

      // Check if we're at the last greeting
      if (currentIndex === greetings.length - 1) {
        // Final "Hello" - stay visible
        loadingText.classList.add('final');
        if (interval) clearInterval(interval);

        // Wait on final "Hello" before hiding
        setTimeout(() => {
          animationComplete = true;
          checkIfReadyToHide();
        }, 400); // Pause on final "Hello"
      } else {
        // Determine timing based on position
        let visibleDuration, nextInterval;
        if (currentIndex === 0) {
          // First "Hello" - stay longer
          visibleDuration = 250;
          nextInterval = 380; // Longer total time for first word
        } else {
          // Middle languages - faster
          visibleDuration = 100;
          nextInterval = 170; // Faster for middle languages
        }

        // Fade out smoothly
        setTimeout(() => {
          loadingText.classList.remove('visible');
        }, visibleDuration);

        // Schedule next word with appropriate timing
        if (interval) clearInterval(interval);
        setTimeout(() => {
          currentIndex++;
          if (currentIndex < greetings.length) {
            updateText();
          }
        }, nextInterval);
      }
    };

    // Start the animation after a brief delay
    setTimeout(() => {
      updateText();
    }, 300);

      return () => {
        clearTimeout(loaderFailsafe);
      };
    } catch (error) {
      console.error('InitialLoader: Unexpected error:', error);
      // Ensure screen is hidden even if there's an error
      const loadingScreen = document.querySelector('.initial-loading-screen');
      if (loadingScreen) {
        loadingScreen.style.display = 'none';
      }
    }
  }, [pathname]);

  return null;
}
