'use client';

import { useEffect } from 'react';

export default function AwaraCursor() {
    useEffect(() => {
        // Only run on fine pointer devices (mouse) and not touch
        const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

        if (!isFinePointer || isTouch) return;

        const cursor = document.createElement('div');
        cursor.className = 'awara-view-cursor';
        cursor.innerHTML = '<span>View</span>';
        document.body.appendChild(cursor);

        const moveCursor = (event) => {
            cursor.style.left = `${event.clientX}px`;
            cursor.style.top = `${event.clientY}px`;
        };

        const showCursor = (event) => {
            moveCursor(event);
            cursor.classList.add('active');
        };

        const hideCursor = () => {
            cursor.classList.remove('active');
        };

        // Selectors for elements that should trigger the cursor
        const selector = '.listing-image-wrapper, .property-image-new, .blogs-grid .blog-card img, .blog-image-wrapper';

        const addListeners = (element) => {
            element.addEventListener('mouseenter', showCursor);
            element.addEventListener('mousemove', moveCursor);
            element.addEventListener('mouseleave', hideCursor);
        };

        const removeListeners = (element) => {
            element.removeEventListener('mouseenter', showCursor);
            element.removeEventListener('mousemove', moveCursor);
            element.removeEventListener('mouseleave', hideCursor);
        };

        // Initial attach
        const targets = document.querySelectorAll(selector);
        targets.forEach(addListeners);

        // Mutation observer to handle dynamically added content (if any)
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1) { // Element node
                        if (node.matches && node.matches(selector)) {
                            addListeners(node);
                        }
                        // Also check children
                        node.querySelectorAll && node.querySelectorAll(selector).forEach(addListeners);
                    }
                });
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });

        // Global mouseleave to hide cursor when leaving window
        document.addEventListener('mouseleave', hideCursor);

        return () => {
            // Cleanup
            observer.disconnect();
            document.removeEventListener('mouseleave', hideCursor);
            targets.forEach(removeListeners);

            // Also cleanup any dynamically added listeners (harder to track individually, 
            // but removing the cursor element effectively stops the visual effect)
            if (cursor.parentNode) {
                cursor.parentNode.removeChild(cursor);
            }
        };
    }, []); // Empty dependency array ensures this runs once on mount

    return null; // This component renders nothing to the React tree, it just manages the DOM cursor
}
