/* Progressive enhancement only. All content and navigation work without JavaScript. */
'use strict';
document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
const mobile = window.matchMedia('(max-width: 800px)');
menuButton.hidden = !mobile.matches;

function closeMenu(returnFocus = false) {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  nav.classList.toggle('is-open', !isOpen);
  menuButton.setAttribute('aria-expanded', String(!isOpen));
});
nav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || !mobile.matches) return;
  closeMenu();
  const href = link.getAttribute('href');
  if (href.startsWith('#')) {
    const section = document.querySelector(href);
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
    section.addEventListener('blur', () => section.removeAttribute('tabindex'), { once: true });
  } else menuButton.focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
mobile.addEventListener('change', event => {
  menuButton.hidden = !event.matches;
  closeMenu();
});

const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('#copy-status');
const emailLink = document.querySelector('.email-link');
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailLink.textContent.trim());
      copyStatus.textContent = 'Email address copied.';
    } catch {
      copyStatus.textContent = 'Please select the email address above to copy it.';
    }
  });
}

// Highlight the section nearest the top without changing navigation or keyboard focus.
if ('IntersectionObserver' in window) {
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach(link => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}

// Decorative motion stays optional and stops when the hero is off screen.
const motionHero = document.querySelector('.hero');
const motionButton = document.querySelector('.hero-motion-toggle');
if (motionHero && motionButton) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let userPaused = false;
  let heroVisible = true;
  function updateMotion() {
    const paused = userPaused || reducedMotion.matches;
    motionHero.dataset.motion = paused ? 'paused' : 'playing';
    motionHero.dataset.motionVisible = String(heroVisible && !document.hidden);
    motionButton.disabled = reducedMotion.matches;
    motionButton.setAttribute('aria-label', reducedMotion.matches ? 'Decorative laser-surface study; motion disabled' : paused ? 'Play decorative animation' : 'Pause decorative animation');
    motionButton.title = reducedMotion.matches ? 'Decorative laser-surface study' : paused ? 'Click to resume animation' : 'Click to pause animation';
  }
  motionButton.addEventListener('click', () => { userPaused = !userPaused; updateMotion(); });
  reducedMotion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', updateMotion);
  if ('IntersectionObserver' in window) {
    const motionObserver = new IntersectionObserver(entries => {
      heroVisible = entries[0].isIntersecting;
      updateMotion();
    });
    motionObserver.observe(motionHero);
  }
  updateMotion();
}
