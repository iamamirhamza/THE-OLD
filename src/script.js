/**
 * THE OLD GALLERY Restro Cafe - Ultra-Premium Luxury Restaurant Web App
 * Highly Optimized Vanilla JavaScript Performance Engine (60 FPS, Low Memory, GPU-Accelerated)
 */

document.addEventListener('DOMContentLoaded', () => {
  initPremiumLoader();
  initBackgroundParticles();
  initScrollAnimations();
  initInteractiveGallery();
  initButtonRipples();
  initUnifiedScrollAndParallax();
});

/**
 * 1. Premium Loading Screen Logic
 */
function initPremiumLoader() {
  const loader = document.getElementById('luxury-loader');
  const progressBar = document.getElementById('loader-progress-bar');
  const progressText = document.getElementById('loader-progress-text');
  
  if (!loader || !progressBar) return;

  let progress = 0;
  const duration = 1600; // Optimized load time for immediate perception (1.6s)
  const intervalTime = 16;
  const increment = 100 / (duration / intervalTime);

  const timer = setInterval(() => {
    progress += increment;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      
      progressBar.style.width = '100%';
      if (progressText) progressText.textContent = '100%';
      
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.pointerEvents = 'none';
        document.body.classList.remove('overflow-hidden');
        triggerHeroReveal();
      }, 300);
    } else {
      const currentVal = Math.floor(progress);
      progressBar.style.width = `${currentVal}%`;
      if (progressText) progressText.textContent = `${currentVal}%`;
    }
  }, intervalTime);
}

/**
 * Trigger Hero revealing animations once loading finishes
 */
function triggerHeroReveal() {
  const heroElements = document.querySelectorAll('.hero-reveal');
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('active');
    }, index * 100); // Faster stagger for responsive perception
  });
}

/**
 * 2. Background Particles System (Ambient Gold Dust)
 * Optimized: Uses 0% idle CPU by randomizing once and letting GPU CSS keyframes handle loops infinitely.
 */
function initBackgroundParticles() {
  const containers = document.querySelectorAll('.particle-container');
  
  containers.forEach(container => {
    // Limit particles on mobile to maintain 60 FPS on low-end devices
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 6 : 16;
    
    for (let i = 0; i < particleCount; i++) {
      createParticle(container, isMobile);
    }
  });
}

function createParticle(container, isMobile) {
  const particle = document.createElement('div');
  particle.classList.add('particle');
  
  // Random sizing (2px to 6px)
  const size = Math.random() * 4 + 2;
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  
  // Random horizontal position
  particle.style.left = `${Math.random() * 100}%`;
  
  // Random animation delay and duration (GPU-accelerated floatUp)
  const delay = Math.random() * 10;
  const duration = Math.random() * 10 + 12; // 12s to 22s
  particle.style.animationDelay = `${delay}s`;
  particle.style.animationDuration = `${duration}s`;
  
  // Random opacity
  particle.style.opacity = (Math.random() * 0.35 + 0.15).toFixed(2);
  
  // Performance optimization: Force GPU layer
  particle.style.willChange = 'transform';
  
  container.appendChild(particle);
}

/**
 * 3. IntersectionObserver scroll reveals
 * Extremely fast: runs on native system browser thread without scrolling overhead.
 */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Unobserve once revealed to save CPU
        }
      });
    }, {
      root: null,
      threshold: 0.05, // Lower threshold for earlier activation on mobile
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }
}

/**
 * 4. Unified Scroll Performance & Parallax Engine
 * Combines Sticky Navbar, Back-To-Top, Scroll Progress, and Parallax into a SINGLE throttled requestAnimationFrame loop.
 * Uses { passive: true } to eliminate touch scroll lag completely on Android Chrome.
 */
