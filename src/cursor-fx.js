// Tiny pixel sparkle on every mouse click (skipped on touch and with reduced motion).
const COLORS = ['#ffc83d', '#589cff', '#ffffff', '#ff6b6b'];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('pointerdown', (e) => {
  if (reduced || e.pointerType !== 'mouse' || e.button !== 0) return;
  for (let k = 0; k < 8; k++) {
    const a = (Math.PI * 2 * k) / 8, d = 12 + (k % 2) * 6;
    const s = document.createElement('span');
    s.className = 'click-spark';
    s.style.left = e.clientX - 2 + 'px';
    s.style.top = e.clientY - 2 + 'px';
    s.style.background = COLORS[k % COLORS.length];
    s.style.setProperty('--dx', Math.round(Math.cos(a) * d / 2) * 2 + 'px');
    s.style.setProperty('--dy', Math.round(Math.sin(a) * d / 2) * 2 + 'px');
    document.body.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  }
}, true);
