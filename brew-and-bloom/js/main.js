'use strict';

/* ============================================================
   SCROLL REVEAL — Intersection Observer
   ============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ============================================================
   NAVBAR — background change on scroll past 80px
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const THRESHOLD = 80;

  const update = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > THRESHOLD);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ============================================================
   HERO PARALLAX — subtle background shift on scroll
   ============================================================ */
function initHeroParallax() {
  const heroBg = document.querySelector('.hero__bg');
  if (!heroBg) return;

  const vh = window.innerHeight;

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < vh) {
        heroBg.style.transform = `translateY(${window.scrollY * 0.28}px)`;
      }
    },
    { passive: true }
  );
}

/* ============================================================
   HERO HEADLINE — staggered word-by-word fade-in on load
   ============================================================ */
function initHeroAnimation() {
  const words = document.querySelectorAll('.hero__word');
  if (!words.length) return;

  words.forEach((word, i) => {
    setTimeout(() => {
      word.classList.add('is-visible');
    }, 620 + i * 115);
  });
}

/* ============================================================
   MOBILE MENU — hamburger toggle
   ============================================================ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const drawer    = document.getElementById('mobileMenu');
  const overlay   = document.getElementById('menuOverlay');
  if (!hamburger || !drawer || !overlay) return;

  function open() {
    hamburger.classList.add('is-open');
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    hamburger.classList.remove('is-open');
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    drawer.classList.contains('is-open') ? close() : open();
  });

  overlay.addEventListener('click', close);

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

/* ============================================================
   SMOOTH SCROLL — all anchor links
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ============================================================
   RESERVATION MODAL
   ============================================================ */
function initModal() {
  const overlay  = document.getElementById('reserveModal');
  const closeBtn = document.getElementById('modalClose');
  const form     = document.getElementById('reserveForm');
  const triggers = document.querySelectorAll('[data-modal="reserve"]');
  if (!overlay) return;

  function openModal() {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const dateInput = document.getElementById('r-date');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach((btn) => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = '✓ Reservation Confirmed!';
        btn.style.background = '#2d7a2d';
        setTimeout(() => {
          closeModal();
          form.reset();
          btn.textContent = 'Confirm Reservation';
          btn.style.background = '';
          btn.disabled = false;
        }, 2600);
      }, 1400);
    });
  }
}

/* ============================================================
   MENU CATEGORY TABS
   ============================================================ */
function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu__cat-btn');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      this.classList.add('is-active');
      this.setAttribute('aria-selected', 'true');
    });
  });
}

/* ============================================================
   HOURS — highlight today's row dynamically
   ============================================================ */
function initHoursHighlight() {
  const rows = document.querySelectorAll('.hours__row');
  if (!rows.length) return;

  const day = new Date().getDay(); // 0 = Sunday, 6 = Saturday
  rows.forEach((r) => r.classList.remove('is-today'));

  if (day === 0 && rows[2]) {
    rows[2].classList.add('is-today');
  } else if (day === 6 && rows[1]) {
    rows[1].classList.add('is-today');
  } else if (rows[0]) {
    rows[0].classList.add('is-today');
  }
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initHeroParallax();
  initHeroAnimation();
  initMobileMenu();
  initSmoothScroll();
  initModal();
  initMenuTabs();
  initHoursHighlight();
});
