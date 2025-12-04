"use client";

import { useEffect } from "react";

export default function PortfolioCursor() {
  useEffect(() => {
    // Only enable on precise pointer + desktop widths
    const isDesktopPointer = () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches &&
      window.matchMedia("(min-width: 1025px)").matches;

    if (!isDesktopPointer()) {
      // Make sure any existing cursor is cleaned up if user resizes into desktop later
      return () => {};
    }

    let animationId = null;
    let isAnimating = false;
    let cursor = null;
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let isHovering = false;

    function initPortfolioCursor() {
      // Only initialize on portfolio page
      const portfolioSection = document.querySelector('.portfolio-grid-modern');
      if (!portfolioSection) {
        console.log('Portfolio cursor: .portfolio-grid-modern not found');
        return false;
      }

      // Remove existing cursor if it exists
      const existingCursor = document.querySelector('.portfolio-cursor');
      if (existingCursor) {
        existingCursor.remove();
      }

      // Create custom cursor element
      cursor = document.createElement('div');
      cursor.className = 'portfolio-cursor';
      cursor.innerHTML = '<span class="portfolio-cursor-text">View</span>';
      document.body.appendChild(cursor);

      // Track mouse position
      const handleMouseMove = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      };
      document.addEventListener('mousemove', handleMouseMove);

      // Smooth cursor follow animation - only when hovering
      function animateCursor() {
        if (isHovering && cursor && cursor.parentNode) {
          const speed = 0.2;
          cursorX += (mouseX - cursorX) * speed;
          cursorY += (mouseY - cursorY) * speed;

          cursor.style.left = cursorX + 'px';
          cursor.style.top = cursorY + 'px';
        }

        if (isAnimating) {
          animationId = requestAnimationFrame(animateCursor);
        }
      }

      // Start animation
      isAnimating = true;
      animateCursor();

      // Show circle ONLY when hovering over portfolio cards
      const portfolioCards = document.querySelectorAll('.portfolio-card');
      portfolioCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          isHovering = true;
          cursorX = mouseX;
          cursorY = mouseY;
          cursor.classList.add('hovering');
        });

        card.addEventListener('mouseleave', () => {
          isHovering = false;
          cursor.classList.remove('hovering');
        });
      });

      console.log('Portfolio cursor initialized successfully');
      return true;
    }

    // Robust initialization with retries
    function tryInitialize(attempts = 0) {
      const maxAttempts = 20;
      const success = initPortfolioCursor();
      
      if (!success && attempts < maxAttempts) {
        setTimeout(() => tryInitialize(attempts + 1), 100);
      }
    }

    // Start initialization
    tryInitialize();

    // Watch for viewport changes (e.g., resize to mobile) and tear down if needed
    const handleResize = () => {
      if (!isDesktopPointer()) {
        isAnimating = false;
        if (animationId) cancelAnimationFrame(animationId);
        const existingCursor = document.querySelector('.portfolio-cursor');
        if (existingCursor) existingCursor.remove();
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Handle page visibility changes (laptop sleep/wake)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isAnimating = false;
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      } else {
        if (!isAnimating && cursor) {
          isAnimating = true;
          function animateCursor() {
            if (isHovering && cursor && cursor.parentNode) {
              const speed = 0.2;
              cursorX += (mouseX - cursorX) * speed;
              cursorY += (mouseY - cursorY) * speed;
              cursor.style.left = cursorX + 'px';
              cursor.style.top = cursorY + 'px';
            }
            if (isAnimating) {
              animationId = requestAnimationFrame(animateCursor);
            }
          }
          animateCursor();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup on unmount
    return () => {
      isAnimating = false;
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      if (cursor && cursor.parentNode) {
        cursor.remove();
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return null;
}
