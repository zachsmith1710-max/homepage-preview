/* Gumbuya World — V4 homepage
   Three-Worlds direction · light, colourful · mobile-first */

(function () {
  'use strict';

  // ===== Mobile nav toggle =====
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    // close menu after a link tap
    menu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== Animated counters =====
  const counters = document.querySelectorAll('[data-target]');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // ===== IntersectionObserver: reveal + counters =====
  const reveals = document.querySelectorAll(
    '.world, .pillar, .ticket, .feature__copy, .feature__media, .section-head, .worlds__footnote, .final-cta__title'
  );
  reveals.forEach((el) => el.classList.add('reveal'));

  const ioReveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        ioReveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach((el) => ioReveal.observe(el));

  const ioCount = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        ioCount.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => ioCount.observe(c));

  // ===== Smooth-scroll offset for sticky nav =====
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navOffset = document.querySelector('.nav')?.offsetHeight || 0;
      const y = target.getBoundingClientRect().top + window.pageYOffset - navOffset - 12;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

})();
