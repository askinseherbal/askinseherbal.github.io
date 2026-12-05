/* Original decorative star field. No astronomical positions or measured data are implied. */
(function () {
  'use strict';

  const canvas = document.getElementById('starfield');
  const container = canvas?.closest('.cosmos-background');
  if (!canvas || !container) return;
  const context = canvas.getContext('2d');
  if (!context) return;

  const button = document.querySelector('.star-motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const german = document.documentElement.lang === 'de';
  const copy = german ? {
    pause: 'Animation des Sternenhintergrunds anhalten',
    resume: 'Animation des Sternenhintergrunds fortsetzen'
  } : {
    pause: 'Pause star background animation',
    resume: 'Resume star background animation'
  };
  let paused = false;
  try { paused = localStorage.getItem('portfolio-stars-paused') === 'true'; } catch (_) { /* Storage is optional. */ }

  let width = 1;
  let height = 1;
  let stars = [];
  let dark = document.documentElement.dataset.theme !== 'light';
  let frame = null;
  let resizeFrame = null;
  let lastFrame = 0;
  let time = 0;
  const interval = 1000 / 30;
  const darkColours = ['185,218,238', '158,218,232', '224,234,244', '171,193,237'];
  const lightColours = ['54,112,139', '47,128,141', '64,100,131', '79,101,145'];

  // A repeatable distribution avoids a new constellation every time the page is opened.
  function makeStars() {
    let seed = 173291;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const small = width <= 700;
    const count = Math.min(small ? 65 : 160, Math.max(small ? 36 : 65, Math.round(width * height / 5600)));
    stars = Array.from({ length: count }, (_, index) => {
      const x = random();
      const y = random();
      return {
        x, y,
        radius: .45 + random() * (small ? .65 : .9),
        alpha: .27 + random() * .42,
        phase: random() * Math.PI * 2,
        speed: .32 + random() * .34,
        depth: .3 + random() * .7,
        colour: index % darkColours.length,
        // Most body copy is on the left; preserve a quieter area behind it.
        quiet: x > .12 && x < .55 ? .6 : 1,
        glint: false
      };
    });
    const glints = small ? [[.91, .23], [.075, .76]] : [[.065, .18], [.435, .105], [.965, .72], [.56, .91]];
    glints.forEach(([x, y], i) => stars.push({
      x, y, radius: small ? 1 : 1.15, alpha: .6, phase: i * 1.7,
      speed: .24 + i * .04, depth: .6, colour: i % darkColours.length,
      quiet: 1, glint: true
    }));
  }

  function draw(still = false) {
    context.clearRect(0, 0, width, height);
    const colours = dark ? darkColours : lightColours;
    const moment = still ? 0 : time;
    for (let i = 0; i < stars.length; i += 1) {
      const star = stars[i];
      // The light theme uses fewer, quieter stationary points.
      if (!dark && !star.glint && i % 3 !== 0) continue;
      const driftX = dark ? Math.sin(moment * .035 + star.phase) * 7 * star.depth : 0;
      const driftY = dark ? Math.cos(moment * .025 + star.phase) * 4 * star.depth : 0;
      const x = star.x * width + driftX;
      const y = star.y * height + driftY;
      const shimmer = dark ? .78 + .22 * Math.sin(moment * star.speed + star.phase) : .45;
      const alpha = star.alpha * shimmer * star.quiet;
      const colour = colours[star.colour];
      context.globalAlpha = alpha;
      context.fillStyle = 'rgb(' + colour + ')';
      context.beginPath();
      context.arc(x, y, star.radius, 0, Math.PI * 2);
      context.fill();
      if (!star.glint) continue;

      // Restrained diffraction spikes and a soft halo on only a handful of stars.
      const length = dark ? 5.5 : 3.5;
      const halo = context.createRadialGradient(x, y, 0, x, y, 11);
      halo.addColorStop(0, 'rgba(' + colour + ',.26)');
      halo.addColorStop(1, 'rgba(' + colour + ',0)');
      context.fillStyle = halo;
      context.fillRect(x - 11, y - 11, 22, 22);
      context.strokeStyle = 'rgb(' + colour + ')';
      context.lineWidth = .65;
      context.globalAlpha = alpha * .65;
      context.beginPath();
      context.moveTo(x - length, y); context.lineTo(x + length, y);
      context.moveTo(x, y - length); context.lineTo(x, y + length);
      context.stroke();
    }
    context.globalAlpha = 1;
  }

  function canAnimate() {
    return dark && !paused && !reducedMotion.matches && !document.hidden;
  }

  function tick(timestamp) {
    frame = null;
    if (!canAnimate()) return;
    if (!lastFrame) lastFrame = timestamp;
    const elapsed = timestamp - lastFrame;
    if (elapsed >= interval) {
      time += Math.min(elapsed, 100) / 1000;
      lastFrame = timestamp - elapsed % interval;
      draw();
    }
    frame = window.requestAnimationFrame(tick);
  }

  function updateMotion() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    lastFrame = 0;
    container.classList.toggle('stars-paused', !canAnimate());
    if (button) {
      const label = paused ? copy.resume : copy.pause;
      button.hidden = !dark || reducedMotion.matches;
      button.disabled = !dark || reducedMotion.matches;
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-pressed', String(paused));
      button.title = label;
    }
    draw(reducedMotion.matches || !dark);
    if (canAnimate()) frame = window.requestAnimationFrame(tick);
  }

  function resize() {
    resizeFrame = null;
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    const ratio = Math.min(window.devicePixelRatio || 1, width <= 700 ? 1.5 : 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    makeStars();
    draw(reducedMotion.matches || !dark);
  }

  const queueResize = () => {
    if (resizeFrame === null) resizeFrame = window.requestAnimationFrame(resize);
  };
  window.addEventListener('resize', queueResize, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(queueResize).observe(canvas);
  document.addEventListener('visibilitychange', updateMotion);
  reducedMotion.addEventListener('change', updateMotion);
  window.addEventListener('portfolio-theme-change', () => {
    dark = document.documentElement.dataset.theme !== 'light';
    updateMotion();
  });
  button?.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('portfolio-stars-paused', String(paused)); } catch (_) { /* Storage is optional. */ }
    updateMotion();
  });

  resize();
  container.classList.add('stars-ready');
  updateMotion();
})();
