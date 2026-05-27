/* Simple interactions for redesigned UI: nav, theme, smooth scroll, form */
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const themeToggle = document.getElementById('themeToggle');
  const form = document.getElementById('contactForm');

  // Mobile nav toggle
  navToggle?.addEventListener('click', () => {
    if (!mobileNav) return;
    const open = mobileNav.hasAttribute('hidden');
    if (open) {
      mobileNav.removeAttribute('hidden');
      navToggle.setAttribute('aria-expanded', 'true');
    } else {
      mobileNav.setAttribute('hidden', '');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Theme toggle: remembers preference
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  }
  const saved = (function(){try{return localStorage.getItem('theme')}catch(e){return null}})();
  if (saved) setTheme(saved);
  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });

  // Smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth',block:'start'});
      // close mobile nav after navigation
      if (!mobileNav?.hasAttribute('hidden')) mobileNav?.setAttribute('hidden', '');
    });
  });

  // Simple contact form handler (non-networked): validate and show message
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name')?.toString().trim();
    const email = fd.get('email')?.toString().trim();
    const message = fd.get('message')?.toString().trim();
    const msgEl = document.getElementById('formMsg');
    if (!name || !email || !message) {
      if (msgEl) msgEl.textContent = 'Please complete all fields.';
      return;
    }
    // Simulate send
    if (msgEl) msgEl.textContent = 'Sending...';
    setTimeout(() => {
      if (msgEl) msgEl.textContent = 'Thanks — we received your message.';
      form.reset();
    }, 800);
  });

  // set current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
