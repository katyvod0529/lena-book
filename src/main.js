// ============================================
// Дом из света и закона — Main JavaScript
// ============================================

(function () {
  'use strict';

  // ----- Reveal on Intersection -----
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ----- Progress Bar -----
  const progressBar = document.querySelector('.progress-bar');

  const progressStyle = document.createElement('style');
  progressStyle.textContent = '.progress-bar::after{width:var(--progress,0%)}';
  document.head.appendChild(progressStyle);

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.setProperty('--progress', `${progress}%`);
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // ----- Chapter Navigation Active State -----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateActiveNav = () => {
    let currentSection = '';
    const scrollPos = window.scrollY + window.innerHeight / 3;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ----- Smooth scroll for nav links -----
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').slice(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ----- Handle resize recalculation -----
  window.addEventListener('resize', () => {
    updateProgress();
    updateActiveNav();
  });

  console.log('«Дом из света и закона» — С днём рождения, Лена!');
})();
