document.addEventListener('DOMContentLoaded', () => {
  // --- Language Switcher Logic ---
  const langBtns = document.querySelectorAll('.lang-btn');
  const elementsToTranslate = document.querySelectorAll('[data-i18n]');
  
  // Set default language or get from localStorage
  let currentLang = localStorage.getItem('siteLang') || 'nl';
  
  function updateLanguage(lang) {
    if (!translations[lang]) return;
    
    // Update active button state
    langBtns.forEach(btn => {
      if (btn.dataset.lang === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update text content with a slight fade effect for smoothness
    elementsToTranslate.forEach(el => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) {
        gsap.to(el, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            el.textContent = translations[lang][key];
            gsap.to(el, { opacity: 1, duration: 0.3 });
          }
        });
      }
    });
    
    // Save to localStorage
    localStorage.setItem('siteLang', lang);
    currentLang = lang;
  }

  // Initialize Language
  updateLanguage(currentLang);

  // Language buttons click events
  langBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const lang = e.target.dataset.lang;
      if (lang !== currentLang) {
        updateLanguage(lang);
      }
    });
  });

  // --- Mobile Menu Toggle ---
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // --- Header Scroll Effect ---
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // --- GSAP Animations ---
  
  // Register ScrollTrigger
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Initial page load animations
    const tl = gsap.timeline();
    
    if (document.querySelector('.hero')) {
      tl.from('.logo', { y: -20, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('.nav-links a', { y: -20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.4')
        .from('.lang-switcher', { y: -20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .from('.hero-title', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
        .from('.hero-desc', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.6')
        .from('.hero .btn', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.hero-image', { x: 50, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.8')
        .from('.hero-shape', { scale: 0, opacity: 0, duration: 1, ease: 'back.out(1.7)' }, '-=0.5');

      // Parallax effect on hero shape
      gsap.to('.hero-shape', {
        yPercent: 50,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    if (document.querySelector('.portfolio-header')) {
        tl.from('.portfolio-header h1', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
          .from('.portfolio-header .btn', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    }

    // Scroll Animations for Services
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length > 0) {
      // Set initial state via GSAP to prevent flash
      gsap.set(serviceCards, { y: 50, opacity: 0 });
      
      ScrollTrigger.batch(serviceCards, {
        start: 'top 95%',
        once: true,
        onEnter: batch => gsap.to(batch, {
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.15, 
          ease: 'power3.out',
          overwrite: true
        })
      });
      
      gsap.from('.section-header h2', {
        scrollTrigger: {
          trigger: '.services',
          start: 'top 95%',
          once: true
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out'
      });
    }

    // CTA Section Animation
    if (document.querySelector('.cta')) {
      gsap.from('.cta-content h2', {
        scrollTrigger: {
          trigger: '.cta',
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out'
      });
      
      gsap.from('.cta-content .btn', {
        scrollTrigger: {
          trigger: '.cta',
          start: 'top 80%',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        ease: 'power3.out'
      });

      // Parallax on CTA shape
      gsap.to('.cta-shape', {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: ".cta",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }
    
    // Portfolio Grid Animations
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    if (portfolioItems.length > 0) {
      gsap.from(portfolioItems, {
        scrollTrigger: {
          trigger: '.portfolio-grid',
          start: 'top 85%',
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }
  }
});
