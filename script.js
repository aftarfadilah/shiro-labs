/* ─── Hamburger Menu ─────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('active');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

/* ─── Scroll Reveal (Intersection Observer) ──────────── */
const revealEls = document.querySelectorAll('.card, .about-card, .contact-inner');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Staggered reveal for card grids
      const delay = entry.target.closest('.card-grid')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
        : 0;
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -32px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ─── Header scroll state ─────────────────────────────── */
const header = document.getElementById('site-header');

const headerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    header.classList.toggle('scrolled', !entry.isIntersecting);
  });
}, { threshold: 0, rootMargin: '-64px 0px 0px 0px' });

const hero = document.querySelector('.hero');
if (hero) headerObserver.observe(hero);

/* ─── Smooth anchor scroll (offset for fixed header) ─── */
const HEADER_OFFSET = 64;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
