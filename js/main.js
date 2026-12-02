/* Brunch Bistro — interactions */

document.addEventListener('DOMContentLoaded', () => {
  const navbarToggle = document.getElementById('navbarToggle');
  const navbarMenu = document.querySelector('.navbar-menu');
  const menuLinks = document.querySelectorAll('.menu-link');

  // Mobile nav toggle
  if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener('click', () => {
      const open = navbarMenu.classList.toggle('is-open');
      navbarToggle.setAttribute('aria-expanded', String(open));
    });
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        navbarMenu.classList.remove('is-open');
        navbarToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll reveal for .reveal elements
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  // Active menu link based on section in view
  const sections = ['home', 'about', 'menu', 'news', 'reservation', 'contact'];
  const sectionEls = sections
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const linkMap = { home: '首頁', about: '關於我們', menu: '菜單', news: '食聞', reservation: '預約訂位', contact: '聯絡我們' };
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const link = Array.from(menuLinks).find(l => l.getAttribute('href') === `#${entry.target.id}`);
        if (link) {
          menuLinks.forEach(l => l.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      }
    });
  }, { rootMargin: '-30% 0px -55% 0px' });
  sectionEls.forEach(el => activeObserver.observe(el));

  // Smooth scroll for in-page anchors
  menuLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Reservation form
  const form = document.getElementById('reserveForm');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const party = document.getElementById('reserveParty').value.trim();
      const date = document.getElementById('reserveDate').value.trim();
      const time = document.getElementById('reserveTime').value.trim();
      if (!party || !date || !time) {
        alert('請填寫人數、日期與時間。');
        return;
      }
      const summary = `${party} 位・${date}・${time}`;
      form.reset();
      const note = document.createElement('p');
      note.className = 'reserve-confirm';
      note.textContent = `已收到您的訂位：${summary}。幸福，是自家做的。`;
      const existing = form.querySelector('.reserve-confirm');
      if (existing) existing.remove();
      form.appendChild(note);
      window.setTimeout(() => note.remove(), 6000);
    });
  }

  // Footer copyright year
  const copy = document.querySelector('.footer-copyright');
  if (copy) {
    const year = new Date().getFullYear();
    copy.textContent = `© ${year} Brunch Bistro・版權所有`;
  }
});
