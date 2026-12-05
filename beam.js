/* Ideal Gaussian beam, M² = 1. Radius is measured at 1/e² of peak intensity.
 * Equations 2–5: https://www.edmundoptics.com/knowledge-center/application-notes/lasers/gaussian-beam-propagation/
 * Animated phase markers are illustrative, not an optical-frequency simulation.
 */
(function () {
  'use strict';

  function calculateGaussianBeam(wavelengthNm, waistUm) {
    if (!Number.isFinite(wavelengthNm) || wavelengthNm <= 0 ||
        !Number.isFinite(waistUm) || waistUm <= 0) {
      throw new RangeError('Wavelength and waist radius must be positive finite numbers.');
    }
    const wavelengthM = wavelengthNm * 1e-9;
    const waistM = waistUm * 1e-6;
    const rayleighM = Math.PI * waistM * waistM / wavelengthM;
    const divergenceRad = wavelengthM / (Math.PI * waistM);
    return {
      wavelengthM, waistM, rayleighM, divergenceRad,
      radiusAt(zM) {
        if (!Number.isFinite(zM)) throw new RangeError('Axial distance must be finite.');
        return waistM * Math.hypot(1, zM / rayleighM);
      }
    };
  }

  // The same pure calculation can be checked in Node without a browser or build step.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateGaussianBeam };
  }
  if (typeof document === 'undefined') return;

  const german = document.documentElement.lang === 'de';
  const copy = german ? {
    envelope: '1/e² INTENSITÄTSHÜLLE',
    phase: 'PHASENBEWEGUNG: SCHEMATISCH',
    nanometres: 'Nanometer',
    radius: 'Mikrometer Radius',
    description: 'Ideale Gauß-Strahlausbreitung · 1/e²-Intensitätsradius. Die Achsen sind unterschiedlich skaliert. Die Phasenbewegung ist schematisch und kein Messergebnis.',
    instructions: 'Mit den Reglern erkunden. Zum Anhalten oder Fortsetzen der Bewegung auf die Grafik klicken.',
    reducedInstructions: 'Mit den Reglern erkunden. Die Animation ist entsprechend deiner Einstellung für reduzierte Bewegung deaktiviert.',
    reducedLabel: 'Gauß-Strahlgrafik. Animation aufgrund der Einstellung für reduzierte Bewegung deaktiviert.',
    resumeLabel: 'Gauß-Strahlanimation fortsetzen',
    pauseLabel: 'Gauß-Strahlanimation anhalten',
    reducedTitle: 'Animation durch die Einstellung für reduzierte Bewegung deaktiviert',
    resumeTitle: 'Phasenanimation fortsetzen',
    pauseTitle: 'Phasenanimation anhalten'
  } : {
    envelope: '1/e² INTENSITY ENVELOPE',
    phase: 'PHASE MOTION: ILLUSTRATIVE',
    nanometres: 'nanometres',
    radius: 'micrometres radius',
    description: 'Ideal Gaussian propagation · 1/e² intensity radius. Axes use different scales. Phase motion is illustrative, not a measured result.',
    instructions: 'Adjust the sliders to explore. Click the plot to pause or resume motion.',
    reducedInstructions: 'Adjust the sliders to explore. Animation is disabled by your reduced-motion setting.',
    reducedLabel: 'Gaussian beam plot. Animation disabled by reduced-motion preference.',
    resumeLabel: 'Resume Gaussian beam animation',
    pauseLabel: 'Pause Gaussian beam animation',
    reducedTitle: 'Motion disabled by your reduced-motion setting',
    resumeTitle: 'Resume phase animation',
    pauseTitle: 'Pause phase animation'
  };
  const numberFormat = digits => new Intl.NumberFormat(german ? 'de-DE' : 'en-US', {
    minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false
  });
  const integers = numberFormat(0);
  const oneDecimal = numberFormat(1);
  const twoDecimals = numberFormat(2);

  const canvas = document.getElementById('beam-canvas');
  const toggle = document.getElementById('beam-toggle');
  const wavelength = document.getElementById('beam-wavelength');
  const waist = document.getElementById('beam-waist');
  if (!canvas || !toggle || !wavelength || !waist) return;
  const context = canvas.getContext('2d');
  if (!context) return;

  const panel = canvas.closest('.beam-panel');
  const outputs = {
    wavelength: document.getElementById('wavelength-value'),
    waist: document.getElementById('waist-value'),
    rayleigh: document.getElementById('rayleigh-value'),
    divergence: document.getElementById('divergence-value')
  };
  const description = document.getElementById('beam-description');
  const instructions = document.getElementById('beam-instructions');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const WIDTH = 720;
  const HEIGHT = 330;
  const plot = { left: 67, right: 693, top: 53, bottom: 263 };
  const middle = (plot.top + plot.bottom) / 2;
  const zExtentM = 4e-3;
  const rExtentM = 160e-6;
  const x = zM => plot.left + (zM / zExtentM + 1) * (plot.right - plot.left) / 2;
  const y = rM => middle - rM / rExtentM * (plot.bottom - plot.top) / 2;

  let beam;
  let palette;
  let fontScale = 1;
  let phase = 0;
  let frame = null;
  let lastTime = null;
  let userPaused = false;
  let visible = true;

  function refreshPalette() {
    const styles = getComputedStyle(canvas);
    const variable = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
    palette = {
      accent: variable('--accent', '#33c6e8'),
      secondary: variable('--accent-secondary', '#42d8b1'),
      ink: variable('--ink', '#eef5fa'),
      muted: variable('--muted', '#9baec0'),
      line: variable('--line', '#243544'),
      background: variable('--plot-bg', '#070e18')
    };
  }

  function envelopePath(radiusFraction = 1) {
    context.beginPath();
    for (let i = 0; i <= 160; i += 1) {
      const zM = -zExtentM + 2 * zExtentM * i / 160;
      const px = x(zM);
      const py = y(beam.radiusAt(zM) * radiusFraction);
      if (i === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    }
    for (let i = 160; i >= 0; i -= 1) {
      const zM = -zExtentM + 2 * zExtentM * i / 160;
      context.lineTo(x(zM), y(-beam.radiusAt(zM) * radiusFraction));
    }
    context.closePath();
  }

  function line(x1, y1, x2, y2) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  }

  function draw() {
    if (!beam || !palette) return;
    context.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0);
    context.globalAlpha = 1;
    context.clearRect(0, 0, WIDTH, HEIGHT);
    context.fillStyle = palette.background;
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.font = `${12 * fontScale}px ui-monospace, SFMono-Regular, Consolas, monospace`;
    context.textBaseline = 'middle';
    context.textAlign = 'left';
    context.fillStyle = palette.muted;
    context.fillText(copy.envelope, fontScale > 1.3 ? 100 : plot.left, 22);
    context.textAlign = 'right';
    context.fillText('M² = 1', plot.right, 22);

    context.strokeStyle = palette.line;
    context.lineWidth = 0.8 * fontScale;
    context.setLineDash([]);
    for (const zMm of [-4, -2, 0, 2, 4]) {
      const px = x(zMm * 1e-3);
      line(px, plot.top, px, plot.bottom);
      context.fillStyle = palette.muted;
      context.textAlign = 'center';
      context.fillText(zMm > 0 ? `+${zMm}` : String(zMm).replace('-', '−'), px, 282);
    }
    for (const radiusUm of [-160, -80, 80, 160]) {
      const py = y(radiusUm * 1e-6);
      line(plot.left, py, plot.right, py);
      context.textAlign = 'right';
      context.fillText(String(radiusUm).replace('-', '−'), plot.left - 10, py);
    }
    context.textAlign = 'left';
    context.fillText('r (µm)', 6, 22);
    context.textAlign = 'right';
    context.fillText('z (mm)', plot.right, 313);
    context.textAlign = 'left';
    context.fillText(copy.phase, plot.left, 313);

    const gradient = context.createLinearGradient(plot.left, plot.top, plot.right, plot.bottom);
    gradient.addColorStop(0, palette.accent);
    gradient.addColorStop(1, palette.secondary);
    context.fillStyle = gradient;
    context.globalAlpha = 0.13;
    envelopePath();
    context.fill();
    // Nested translucent contours give the caustic a soft, luminous center.
    context.globalAlpha = 0.025;
    for (let fraction = 0.92; fraction > 0.08; fraction -= 0.08) {
      envelopePath(fraction);
      context.fill();
    }
    context.globalAlpha = 1;

    context.save();
    envelopePath();
    context.clip();
    context.strokeStyle = palette.accent;
    context.globalAlpha = 0.28;
    context.lineWidth = fontScale;
    // Sparse phase markers advance slowly. Their spacing is deliberately schematic.
    // The paraxial wavefront sag uses R(z) = (z² + zR²) / z in SI units.
    const spacingM = 0.42e-3;
    for (let index = -11; index <= 11; index += 1) {
      const zM = (index + phase) * spacingM;
      const radiusM = beam.radiusAt(zM);
      const inverseCurvatureM = zM / (zM * zM + beam.rayleighM * beam.rayleighM);
      context.beginPath();
      for (let step = 0; step <= 24; step += 1) {
        const rM = radiusM * (2 * step / 24 - 1);
        const phaseZM = zM - rM * rM * inverseCurvatureM / 2;
        if (step === 0) context.moveTo(x(phaseZM), y(rM));
        else context.lineTo(x(phaseZM), y(rM));
      }
      context.stroke();
    }
    context.restore();

    context.strokeStyle = gradient;
    context.lineWidth = 1.4 * fontScale;
    envelopePath();
    context.stroke();
    context.strokeStyle = palette.muted;
    context.globalAlpha = 0.55;
    context.lineWidth = 0.8 * fontScale;
    context.setLineDash([5, 6]);
    line(plot.left, middle, plot.right, middle);
    context.setLineDash([]);
    context.globalAlpha = 1;

    // The beam-waist marker is a radius, not a diameter.
    const focusX = x(0);
    const waistY = y(beam.waistM);
    context.strokeStyle = palette.ink;
    context.lineWidth = fontScale;
    line(focusX, middle, focusX, waistY);
    line(focusX - 4, waistY, focusX + 4, waistY);
    context.fillStyle = palette.ink;
    context.beginPath();
    context.arc(focusX, middle, 2.5 * fontScale, 0, Math.PI * 2);
    context.fill();
    context.textAlign = 'left';
    context.fillText('w₀', focusX + 10, waistY - 12 * fontScale);

    if (beam.rayleighM < zExtentM * 0.92) {
      const rayleighX = x(beam.rayleighM);
      context.strokeStyle = palette.secondary;
      context.globalAlpha = 0.55;
      context.setLineDash([3, 5]);
      line(rayleighX, plot.top + 17 * fontScale, rayleighX, plot.bottom);
      context.setLineDash([]);
      context.globalAlpha = 1;
      context.fillStyle = palette.secondary;
      context.textAlign = 'center';
      context.fillText('zR', rayleighX, plot.top + 5);
    }
  }

  function resize() {
    const displayWidth = canvas.getBoundingClientRect().width || WIDTH;
    const scale = displayWidth / WIDTH * Math.min(window.devicePixelRatio || 1, 3);
    const pixelWidth = Math.max(1, Math.round(WIDTH * scale));
    const pixelHeight = Math.max(1, Math.round(HEIGHT * scale));
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    fontScale = Math.max(1, Math.min(1.9, WIDTH / displayWidth * 0.85));
    draw();
  }

  function updateParameters() {
    const wavelengthNm = Number(wavelength.value);
    const waistUm = Number(waist.value);
    beam = calculateGaussianBeam(wavelengthNm, waistUm);
    const values = {
      wavelength: `${integers.format(wavelengthNm)} nm`,
      waist: `${integers.format(waistUm)} µm`,
      rayleigh: `${twoDecimals.format(beam.rayleighM * 1e3)} mm`,
      divergence: `${oneDecimal.format(beam.divergenceRad * 1e3)} mrad`
    };
    for (const key of Object.keys(outputs)) {
      if (outputs[key]) outputs[key].textContent = values[key];
    }
    wavelength.setAttribute('aria-valuetext', `${integers.format(wavelengthNm)} ${copy.nanometres}`);
    waist.setAttribute('aria-valuetext', `${integers.format(waistUm)} ${copy.radius}`);
    if (description) description.textContent = copy.description;
    draw();
  }

  function shouldAnimate() {
    return !userPaused && !reducedMotion.matches && visible && !document.hidden;
  }

  function animate(time) {
    frame = null;
    if (!shouldAnimate()) { lastTime = null; return; }
    if (lastTime !== null) phase = (phase + Math.min(time - lastTime, 80) / 2300) % 1;
    lastTime = time;
    draw();
    frame = window.requestAnimationFrame(animate);
  }

  function updateMotion() {
    toggle.disabled = reducedMotion.matches;
    toggle.setAttribute('aria-label', reducedMotion.matches
      ? copy.reducedLabel : userPaused ? copy.resumeLabel : copy.pauseLabel);
    toggle.title = reducedMotion.matches ? copy.reducedTitle
      : userPaused ? copy.resumeTitle : copy.pauseTitle;
    if (instructions) instructions.textContent = reducedMotion.matches ? copy.reducedInstructions : copy.instructions;
    if (panel) panel.dataset.motion = reducedMotion.matches || userPaused ? 'paused' : 'playing';
    if (frame !== null) { window.cancelAnimationFrame(frame); frame = null; }
    lastTime = null;
    if (shouldAnimate()) frame = window.requestAnimationFrame(animate);
    else draw();
  }

  toggle.addEventListener('click', () => { userPaused = !userPaused; updateMotion(); });
  wavelength.addEventListener('input', updateParameters);
  waist.addEventListener('input', updateParameters);
  reducedMotion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', updateMotion);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('portfolio-theme-change', () => { refreshPalette(); draw(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      updateMotion();
    });
    observer.observe(canvas);
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(toggle);

  refreshPalette();
  updateParameters();
  wavelength.disabled = false;
  waist.disabled = false;
  if (panel) panel.classList.add('beam-ready');
  resize();
  updateMotion();
}());
