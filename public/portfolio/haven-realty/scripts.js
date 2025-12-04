// ===================================
// Haven Realty - Premium JavaScript
// World-Class Interactions & Animations
// ===================================

// ===== Utility Functions =====
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// ===== Mobile Menu Toggle =====
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (mobileMenuToggle && navMenu) {
    const closeMenu = () => {
      mobileMenuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileMenuToggle.setAttribute('aria-label', 'Open navigation');
      document.body.classList.remove('nav-open');
    };

    mobileMenuToggle.addEventListener('click', function() {
      const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      mobileMenuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      document.body.classList.toggle('nav-open', !expanded);
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navMenu.contains(event.target);
      const isClickOnToggle = mobileMenuToggle.contains(event.target);
      
      if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
      }
    });
  }
});

// ===== Property Filters =====
document.addEventListener('DOMContentLoaded', function() {
  const filterBtn = document.querySelector('.filter-btn');
  const resetBtn = document.querySelector('.reset-btn');
  const filterType = document.getElementById('filter-type');
  const filterPrice = document.getElementById('filter-price');
  const filterBeds = document.getElementById('filter-beds');
  const propertyCards = document.querySelectorAll('.property-card');
  
  if (filterBtn && propertyCards.length > 0) {
    // Apply Filters
    filterBtn.addEventListener('click', function() {
      const selectedType = filterType ? filterType.value : 'all';
      const selectedPrice = filterPrice ? filterPrice.value : 'all';
      const selectedBeds = filterBeds ? filterBeds.value : 'all';
      
      propertyCards.forEach(card => {
        const cardType = card.getAttribute('data-type');
        const cardPrice = parseInt(card.getAttribute('data-price'));
        const cardBeds = parseInt(card.getAttribute('data-beds'));
        
        let showCard = true;
        
        // Type filter
        if (selectedType !== 'all' && cardType !== selectedType) {
          showCard = false;
        }
        
        // Price filter
        if (selectedPrice !== 'all') {
          if (selectedPrice === '0-750000' && cardPrice >= 750000) {
            showCard = false;
          } else if (selectedPrice === '750000-1250000' && (cardPrice < 750000 || cardPrice >= 1250000)) {
            showCard = false;
          } else if (selectedPrice === '1250000-2000000' && (cardPrice < 1250000 || cardPrice >= 2000000)) {
            showCard = false;
          } else if (selectedPrice === '2000000-3000000' && (cardPrice < 2000000 || cardPrice >= 3000000)) {
            showCard = false;
          } else if (selectedPrice === '3000000+' && cardPrice < 3000000) {
            showCard = false;
          }
        }
        
        // Beds filter
        if (selectedBeds !== 'all' && cardBeds < parseInt(selectedBeds)) {
          showCard = false;
        }
        
        // Show/hide card with animation
        if (showCard) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
    
    // Reset Filters
    if (resetBtn) {
      resetBtn.addEventListener('click', function() {
        if (filterType) filterType.value = 'all';
        if (filterPrice) filterPrice.value = 'all';
        if (filterBeds) filterBeds.value = 'all';
        
        propertyCards.forEach(card => {
          card.style.display = 'block';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      });
    }
  }
});

// ===== Contact Form Handling =====
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');
  
  if (contactForm && formSuccess && formError) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = {
        firstName: formData.get('first-name'),
        lastName: formData.get('last-name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        interest: formData.get('interest'),
        message: formData.get('message')
      };
      
      // Hide previous messages
      formSuccess.style.display = 'none';
      formError.style.display = 'none';
      
      // Simulate form submission (replace with actual API call)
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Show success message
        formSuccess.style.display = 'block';
        contactForm.reset();
        
        // Scroll to success message
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
        
        console.log('Form submitted:', data);
      } catch (error) {
        // Show error message
        formError.style.display = 'block';
        
        // Scroll to error message
        formError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        console.error('Form submission error:', error);
      }
    });
  }
});

// ===== Search Bar Functionality =====
document.addEventListener('DOMContentLoaded', function() {
  const searchBtn = document.querySelector('.search-btn');
  
  if (searchBtn) {
    searchBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      const location = document.getElementById('location');
      const propertyType = document.getElementById('property-type');
      const priceRange = document.getElementById('price-range');
      
      const searchData = {
        location: location ? location.value : '',
        propertyType: propertyType ? propertyType.value : '',
        priceRange: priceRange ? priceRange.value : ''
      };
      
      console.log('Search initiated:', searchData);
      
      // Redirect to properties page with search parameters
      const params = new URLSearchParams();
      if (searchData.location) params.append('location', searchData.location);
      if (searchData.propertyType) params.append('type', searchData.propertyType);
      if (searchData.priceRange) params.append('price', searchData.priceRange);
      
      window.location.href = `properties.html?${params.toString()}`;
    });
  }
});

// ===== Smooth Scroll for Anchor Links =====
document.addEventListener('DOMContentLoaded', function() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});

// ===== Navbar Scroll Effect =====
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('.navbar');
  
  if (navbar) {
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
      } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
      }
      
      lastScroll = currentScroll;
    });
  }
});

// ===== Lazy Loading Images =====
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
});

// ===== Animation on Scroll =====
document.addEventListener('DOMContentLoaded', function() {
  const animatedElements = document.querySelectorAll('.property-card, .service-card, .testimonial-card, .value-card, .team-card');
  
  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1
  });
  
  animatedElements.forEach(el => {
    elementObserver.observe(el);
  });
});