function initUnifiedScrollAndParallax() {
  const navbar = document.getElementById('luxury-navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const progressBar = document.getElementById('scroll-progress-indicator');
  const backToTopBtn = document.getElementById('back-to-top');
  const parallaxBg = document.getElementById('hero-parallax-bg');
  
  // Cache layout values
  let windowHeight = window.innerHeight;
  let documentHeight = document.documentElement.scrollHeight;
  let lastScrollY = window.scrollY;
  let ticking = false;

  // Track state to prevent redundant DOM writes (layout thrashing)
  let isSticky = false;
  let isBTTVisible = false;
  let activeNavLink = null;

  // Handle window resizing efficiently
  window.addEventListener('resize', () => {
    windowHeight = window.innerHeight;
    documentHeight = document.documentElement.scrollHeight;
  }, { passive: true });

  // Core Scroll Updater (Runs inside requestAnimationFrame)
  function updateScrollState() {
    const scrollY = lastScrollY;

    // A. Sticky Glass Navbar Toggle
    if (navbar) {
      if (scrollY > 50 && !isSticky) {
        navbar.classList.add('bg-luxury-glass', 'border-b', 'border-gold-500/10', 'shadow-2xl', 'py-3');
        navbar.classList.remove('py-5', 'bg-transparent');
        isSticky = true;
      } else if (scrollY <= 50 && isSticky) {
        navbar.classList.remove('bg-luxury-glass', 'border-b', 'border-gold-500/10', 'shadow-2xl', 'py-3');
        navbar.classList.add('py-5', 'bg-transparent');
        isSticky = false;
      }
    }

    // B. Scroll Progress Bar
    if (progressBar) {
      const scrollableHeight = documentHeight - windowHeight;
      const pct = scrollableHeight > 0 ? (scrollY / scrollableHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    }

    // C. Back-To-Top Button (Fade and translation toggle)
    if (backToTopBtn) {
      if (scrollY > 400 && !isBTTVisible) {
        backToTopBtn.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
        backToTopBtn.classList.add('opacity-100', 'translate-y-0');
        isBTTVisible = true;
      } else if (scrollY <= 400 && isBTTVisible) {
        backToTopBtn.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
        backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
        isBTTVisible = false;
      }
    }

    // D. GPU-Accelerated Scroll Parallax (Disabled on mobile for extreme performance)
    if (parallaxBg && scrollY <= windowHeight && window.innerWidth >= 768) {
      const scale = 1.05 + (scrollY * 0.0001);
      const translateY = scrollY * 0.45;
      parallaxBg.style.transform = `scale(${scale}) translate3d(0, ${translateY}px, 0)`;
    }

    // E. ScrollSpy: Highlight active Navigation link
    let currentSectionId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 140;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${currentSectionId}`) {
          if (activeNavLink !== link) {
            if (activeNavLink) {
              activeNavLink.classList.remove('text-gold-400', 'border-b-2', 'border-gold-400');
              activeNavLink.classList.add('text-gray-400');
            }
            link.classList.remove('text-gray-400');
            link.classList.add('text-gold-400', 'border-b-2', 'border-gold-400');
            activeNavLink = link;
          }
        } else {
          link.classList.remove('text-gold-400', 'border-b-2', 'border-gold-400');
          link.classList.add('text-gray-400');
        }
      });
    }

    ticking = false;
  }

  // Bind Scroll event with { passive: true } for optimal mobile touch scrolling
  window.addEventListener('scroll', () => {
    lastScrollY = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }, { passive: true });

  // Smooth scroll to top on click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // F. Desktop-only mousemove parallax for premium flair
  if (parallaxBg && window.innerWidth >= 1024) {
    window.addEventListener('mousemove', (e) => {
      window.requestAnimationFrame(() => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        const moveX = mouseX * -20;
        const moveY = mouseY * -20;
        
        const scrollY = window.scrollY;
        const scale = 1.05 + (scrollY * 0.0001);
        const translateY = scrollY * 0.45;
        
        parallaxBg.style.transform = `scale(${scale}) translate3d(${moveX}px, ${moveY + translateY}px, 0)`;
      });
    }, { passive: true });
  }
}

/**
 * 5. Premium Interactive Lightbox/Gallery Showcase
 */
function initInteractiveGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('luxury-lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  
  if (!galleryItems.length || !lightbox || !lightboxImg || !lightboxClose) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.getAttribute('data-title') || 'Signature Dish';
      const desc = item.getAttribute('data-desc') || 'The Old Gallery Restro Cafe';
      
      if (img) {
        lightboxImg.src = img.src.replace('.jpg', '.webp'); // Fallback replacement safeguard
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        
        lightbox.classList.remove('hidden');
        window.requestAnimationFrame(() => {
          lightbox.classList.remove('opacity-0');
          lightboxImg.style.transform = 'scale(1)';
        });
        
        document.body.classList.add('overflow-hidden');
      }
    });
  });

  const closeBtnAction = () => {
    lightbox.classList.add('opacity-0');
    lightboxImg.style.transform = 'scale(0.9)';
    setTimeout(() => {
      lightbox.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }, 300); // Match 300ms transition for ultra responsiveness
  };

  lightboxClose.addEventListener('click', closeBtnAction);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.id === 'lightbox-container') {
      closeBtnAction();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
      closeBtnAction();
    }
  });
}

/**
 * 6. Premium Click Ripples
 * Optimized: Clean, GPU-accelerated transforms instead of animating layout.
 */
function initButtonRipples() {
  const rippleButtons = document.querySelectorAll('.btn-ripple');

  rippleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.willChange = 'transform, opacity';

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 800);
    }, { passive: true });
  });
}
