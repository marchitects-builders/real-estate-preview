/* ========================================
   Jordan Blake Real Estate — App JS
   ======================================== */

(function () {
  'use strict';

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // ========== HEADER SCROLL ==========
  const header = document.getElementById('site-header');
  let lastScroll = 0;

  function handleScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ========== HERO PARALLAX ==========
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg) {
    function updateParallax() {
      const scrollY = window.scrollY;
      const heroH = window.innerHeight;
      if (scrollY < heroH) {
        const offset = scrollY * 0.35;
        heroBg.style.transform = `scale(1.05) translateY(${offset}px)`;
      }
    }
    window.addEventListener('scroll', updateParallax, { passive: true });
  }

  // ========== MOBILE NAV ==========
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileClose = document.querySelector('.mobile-close-btn');

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      mobileBtn.setAttribute('aria-expanded', 'true');
      mobileClose.focus();
    });

    function closeMobileNav() {
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      mobileBtn.setAttribute('aria-expanded', 'false');
    }

    mobileClose.addEventListener('click', closeMobileNav);

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMobileNav();
      }
    });
  }

  // ========== STAT COUNTER ANIMATION ==========
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;

    const statsSection = document.querySelector('.stats-strip');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
      statsAnimated = true;

      statNumbers.forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const duration = 800;
        const start = performance.now();

        function easeOut(t) {
          return 1 - Math.pow(1 - t, 3);
        }

        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const value = Math.round(easeOut(progress) * target);
          el.textContent = value.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }

        requestAnimationFrame(tick);
      });
    }
  }

  window.addEventListener('scroll', animateCounters, { passive: true });
  // Run once on load in case stats are already visible
  setTimeout(animateCounters, 300);

  // ========== SMOOTH SCROLL FOR NAV LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ========== INTERSECTION OBSERVER FALLBACK FOR ANIMATIONS ==========
  // For browsers that don't support animation-timeline
  if (!CSS.supports('animation-timeline', 'scroll()')) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });
  }

})();
