// Property Detail Page JavaScript
(function() {
  'use strict';

  // Prevent script from running multiple times
  if (window.awaraPropertyDetailScriptLoaded) return;
  window.awaraPropertyDetailScriptLoaded = true;

  const galleryImageSets = {
    default: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=90',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=90',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=90',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&q=90',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1920&q=90',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=90'
    ],
    "property-1": [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1920&q=90',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=90',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=90',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&q=90',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1920&q=90',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=90'
    ],
    "property-2": [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1920&q=90',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1920&q=90',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=90',
      'https://images.unsplash.com/photo-1484156818044-c040038b0710?w=1920&q=90',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1920&q=90',
      'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1920&q=90',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=90'
    ],
    "property-3": [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1920&q=90',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1920&q=90',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=90',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1920&q=90',
      'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1920&q=90',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=90'
    ],
    "property-4": [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1920&q=90',
      'https://images.unsplash.com/photo-1520256862855-398228c41684?w=1920&q=90',
      'https://images.unsplash.com/photo-1484156818044-c040038b0710?w=1920&q=90',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1920&q=90',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1920&q=90',
      'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1920&q=90',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=90'
    ],
    "property-5": [
      'https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1920&q=90',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1920&q=90',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1920&q=90',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=90',
      'https://images.unsplash.com/photo-1484156818044-c040038b0710?w=1920&q=90',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1920&q=90',
      'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1920&q=90'
    ],
    "property-6": [
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=1920&q=90',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=90',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1920&q=90',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1920&q=90',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=90',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1920&q=90',
      'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1920&q=90'
    ]
  };

  let galleryImages = galleryImageSets.default;
  let currentImageIndex = 0;

  document.addEventListener('DOMContentLoaded', function() {
    const slugMatch = window.location.pathname.match(/property-\d+/);
    if (slugMatch && galleryImageSets[slugMatch[0]]) {
      galleryImages = galleryImageSets[slugMatch[0]];
    }

    // Keep stat values stable without redefining native properties
    setTimeout(function() {
      const statValues = document.querySelectorAll('.awara-stat-value');
      statValues.forEach(function(stat) {
        const originalText = stat.textContent;
        stat.dataset.originalValue = originalText;

        // Restore original value if anything tries to change it
        const observer = new MutationObserver(function() {
          if (stat.textContent !== originalText) {
            stat.textContent = originalText;
          }
        });

        observer.observe(stat, {
          characterData: true,
          childList: true,
          subtree: true
        });
      });
    }, 100);


    // Gallery Modal Elements
    const galleryModal = document.getElementById('galleryModal');
    const openGalleryBtn = document.getElementById('openGalleryBtn');
    const closeGalleryBtn = document.getElementById('closeGalleryBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const modalImage = document.getElementById('modalImage');
    const imageCounter = document.getElementById('imageCounter');

    // Open Gallery Modal
    if (openGalleryBtn) {
        openGalleryBtn.addEventListener('click', function() {
            currentImageIndex = 0;
            openModal();
        });
    }

    // Close Gallery Modal
    if (closeGalleryBtn) {
        closeGalleryBtn.addEventListener('click', closeModal);
    }

    // Close on background click
    if (galleryModal) {
        galleryModal.addEventListener('click', function(e) {
            if (e.target === galleryModal) {
                closeModal();
            }
        });
    }

    // Previous Image (move backward)
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
            updateModalImage();
        });
    }

    // Next Image (move forward)
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
            updateModalImage();
        });
    }

    // Keyboard Navigation
    document.addEventListener('keydown', function(e) {
        if (galleryModal && galleryModal.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
                updateModalImage();
            } else if (e.key === 'ArrowRight') {
                currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
                updateModalImage();
            } else if (e.key === 'Escape') {
                closeModal();
            }
        }
    });

    // Functions
    function openModal() {
        if (!galleryModal) return;
        galleryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateModalImage();
    }

    function closeModal() {
        if (!galleryModal) return;
        galleryModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateModalImage() {
        if (!modalImage) return;
        modalImage.src = galleryImages[currentImageIndex];
        if (imageCounter) {
          imageCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
        }
    }

    // Tab Functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const tabContent = document.getElementById(tabName);
            if (tabContent) {
              tabContent.classList.add('active');
            }
        });
    });

  });

})(); // End of IIFE
