/* Shared nav behaviour — imported by every page */
import './style.css';

/* Sticky shadow */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}

/* Hamburger + full-screen overlay */
const hamburger = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

if (hamburger && mobileNav) {
  // Move mobile nav out of sticky header so position:fixed works against viewport
  document.body.appendChild(mobileNav);

  // Backdrop
  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-nav-backdrop';
  document.body.appendChild(backdrop);

  // Close (X) button inside the overlay
  const closeBtn = document.createElement('button');
  closeBtn.className = 'mobile-nav-close';
  closeBtn.setAttribute('aria-label', 'Close menu');
  closeBtn.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>`;
  mobileNav.insertBefore(closeBtn, mobileNav.firstChild);

  function openMenu() {
    mobileNav.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    mobileNav.classList.contains('open') ? closeMenu() : openMenu();
  });

  closeBtn.addEventListener('click', closeMenu);
  backdrop.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  document.querySelectorAll('.mobile-nav-link').forEach(l => {
    l.addEventListener('click', closeMenu);
  });
}

/* Active nav link */
const path = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(a => {
  const href = (a.getAttribute('href') || '').split('#')[0].split('/').pop();
  const isHome = (href === '' || href === 'index.html') && (path === '' || path === 'index.html');
  if (isHome || (href && href === path)) {
    a.classList.add('nav-link--active');
  } else {
    a.classList.remove('nav-link--active');
  }
});

/* Location picker bottom sheet */
const LOCATIONS = [
  { name: 'Rich Beem',    phone: '9152983607', display: '(915) 298-3607', address: '3551 Rich Beem Blvd Ste C, El Paso, TX 79938' },
  { name: 'Wedgewood',   phone: '9155928500', display: '(915) 592-8500', address: '3379 Wedgewood Dr Ste C, El Paso, TX' },
  { name: 'Dean Martin', phone: '9158557680', display: '(915) 855-7680', address: '1860 Dean Martin Dr #104, El Paso, TX' },
  { name: 'Westside Dew',phone: '9155848124', display: '(915) 584-8124', address: '6151 Dew Dr #410, El Paso, TX' },
];

const sheet = document.createElement('div');
sheet.className = 'loc-sheet';
sheet.innerHTML = `
  <div class="loc-sheet-backdrop"></div>
  <div class="loc-sheet-panel">
    <div class="loc-sheet-header">
      <span class="loc-sheet-title"></span>
      <button class="loc-sheet-close" aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="loc-sheet-list"></div>
  </div>`;
document.body.appendChild(sheet);

const sheetTitle = sheet.querySelector('.loc-sheet-title');
const sheetList  = sheet.querySelector('.loc-sheet-list');

function openSheet(mode) {
  sheetTitle.textContent = mode === 'call' ? 'Choose a location to call' : 'Get directions to a location';
  sheetList.innerHTML = LOCATIONS.map(loc => {
    const href = mode === 'call'
      ? `tel:${loc.phone}`
      : `https://maps.google.com/?daddr=${encodeURIComponent(loc.address)}`;
    const sub = mode === 'call' ? loc.display : loc.address.replace(/, El Paso, TX.*$/, '');
    return `<a href="${href}" class="loc-sheet-item"${mode !== 'call' ? ' target="_blank" rel="noopener"' : ''}>
      <span class="loc-sheet-item-text">
        <span class="loc-sheet-name">${loc.name}</span>
        <span class="loc-sheet-sub">${sub}</span>
      </span>
      <svg class="loc-sheet-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
    </a>`;
  }).join('');
  sheet.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSheet() {
  sheet.classList.remove('open');
  document.body.style.overflow = '';
}

sheet.querySelector('.loc-sheet-backdrop').addEventListener('click', closeSheet);
sheet.querySelector('.loc-sheet-close').addEventListener('click', closeSheet);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

document.querySelectorAll('[data-action="call-picker"]').forEach(btn =>
  btn.addEventListener('click', () => openSheet('call')));
document.querySelectorAll('[data-action="directions-picker"]').forEach(btn =>
  btn.addEventListener('click', () => openSheet('directions')));

/* Smooth anchor scroll */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