// ===== View Details Button =====
document.addEventListener('DOMContentLoaded', function() {
  const viewDetailsButtons = document.querySelectorAll('.btn-secondary');
  
  viewDetailsButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // If it's a placeholder link (#), prevent default and show alert
      if (href === '#') {
        e.preventDefault();
        alert('Property details page coming soon! This is a demo template.');
      }
    });
  });
});

// ===== Favorite Properties System =====
document.addEventListener('DOMContentLoaded', function() {
  const favoriteButtons = document.querySelectorAll('.property-action-btn[title*="favorite"]');
  let favorites = JSON.parse(localStorage.getItem('havenFavorites') || '[]');

  favoriteButtons.forEach(btn => {
    const propertyCard = btn.closest('.property-card');
    const propertyId = propertyCard?.getAttribute('data-property-id') || Math.random().toString(36);

    // Set initial state
    if (favorites.includes(propertyId)) {
      btn.classList.add('active');
      btn.querySelector('svg').setAttribute('fill', 'currentColor');
    }

    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();

      const svg = this.querySelector('svg');

      if (favorites.includes(propertyId)) {
        // Remove from favorites
        favorites = favorites.filter(id => id !== propertyId);
        this.classList.remove('active');
        svg.setAttribute('fill', 'none');

        // Animation
        this.style.transform = 'scale(0.8)';
        setTimeout(() => {
          this.style.transform = '';
        }, 200);
      } else {
        // Add to favorites
        favorites.push(propertyId);
        this.classList.add('active');
        svg.setAttribute('fill', 'currentColor');

        // Heart beat animation
        this.style.animation = 'heartBeat 0.6s ease-in-out';
        setTimeout(() => {
          this.style.animation = '';
        }, 600);
      }

      localStorage.setItem('havenFavorites', JSON.stringify(favorites));
    });
  });
});

// ===== Share Property Functionality =====
document.addEventListener('DOMContentLoaded', function() {
  const shareButtons = document.querySelectorAll('.property-action-btn[title*="Share"]');

  shareButtons.forEach(btn => {
    btn.addEventListener('click', async function(e) {
      e.preventDefault();
      e.stopPropagation();

      const propertyCard = this.closest('.property-card');
      const propertyTitle = propertyCard.querySelector('.property-title')?.textContent || 'Property';
      const propertyPrice = propertyCard.querySelector('.property-price')?.textContent || '';

      const shareData = {
        title: `${propertyTitle} - Haven Realty`,
        text: `Check out this amazing property: ${propertyTitle} for ${propertyPrice}`,
        url: window.location.href
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          // Fallback: Copy to clipboard
          await navigator.clipboard.writeText(window.location.href);
          showNotification('Link copied to clipboard!');
        }
      } catch (err) {
        console.log('Share failed:', err);
      }
    });
  });
});

// ===== Notification System =====
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#4CAF50' : '#E53935'};
    color: white;
    padding: 16px 24px;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.16);
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
    font-weight: 500;
  `;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ===== Scroll Reveal Animations =====
document.addEventListener('DOMContentLoaded', function() {
  const revealElements = document.querySelectorAll('.reveal, .stagger-item');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    revealObserver.observe(el);
  });
});

// ===== Parallax Effect on Hero =====
document.addEventListener('DOMContentLoaded', function() {
  const hero = document.querySelector('.hero');

  if (hero) {
    window.addEventListener('scroll', throttle(() => {
      const scrolled = window.pageYOffset;
      const heroHeight = hero.offsetHeight;

      if (scrolled < heroHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / heroHeight) * 0.5;
      }
    }, 10));
  }
});

// ===== Magnetic Button Effect =====
document.addEventListener('DOMContentLoaded', function() {
  const magneticButtons = document.querySelectorAll('.btn, .property-action-btn');

  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      this.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
});

// ===== Smooth Number Counter =====
function animateCounter(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

// Trigger counters when stats section is visible
document.addEventListener('DOMContentLoaded', function() {
  const statNumbers = document.querySelectorAll('.stat-number');

  if (statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const text = entry.target.textContent;
          const number = parseInt(text.replace(/[^0-9]/g, ''));
          if (!isNaN(number)) {
            entry.target.textContent = '0';
            animateCounter(entry.target, number);
          }
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => statsObserver.observe(stat));
  }
});

// ===== Enhanced Navbar Scroll =====
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  if (navbar) {
    window.addEventListener('scroll', throttle(() => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
      } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.06)';
        navbar.style.background = '#FFFFFF';
        navbar.style.backdropFilter = 'none';
      }

      // Hide/show navbar on scroll
      if (currentScroll > lastScroll && currentScroll > 500) {
        navbar.style.transform = 'translateY(-100%)';
      } else {
        navbar.style.transform = 'translateY(0)';
      }

      lastScroll = currentScroll;
    }, 10));
  }
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }

  @keyframes heartBeat {
    0%, 100% {
      transform: scale(1);
    }
    25% {
      transform: scale(1.3);
    }
    50% {
      transform: scale(1.1);
    }
    75% {
      transform: scale(1.2);
    }
  }

  .navbar {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
`;
document.head.appendChild(style);

// ===== Scroll to Top Button =====
document.addEventListener('DOMContentLoaded', function() {
  const scrollToTopBtn = document.getElementById('scrollToTop');

  if (scrollToTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', throttle(() => {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    }, 100));

    // Scroll to top when clicked
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

console.log('Haven Realty - Premium Scripts loaded successfully! 🏡✨');
