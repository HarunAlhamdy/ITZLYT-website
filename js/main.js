/**
 * ITZLYT About Us — JavaScript interactions
 * Vanilla JS, no frameworks
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initMobileNav();
  initSmoothScroll();
  initScrollReveal(prefersReducedMotion);
  initHeaderScroll();
  initActiveNav(prefersReducedMotion);
  initBackToTop();
  initAboutTocActive();
});

/**
 * 1. Mobile navigation toggle
 */
function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav-menu');

  if (!toggle || !nav) return;

  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');
    toggle.setAttribute('aria-expanded', isOpen);
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Prevent body scroll when menu open
  const observer = new MutationObserver(() => {
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });
  observer.observe(nav, { attributes: true, attributeFilter: ['class'] });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on any nav link click (before navigation)
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

/**
 * 2. Smooth scroll for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/**
 * 3. Scroll-triggered reveal animations
 */
function initScrollReveal(prefersReducedMotion) {
  const reveals = document.querySelectorAll('.reveal');

  if (reveals.length === 0) return;

  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0
    }
  );

  reveals.forEach((el) => observer.observe(el));
}

/**
 * 4. Header scroll behavior (sticky / shrink)
 */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  let ticking = false;

  function updateHeader() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Initial check
  updateHeader();
}

/**
 * 6. Active nav link highlighting
 */
function initActiveNav(prefersReducedMotion) {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    },
    {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * About page — horizontal carousel + bottom buttons
 */
function initAboutTocActive() {
  const carousel = document.getElementById('about-carousel');
  const toc = document.querySelector('.about-toc-fixed');
  if (!carousel || !toc) return;

  const buttons = toc.querySelectorAll('.about-toc-btn');
  const slides = carousel.querySelectorAll('.about-slide');

  if (buttons.length === 0 || slides.length === 0) return;

  function scrollToSlide(index) {
    const slideWidth = carousel.offsetWidth;
    carousel.scrollTo({ left: index * slideWidth, behavior: 'smooth' });
  }

  function updateActive(index) {
    buttons.forEach((btn, i) => btn.classList.toggle('active', i === index));
  }

  function getActiveIndex() {
    const scrollLeft = carousel.scrollLeft;
    const slideWidth = carousel.offsetWidth;
    return Math.round(scrollLeft / slideWidth);
  }

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      scrollToSlide(index);
      updateActive(index);
    });
  });

  carousel.addEventListener('scroll', () => {
    updateActive(getActiveIndex());
  });

  updateActive(0);
}

/**
 * Back to top — prevent URL hash, smooth scroll
 */
function initBackToTop() {
  document.querySelectorAll('.back-to-top').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}
