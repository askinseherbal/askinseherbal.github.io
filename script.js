/* Progressive enhancement: content, images and PDF links remain available without JavaScript. */
'use strict';
document.documentElement.classList.add('js');

const german = document.documentElement.lang === 'de';
const uiText = german ? {
  light: 'Zum hellen Design wechseln', dark: 'Zum dunklen Design wechseln',
  copied: 'E-Mail-Adresse kopiert.', copyFailed: 'Bitte die E-Mail-Adresse oben markieren und kopieren.'
} : {
  light: 'Switch to light theme', dark: 'Switch to dark theme',
  copied: 'Email address copied.', copyFailed: 'Please select the email address above to copy it.'
};

// Real pages remain usable without JavaScript; keep the current section when changing language.
const languageLinks = Array.from(document.querySelectorAll('[data-language-link]'));
function updateLanguageLinks() {
  languageLinks.forEach(link => {
    const url = new URL(link.href);
    url.hash = window.location.hash;
    link.href = url.href;
  });
}
updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);

const themeButton = document.querySelector('.theme-toggle');
function updateTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const action = theme === 'dark' ? uiText.light : uiText.dark;
  if (themeButton) { themeButton.setAttribute('aria-label', action); themeButton.title = action; }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#080e18' : '#f5f8fa');
  window.dispatchEvent(new Event('portfolio-theme-change'));
}
if (themeButton) {
  themeButton.hidden = false;
  updateTheme(document.documentElement.dataset.theme || 'dark');
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    updateTheme(theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) { /* Private browsing may disable storage. */ }
  });
}

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
const mobile = window.matchMedia('(max-width: 1080px)');
function closeMenu(returnFocus = false) {
  nav?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (returnFocus) menuButton?.focus();
}
if (menuButton && nav) {
  menuButton.hidden = !mobile.matches;
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobile.matches) return;
    closeMenu();
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
      section.addEventListener('blur', () => section.removeAttribute('tabindex'), { once: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true);
  });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  mobile.addEventListener('change', event => { menuButton.hidden = !event.matches; closeMenu(); });
}

const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('#copy-status');
const emailLink = document.querySelector('.email-link');
if (copyButton && copyStatus && emailLink && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(emailLink.textContent.trim()); copyStatus.textContent = uiText.copied; }
    catch (_) { copyStatus.textContent = uiText.copyFailed; }
  });
}

if (nav && 'IntersectionObserver' in window) {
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

// Native dialog supplies modal focus containment and Escape handling. Links remain the no-JS fallback.
const figureDialog = document.querySelector('#figure-dialog');
if (figureDialog && typeof figureDialog.showModal === 'function') {
  const dialogImage = document.querySelector('#dialog-image');
  const dialogCaption = document.querySelector('#dialog-caption');
  const originalLink = document.querySelector('#dialog-original');
  let returnTo = null;
  document.querySelectorAll('.figure-image-link').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const image = link.querySelector('img');
      if (!image) return;
      event.preventDefault();
      returnTo = link;
      dialogImage.src = link.href;
      dialogImage.alt = image.alt;
      dialogCaption.textContent = link.closest('figure')?.querySelector('.figure-caption')?.textContent || image.alt;
      originalLink.href = link.href;
      figureDialog.showModal();
      document.body.classList.add('modal-open');
    });
  });
  figureDialog.querySelector('.dialog-close').addEventListener('click', () => figureDialog.close());
  figureDialog.addEventListener('click', event => {
    const bounds = figureDialog.getBoundingClientRect();
    if (event.target === figureDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) figureDialog.close();
  });
  figureDialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); returnTo?.focus({ preventScroll: true }); });
}
